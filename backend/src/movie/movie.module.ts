import { Module } from '@nestjs/common';
import { MovieController } from './movie.controller';
import { MovieService } from './movie.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movie } from './movie.entity';
import { Genre } from 'src/genre/genre.entity';
import { MoviePerson } from 'src/movie-person/movie-person.entity';
import { Person } from 'src/person/person.entity';
import { Type } from 'src/type/type.entity';
import { Rating } from 'src/rating/rating.entity';
import { TmdbModule } from '../tmdb/tmdb.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Movie, Genre, MoviePerson, Person, Type, Rating]),
    TmdbModule,
  ],
  controllers: [MovieController],
  providers: [MovieService],
  exports: [MovieService],
})
export class MovieModule {}