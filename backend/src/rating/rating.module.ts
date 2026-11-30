import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rating } from './rating.entity';
import { RatingService } from './rating.service';
import { RatingController } from './rating.controller';
import { User } from 'src/user/user.entity';
import { Movie } from 'src/movie/movie.entity';
import { UserModule } from 'src/user/user.module';
import { MovieModule } from 'src/movie/movie.module';

@Module({
  imports: [TypeOrmModule.forFeature([Rating, User, Movie]),
UserModule, MovieModule],
  controllers: [RatingController],
  providers: [RatingService],
})
export class RatingModule {}
