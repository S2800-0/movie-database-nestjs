import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { EpisodeService } from './episode.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
import { Episode } from './episode.entity';
import { AuthGuard } from '@nestjs/passport'; 
import { UserRole } from 'src/auth/enum/user-role.enum';
import { RolesGuard } from 'src/auth/gaurds/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('episodes') 
export class EpisodeController {
  constructor(private readonly episodeService: EpisodeService) {}

@UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)  @Post()
  @HttpCode(HttpStatus.CREATED) 
  create(@Body() createEpisodeDto: CreateEpisodeDto): Promise<Episode> {
    return this.episodeService.create(createEpisodeDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(
    @Query('seasonId') seasonId?: number, 
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<{ data: Episode[]; total: number; page: number; limit: number }> {
    return this.episodeService.findAll({ seasonId, page, limit });
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  findOne(@Param('id') id: string): Promise<Episode> {
    return this.episodeService.findOne(+id); 
  }

@UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  update(@Param('id') id: string, @Body() updateEpisodeDto: UpdateEpisodeDto): Promise<Episode> {
    return this.episodeService.update(+id, updateEpisodeDto);
  }

@UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.episodeService.remove(+id);
  }
}