import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Episode } from './episode.entity';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
import { Season } from 'src/season/season.entity'; 

@Injectable()
export class EpisodeService {
  constructor(
    @InjectRepository(Episode) private episodeRepo: Repository<Episode>,
    @InjectRepository(Season) private seasonRepo: Repository<Season>, 
  ) {}

  async create(dto: CreateEpisodeDto): Promise<Episode> {
    const { episodeNumber, title, releaseDate, duration, seasonId } = dto;

    const season = await this.seasonRepo.findOneBy({ id: seasonId });
    if (!season) {
      throw new NotFoundException(`Season with ID ${seasonId} not found`);
    }

    const episode = this.episodeRepo.create({
      episodeNumber,
      title,
      releaseDate: new Date(releaseDate),
      duration,
      season, 
      seasonId, 
    });

    const savedEpisode = await this.episodeRepo.save(episode);

    const episodeWithRelations = await this.episodeRepo.findOne({
      where: { id: savedEpisode.id },
      relations: ['season', 'season.show'], 
    });

    if (!episodeWithRelations) {
        throw new NotFoundException('Newly created episode not found after saving.');
    }
    return episodeWithRelations;
  }

  async findAll({ seasonId, page = 1, limit = 10 }: any): Promise<{ data: Episode[]; total: number; page: number; limit: number }> {
    const qb = this.episodeRepo.createQueryBuilder('episode')
      .leftJoinAndSelect('episode.season', 'season') 
      .leftJoinAndSelect('season.show', 'show'); 

    if (seasonId) {
      qb.andWhere('episode.seasonId = :seasonId', { seasonId });
    }

    qb.skip((page - 1) * limit).take(limit);

    const [data, total] = await qb.getManyAndCount();
    return { data, total, page: +page, limit: +limit };
  }

  async findOne(id: number): Promise<Episode> {
    const episode = await this.episodeRepo.findOne({
      where: { id },
      relations: ['season', 'season.show'], 
    });
    if (!episode) {
      throw new NotFoundException('Episode not found');
    }
    return episode;
  }

  async update(id: number, dto: UpdateEpisodeDto): Promise<Episode> {
    const episode = await this.episodeRepo.findOne({
      where: { id },
      relations: ['season'], 
    });
    if (!episode) {
      throw new NotFoundException('Episode not found');
    }

    if (dto.seasonId && dto.seasonId !== episode.seasonId) {
        const newSeason = await this.seasonRepo.findOneBy({ id: dto.seasonId });
        if (!newSeason) {
            throw new NotFoundException(`Season with ID ${dto.seasonId} not found`);
        }
        episode.season = newSeason;
        episode.seasonId = dto.seasonId;
    }

   
    if (dto.releaseDate) {
        dto.releaseDate = new Date(dto.releaseDate) as any; 
    }
    Object.assign(episode, dto);

    const updatedEpisode = await this.episodeRepo.save(episode);

    const episodeWithRelations = await this.episodeRepo.findOne({
      where: { id: updatedEpisode.id },
      relations: ['season', 'season.show'], 
    });

    if (!episodeWithRelations) {
        throw new NotFoundException('Updated episode not found after saving.');
    }
    return episodeWithRelations;
  }

  async remove(id: number): Promise<{ message: string }> {
    const episode = await this.episodeRepo.findOneBy({ id });
    if (!episode) {
      throw new NotFoundException('Episode not found');
    }
    await this.episodeRepo.remove(episode);
    return { message: 'Episode deleted successfully' };
  }
}