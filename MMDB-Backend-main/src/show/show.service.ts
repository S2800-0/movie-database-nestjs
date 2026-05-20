import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Show } from './show.entity';
import { CreateShowDto } from './dto/create-show.dto';
import { UpdateShowDto } from './dto/update-show.dto';
import { Genre } from 'src/genre/genre.entity';

@Injectable()
export class ShowService {
  constructor(
    @InjectRepository(Show) private showRepo: Repository<Show>,
    @InjectRepository(Genre) private genreRepo: Repository<Genre>, 
  ) {}

  async create(dto: CreateShowDto): Promise<Show> {
    const { title, description, releaseYear, genreIds } = dto;

    const genres = await this.genreRepo.find({ where: { id: In(genreIds) } });
    if (genres.length !== genreIds.length) {
      throw new NotFoundException('One or more genres not found');
    }

    const show = this.showRepo.create({
      title,
      description,
      releaseYear,
      genres, 
    });

    const savedShow = await this.showRepo.save(show);

    const showWithRelations = await this.showRepo.findOne({
      where: { id: savedShow.id },
      relations: ['genres'], 
    });

    if (!showWithRelations) {
        throw new NotFoundException('Newly created show not found after saving.');
    }
    return showWithRelations;
  }

  async findAll({ title, genre, year, page = 1, limit = 10 }: any): Promise<{ data: Show[]; total: number; page: number; limit: number }> {
    const qb = this.showRepo.createQueryBuilder('show')
      .leftJoinAndSelect('show.genres', 'genre'); 

    if (title) {
      qb.andWhere('LOWER(show.title) LIKE LOWER(:title)', { title: `%${title}%` });
    }

    if (genre) {
      qb.andWhere('genre.name = :genre', { genre });
    }

    if (year) {
      qb.andWhere('show.releaseYear = :year', { year });
    }

    qb.skip((page - 1) * limit).take(limit);

    const [data, total] = await qb.getManyAndCount();
    return { data, total, page: +page, limit: +limit };
  }

  async findOne(id: number): Promise<Show> {
    const show = await this.showRepo.findOne({
      where: { id },
      relations: ['genres', 'seasons'], 
    });
    if (!show) {
      throw new NotFoundException('Show not found');
    }
    return show;
  }

   async update(id: number, dto: UpdateShowDto): Promise<Show> {
    const show = await this.showRepo.findOne({
      where: { id },
      relations: ['genres'],
    });
    if (!show) { 
      throw new NotFoundException('Show not found');
    }

    if (dto.genreIds) {
      const genres = await this.genreRepo.find({ where: { id: In(dto.genreIds) } });
      if (genres.length !== dto.genreIds.length) {
        throw new NotFoundException('One or more genres not found');
      }
      show.genres = genres;
    }

   
    Object.assign(show, dto);

    const updatedShow = await this.showRepo.save(show);

    const showWithRelations = await this.showRepo.findOne({
      where: { id: updatedShow.id },
      relations: ['genres', 'seasons'],
    });

    if (!showWithRelations) {
        throw new NotFoundException('Updated show not found after saving.');
    }
    return showWithRelations; 
  }

  async remove(id: number): Promise<{ message: string }> {
  const show = await this.showRepo.findOneBy({ id });
  if (!show) {
    throw new NotFoundException('Show not found');
  }
  await this.showRepo.remove(show);
  return { message: 'Show deleted successfully' };
}
}