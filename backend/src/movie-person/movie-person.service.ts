import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MoviePerson } from './movie-person.entity';
import { CreateMoviePersonDto } from './dto/create-movie-person.dto';

@Injectable()
export class MoviePersonService {
  constructor(
    @InjectRepository(MoviePerson)
    private readonly moviePersonRepository: Repository<MoviePerson>,
  ) {}

  async create(createMoviePersonDto: CreateMoviePersonDto): Promise<MoviePerson> {
    const moviePerson = this.moviePersonRepository.create(createMoviePersonDto);
    return this.moviePersonRepository.save(moviePerson);
  }
}