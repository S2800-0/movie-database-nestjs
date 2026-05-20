import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './rating.entity';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto'; 
import { User } from 'src/user/user.entity';
import { Movie } from 'src/movie/movie.entity';

@Injectable()
export class RatingService {
  constructor(
    @InjectRepository(Rating)
    private readonly ratingRepo: Repository<Rating>,

    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(Movie)
    private readonly movieRepo: Repository<Movie>,
  ) {}

  async create(userId: number, dto: CreateRatingDto): Promise<Rating> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found'); 

    const movie = await this.movieRepo.findOne({ where: { id: dto.movieId } });
    if (!movie) throw new NotFoundException('Movie not found');

    const newRating = this.ratingRepo.create({
      value: dto.value,
      comment: dto.comment,
      user: user,
      movie: movie,
    });

    const savedRating = await this.ratingRepo.save(newRating);

    movie.reviewsCount = (movie.reviewsCount || 0) + 1; 
    await this.movieRepo.save(movie);

    return savedRating;
  }

  findAll(): Promise<Rating[]> {
    return this.ratingRepo.find({ relations: ['user', 'movie'] });
  }

  async findOne(id: number): Promise<Rating> {
    const rating = await this.ratingRepo.findOne({ where: { id }, relations: ['user', 'movie'] });
    if (!rating) {
      throw new NotFoundException(`Rating with id ${id} not found`);
    }
    return rating;
  }

  async remove(id: number, userId: number): Promise<void> {
    const ratingToRemove = await this.ratingRepo.findOne({ where: { id }, relations: ['movie'] });
    if (!ratingToRemove) {
      throw new NotFoundException('Rating not found');
    }

    const movie = ratingToRemove.movie;
    movie.reviewsCount = Math.max(0, (movie.reviewsCount || 0) - 1); 
    await this.movieRepo.save(movie);

    const result = await this.ratingRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Rating not found');
    }
  }

  async findAllByMovieId(movieId: number): Promise<Rating[]> {
    return this.ratingRepo.find({
      where: {
        movie: { id: movieId }
      },
      relations: ['user', 'movie'],
    });
  }

  async update(id: number, userId: number, updateData: UpdateRatingDto): Promise<Rating> {
    const rating = await this.ratingRepo.findOne({ where: { id } });
    if (!rating) {
      throw new NotFoundException(`Rating with ID ${id} not found`);
    }
    
    this.ratingRepo.merge(rating, updateData);
    return this.ratingRepo.save(rating);
  }

  async findByUserId(userId: number): Promise<Rating[]> {
    return this.ratingRepo.find({
      where: {
        id: userId,
      },
      relations: ['movie', 'user'],
    });
  }
}