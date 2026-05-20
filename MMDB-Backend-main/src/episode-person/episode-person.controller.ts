import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { EpisodePersonService } from './episode-person.service';
import { CreateEpisodePersonDto } from './dto/create-episode-person.dto';
import { UpdateEpisodePersonDto } from './dto/update-episode-person.dto';
import { EpisodePerson } from './episode-person.entity';

@Controller('episode-persons')
export class EpisodePersonController {
  constructor(private readonly episodePersonService: EpisodePersonService) {}

  @Post()
  create(@Body() createEpisodePersonDto: CreateEpisodePersonDto): Promise<EpisodePerson> {
    return this.episodePersonService.create(createEpisodePersonDto);
  }

  @Get()
  findAll(): Promise<EpisodePerson[]> {
    return this.episodePersonService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<EpisodePerson> {
    return this.episodePersonService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEpisodePersonDto: UpdateEpisodePersonDto) {
    return this.episodePersonService.update(+id, updateEpisodePersonDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.episodePersonService.remove(+id);
  }
}