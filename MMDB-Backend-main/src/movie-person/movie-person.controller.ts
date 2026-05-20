import { Controller, Post, Body } from '@nestjs/common';
import { MoviePersonService } from './movie-person.service';
import { CreateMoviePersonDto } from './dto/create-movie-person.dto';
import { MoviePerson } from './movie-person.entity';

@Controller('movie-person')
export class MoviePersonController {
  constructor(private readonly moviePersonService: MoviePersonService) {}

  @Post()
  create(@Body() createMoviePersonDto: CreateMoviePersonDto): Promise<MoviePerson> {
    return this.moviePersonService.create(createMoviePersonDto);
  }
}