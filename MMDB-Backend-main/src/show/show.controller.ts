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
import { ShowService } from './show.service';
import { CreateShowDto } from './dto/create-show.dto';
import { UpdateShowDto } from './dto/update-show.dto';
import { Show } from './show.entity';
import { AuthGuard } from '@nestjs/passport'; 
import { UserRole } from 'src/auth/enum/user-role.enum';
import { RolesGuard } from 'src/auth/gaurds/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';

@Controller('shows') 
export class ShowController {
  constructor(private readonly showService: ShowService) {}

@UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)  @Post()
  @HttpCode(HttpStatus.CREATED) 
  create(@Body() createShowDto: CreateShowDto): Promise<Show> {
    return this.showService.create(createShowDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(
    @Query('title') title?: string,
    @Query('genre') genre?: string,
    @Query('year') year?: number,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ): Promise<{ data: Show[]; total: number; page: number; limit: number }> {
    return this.showService.findAll({ title, genre, year, page, limit });
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  findOne(@Param('id') id: string): Promise<Show> {
    return this.showService.findOne(+id); 
  }

@UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  update(@Param('id') id: string, @Body() updateShowDto: UpdateShowDto): Promise<Show> {
    return this.showService.update(+id, updateShowDto);
  }

@UseGuards(AuthGuard('jwt'), RolesGuard) 
  @Roles(UserRole.ADMIN)  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.showService.remove(+id);
  }
} 