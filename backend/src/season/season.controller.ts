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
import { SeasonService } from './season.service';
import { CreateSeasonDto } from './dto/create-season.dto';
import { UpdateSeasonDto } from './dto/update-season.dto';
import { Season } from './season.entity';
import { AuthGuard } from '@nestjs/passport'; 
import { UserRole } from 'src/auth/enum/user-role.enum';
import { RolesGuard } from 'src/auth/gaurds/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('seasons') 
export class SeasonController {
  constructor(private readonly seasonService: SeasonService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)
  @Post()
  @HttpCode(HttpStatus.CREATED) 
  create(@Body() createSeasonDto: CreateSeasonDto): Promise<Season> {
    return this.seasonService.create(createSeasonDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(
    @Query('showId') showId?: number, 
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<{ data: Season[]; total: number; page: number; limit: number }> {
    return this.seasonService.findAll({ showId, page, limit });
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  findOne(@Param('id') id: string): Promise<Season> {
    return this.seasonService.findOne(+id); 
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  update(@Param('id') id: string, @Body() updateSeasonDto: UpdateSeasonDto): Promise<Season> {
    return this.seasonService.update(+id, updateSeasonDto);
  }

 @UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.seasonService.remove(+id);
  }
}