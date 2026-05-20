import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EpisodePersonController } from './episode-person.controller';
import { EpisodePersonService } from './episode-person.service';
import { EpisodePerson } from './episode-person.entity';
import { Episode } from 'src/episode/episode.entity';
import { Person } from 'src/person/person.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EpisodePerson, Episode, Person])],
  controllers: [EpisodePersonController],
  providers: [EpisodePersonService],
})
export class EpisodePersonModule {}