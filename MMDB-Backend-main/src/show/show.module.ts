import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ShowController } from './show.controller';
import { ShowService } from './show.service';
import { Show } from './show.entity';
import { Genre } from 'src/genre/genre.entity'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Show, Genre]), 
  ],
  controllers: [ShowController],
  providers: [ShowService],
  exports: [ShowService], 
})
export class ShowModule {}