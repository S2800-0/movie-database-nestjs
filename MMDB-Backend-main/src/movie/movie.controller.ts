import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  ValidationPipe,
  HttpStatus,
  HttpException,
  NotFoundException,
} from '@nestjs/common';
import { MovieService } from './movie.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { AuthGuard } from '@nestjs/passport';
import { Movie } from './movie.entity';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { RolesGuard } from 'src/auth/gaurds/roles.guard';
import { UserRole } from 'src/auth/enum/user-role.enum';

@Controller('movies')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post()
  // FIXED: Changed Promise<<Movie> to Promise<Movie>
  create(@Body(new ValidationPipe()) createMovieDto: CreateMovieDto): Promise<Movie> {
    return this.movieService.create(createMovieDto);
  }

  @Get('search')
  // FIXED: Changed Promise<<Movie[]> to Promise<Movie[]>
  async searchMovies(@Query('q') query: string): Promise<Movie[]> {
    return this.movieService.search(query);
  }

  @Get()
  findAll(
    @Query('title') title?: string,
    @Query('genre') genre?: string,
    @Query('year') year?: number,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('sortBy') sortBy?: string,
  ): Promise<{ data: Movie[]; total: number; page: number; limit: number }> {
    return this.movieService.findAll({ title, genre, year, page, limit, sortBy });
  }

  @Get(':id')
  // FIXED: Changed Promise<<Movie> to Promise<Movie>
  async findOne(@Param('id') id: string): Promise<Movie> {
    try {
      return await this.movieService.findOne(+id);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  @Roles(UserRole.ADMIN)
  // FIXED: Changed Promise<<Movie> to Promise<Movie>
  update(@Param('id') id: string, @Body(new ValidationPipe()) dto: UpdateMovieDto): Promise<Movie> {
    return this.movieService.update(+id, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  @Roles(UserRole.ADMIN)
  async remove(@Param('id') id: string): Promise<{ message: string }> {
    try {
      return await this.movieService.remove(+id);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }

  @Post('seed/tmdb')
  async seedFromTmdb() {
    return this.movieService.seedFromTmdb();
  }
}