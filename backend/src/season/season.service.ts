import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Season } from './season.entity';
import { CreateSeasonDto } from './dto/create-season.dto';
import { UpdateSeasonDto } from './dto/update-season.dto';
import { Show } from 'src/show/show.entity'; 

@Injectable()
export class SeasonService {
  constructor(
    @InjectRepository(Season) private seasonRepo: Repository<Season>,
    @InjectRepository(Show) private showRepo: Repository<Show>, 
  ) {}

  async create(dto: CreateSeasonDto): Promise<Season> {
    const { seasonNumber, releaseYear, showId } = dto;

    const show = await this.showRepo.findOneBy({ id: showId });
    if (!show) {
      throw new NotFoundException(`Show with ID ${showId} not found`);
    }

    const season = this.seasonRepo.create({
      seasonNumber,
      releaseYear,
      show, 
      showId, 
    });

    const savedSeason = await this.seasonRepo.save(season);

    const seasonWithRelations = await this.seasonRepo.findOne({
      where: { id: savedSeason.id },
      relations: ['show'], 
    });

    if (!seasonWithRelations) {
        throw new NotFoundException('Newly created season not found after saving.');
    }
    return seasonWithRelations;
  }

  async findAll({ showId, page = 1, limit = 10 }: any): Promise<{ data: Season[]; total: number; page: number; limit: number }> {
    const qb = this.seasonRepo.createQueryBuilder('season')
      .leftJoinAndSelect('season.show', 'show');

    if (showId) {
      qb.andWhere('season.showId = :showId', { showId });
    }

    qb.skip((page - 1) * limit).take(limit);

    const [data, total] = await qb.getManyAndCount();
    return { data, total, page: +page, limit: +limit };
  }

  async findOne(id: number): Promise<Season> {
    const season = await this.seasonRepo.findOne({
      where: { id },
      relations: ['show', 'episodes'], 
    });
    if (!season) {
      throw new NotFoundException('Season not found');
    }
    return season;
  }

  async update(id: number, dto: UpdateSeasonDto): Promise<Season> {
    const season = await this.seasonRepo.findOne({
      where: { id },
      relations: ['show'], 
    });
    if (!season) {
      throw new NotFoundException('Season not found');
    }

    if (dto.showId && dto.showId !== season.showId) {
        const newShow = await this.showRepo.findOneBy({ id: dto.showId });
        if (!newShow) {
            throw new NotFoundException(`Show with ID ${dto.showId} not found`);
        }
        season.show = newShow;
        season.showId = dto.showId;
    }

    Object.assign(season, dto);

    const updatedSeason = await this.seasonRepo.save(season);

    const seasonWithRelations = await this.seasonRepo.findOne({
      where: { id: updatedSeason.id },
      relations: ['show', 'episodes'], 
    });

    if (!seasonWithRelations) {
        throw new NotFoundException('Updated season not found after saving.');
    }
    return seasonWithRelations;
  }

  async remove(id: number): Promise<{ message: string }> {
    const season = await this.seasonRepo.findOneBy({ id });
    if (!season) {
      throw new NotFoundException('Season not found');
    }
    await this.seasonRepo.remove(season);
    return { message: 'Season deleted successfully' };
  }
}