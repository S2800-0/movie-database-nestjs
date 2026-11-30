import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Patch,
  NotFoundException,
  HttpStatus,
  HttpException,
  UseGuards,
  Request, 
} from '@nestjs/common';
import { RatingService } from './rating.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { Rating } from './rating.entity';
import { AuthGuard } from '@nestjs/passport';

@Controller('ratings')
export class RatingController {
  constructor(private readonly ratingService: RatingService) {}


  @Get('my-ratings') 
  @UseGuards(AuthGuard('jwt'))
  async findMyRatings(@Request() req): Promise<Rating[]> {
    const userId = req.user.id; 
    return this.ratingService.findByUserId(+userId);
  }

  @Get('by-movie/:movieId') 
  findAllByMovieId(@Param('movieId') movieId: string): Promise<Rating[]> {
    return this.ratingService.findAllByMovieId(+movieId);
  }


  @Get(':id') 
  findOne(@Param('id') id: string): Promise<Rating> {
    return this.ratingService.findOne(+id);
  }

  @Get() 
  findAll(): Promise<Rating[]> {
    return this.ratingService.findAll();
  }


  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(@Body() dto: CreateRatingDto, @Request() req): Promise<Rating> {
    const userId = req.user.id;
    console.log("Authenticated User ID:", userId);
    return this.ratingService.create(userId, dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateRatingDto,
    @Request() req
  ): Promise<Rating> {
    const userId = req.user.id;
    return this.ratingService.update(+id, userId, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async remove(
    @Param('id') id: string,
    @Request() req
  ): Promise<void> {
    const userId = req.user.id;
    return this.ratingService.remove(+id, userId);
  }
}