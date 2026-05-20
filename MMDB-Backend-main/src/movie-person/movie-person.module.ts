import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoviePerson } from './movie-person.entity';
import { MoviePersonService } from './movie-person.service';
import { MoviePersonController } from './movie-person.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MoviePerson])],
  providers: [MoviePersonService],
  controllers: [MoviePersonController],
})
export class MoviePersonModule {}