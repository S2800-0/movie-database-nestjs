import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeasonController } from './season.controller';
import { SeasonService } from './season.service';
import { Season } from './season.entity';
import { Show } from 'src/show/show.entity'; 

@Module({
  imports: [
    TypeOrmModule.forFeature([Season, Show]), 
  ],
  controllers: [SeasonController],
  providers: [SeasonService],
  exports: [SeasonService], 
})
export class SeasonModule {}