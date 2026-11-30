import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { MovieModule } from './movie/movie.module';
import { GenreModule } from './genre/genre.module';
import { PersonModule } from './person/person.module';
import { MoviePersonModule } from './movie-person/movie-person.module';
import { TypeModule } from './type/type.module';
import { EpisodeModule } from './episode/episode.module';
import { SeasonModule } from './season/season.module';
import { ShowModule } from './show/show.module';
import { EpisodePersonModule } from './episode-person/episode-person.module';
import { RatingModule } from './rating/rating.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { TmdbModule } from './tmdb/tmdb.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true,
    }),
    MovieModule,
    GenreModule,
    PersonModule,
    MoviePersonModule,
    TypeModule,
    EpisodeModule,
    SeasonModule,
    ShowModule,
    EpisodePersonModule,
    RatingModule,
    UserModule,
    AuthModule,
    TmdbModule,
  ],
})
export class AppModule {}