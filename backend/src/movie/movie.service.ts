import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository, ILike } from 'typeorm';
import { Movie } from './movie.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Genre } from '../genre/genre.entity';
import { MoviePerson } from '../movie-person/movie-person.entity';
import { Person } from '../person/person.entity';
import { Type } from '../type/type.entity';
import { Rating } from 'src/rating/rating.entity';
import { TmdbService } from '../tmdb/tmdb.service';

@Injectable()
export class MovieService {
  constructor(
    @InjectRepository(Movie) private readonly movieRepo: Repository<Movie>,
    @InjectRepository(Genre) private readonly genreRepo: Repository<Genre>,
    @InjectRepository(MoviePerson) private readonly moviePersonRepo: Repository<MoviePerson>,
    @InjectRepository(Person) private readonly personRepo: Repository<Person>,
    @InjectRepository(Type) private readonly typeRepo: Repository<Type>,
    @InjectRepository(Rating) private readonly ratingRepo: Repository<Rating>,
    private readonly tmdbService: TmdbService,
  ) {}

  async create(dto: CreateMovieDto): Promise<Movie> {
    const { title, description, releaseYear, duration, posterUrl, genreIds, people } = dto;

    const genres = await this.genreRepo.find({ where: { id: In(genreIds) } });
    if (genres.length !== genreIds.length) {
      throw new NotFoundException('One or more genres not found');
    }

    const movie = this.movieRepo.create({
      title,
      description,
      releaseYear,
      duration,
      posterUrl: posterUrl ?? '',
      genres,
      reviewsCount: 0,
    });

    const savedMovie = await this.movieRepo.save(movie);

    if (people && people.length > 0) {
      const moviePeopleEntities: MoviePerson[] = [];
      for (const p of people) {
        const person = await this.personRepo.findOne({ where: { id: p.personId } });
        if (!person) {
          throw new NotFoundException(`Person with ID ${p.personId} not found`);
        }

        const personType = await this.typeRepo.findOne({ where: { id: p.typeId } });
        if (!personType) {
          throw new NotFoundException(`Movie Person Type with ID ${p.typeId} not found`);
        }

        moviePeopleEntities.push(
          this.moviePersonRepo.create({
            movie: savedMovie,
            person: person,
            type: personType,
          }),
        );
      }
      await this.moviePersonRepo.save(moviePeopleEntities);
    }

    const movieWithRelations = await this.movieRepo.findOne({
      where: { id: savedMovie.id },
      relations: ['genres', 'moviePeople', 'moviePeople.person', 'moviePeople.type', 'ratings'],
    });

    if (!movieWithRelations) {
      throw new NotFoundException('Newly created movie not found');
    }

    movieWithRelations.averageRating = await this.getAverageRating(movieWithRelations.id);
    return movieWithRelations;
  }

  async findAll(filters: {
    title?: string;
    genre?: string;
    year?: number;
    page?: number;
    limit?: number;
    sortBy?: string;
  }): Promise<{ data: Movie[]; total: number; page: number; limit: number }> {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const sortBy = filters.sortBy || 'releaseYear';
    const skip = (page - 1) * limit;

    const queryBuilder = this.movieRepo.createQueryBuilder('movie');

    if (filters.title) {
      queryBuilder.where('movie.title ILIKE :title', { title: `%${filters.title}%` });
    }

    if (filters.genre) {
      queryBuilder
        .leftJoin('movie.genres', 'genre')
        .andWhere('genre.name ILIKE :genre', { genre: `%${filters.genre}%` });
    }

    if (filters.year) {
      queryBuilder.andWhere('movie.releaseYear = :year', { year: filters.year });
    }

    const sortColumn = ['title', 'releaseYear', 'averageRating'].includes(sortBy)
      ? sortBy
      : 'releaseYear';
    queryBuilder.orderBy(`movie.${sortColumn}`, 'DESC');

    const [data, total] = await queryBuilder.skip(skip).take(limit).getManyAndCount();

    for (const movie of data) {
      movie.averageRating = await this.getAverageRating(movie.id);
    }

    return { data, total, page, limit };
  }

  async findOne(id: number): Promise<Movie> {
    const movie = await this.movieRepo.findOne({
      where: { id },
      relations: ['genres', 'moviePeople', 'moviePeople.person', 'moviePeople.type', 'ratings'],
    });

    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    movie.averageRating = await this.getAverageRating(movie.id);
    return movie;
  }

  async update(id: number, dto: UpdateMovieDto): Promise<Movie> {
    const movie = await this.movieRepo.findOne({
      where: { id },
      relations: ['genres'],
    });
    
    if (!movie) {
      throw new NotFoundException('Movie not found');
    }

    if (dto.genreIds) {
      const genres = await this.genreRepo.find({ where: { id: In(dto.genreIds) } });
      if (genres.length !== dto.genreIds.length) {
        throw new NotFoundException('One or more genres not found');
      }
      movie.genres = genres;
    }

    Object.assign(movie, dto);
    
    if (movie.posterUrl === null || movie.posterUrl === undefined) {
      movie.posterUrl = '';
    }

    const updatedMovie = await this.movieRepo.save(movie);

    const movieWithRelations = await this.movieRepo.findOne({
      where: { id: updatedMovie.id },
      relations: ['genres', 'moviePeople', 'moviePeople.person', 'moviePeople.type', 'ratings'],
    });

    if (!movieWithRelations) {
      throw new NotFoundException('Updated movie not found');
    }

    movieWithRelations.averageRating = await this.getAverageRating(movieWithRelations.id);
    return movieWithRelations;
  }

  async remove(id: number): Promise<{ message: string }> {
    const movie = await this.movieRepo.findOneBy({ id });
    if (!movie) {
      throw new NotFoundException('Movie not found');
    }
    await this.movieRepo.remove(movie);
    return { message: 'Movie deleted successfully' };
  }

  async search(query: string): Promise<Movie[]> {
    if (!query) {
      return this.movieRepo.find({
        relations: ['genres', 'moviePeople', 'moviePeople.person', 'moviePeople.type'],
      });
    }

    const results = await this.movieRepo.find({
      where: {
        title: ILike(`%${query}%`),
      },
      relations: ['genres', 'moviePeople', 'moviePeople.person', 'moviePeople.type'],
    });

    for (const movie of results) {
      movie.averageRating = await this.getAverageRating(movie.id);
    }

    return results;
  }

  async seedFromTmdb(): Promise<{ message: string; count: number; movies: Movie[] }> {
    const apiKey = process.env.TMDB_API_KEY;
    const baseUrl = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';

    if (!apiKey) {
      throw new InternalServerErrorException(
        'TMDB_API_KEY is missing from your configuration. Please check your .env file.',
      );
    }

    let actorType = await this.typeRepo.findOne({ where: { name: 'Actor' } });
    if (!actorType) {
      actorType = this.typeRepo.create({ name: 'Actor' });
      actorType = await this.typeRepo.save(actorType);
    }

    let directorType = await this.typeRepo.findOne({ where: { name: 'Director' } });
    if (!directorType) {
      directorType = this.typeRepo.create({ name: 'Director' });
      directorType = await this.typeRepo.save(directorType);
    }

    const savedMovies: Movie[] = [];
    const totalPagesToFetch = 5;

    for (let page = 1; page <= totalPagesToFetch; page++) {
      // FIXED HERE: Added type explicit any[] definition to fix the 'never' type inference error
      let results: any[] = [];
      try {
        const popularResponse = await fetch(`${baseUrl}/movie/popular?api_key=${apiKey}&page=${page}`);
        const popularData = await popularResponse.json();
        results = popularData?.results || [];
      } catch (error) {
        console.error(`Error loading page ${page} from TMDB:`, error);
        continue;
      }

      for (const tmdbMovie of results) {
        let movieInstance = await this.movieRepo.findOne({
          where: { title: tmdbMovie.title },
          relations: ['genres', 'moviePeople', 'moviePeople.person', 'moviePeople.type'],
        });

        const details = await this.tmdbService.getMovieDetails(tmdbMovie.id);
        if (!details) continue;

        const movieGenres: Genre[] = [];
        if (details.genres) {
          for (const g of details.genres) {
            let genre = await this.genreRepo.findOne({ where: { name: g.name } });
            if (!genre) {
              genre = this.genreRepo.create({ name: g.name });
              genre = await this.genreRepo.save(genre);
            }
            movieGenres.push(genre);
          }
        }

        let trailerUrl = '';
        try {
          const videos = await this.tmdbService.getMovieVideos(tmdbMovie.id);
          const trailer = videos?.results?.find(
            (v: any) =>
              (v.type === 'Trailer' || v.type === 'Teaser') && 
              v.site === 'YouTube',
          );
          if (trailer) {
            trailerUrl = `https://www.youtube.com/embed/${trailer.key}`;
          }
        } catch (e) {
          // Fallback safely
        }

        const movieData = {
          title: details.title,
          description: details.overview || '',
          duration: details.runtime || 120,
          releaseYear: details.release_date ? new Date(details.release_date).getFullYear() : 2026,
          posterUrl: details.poster_path ? `https://image.tmdb.org/t/p/w500${details.poster_path}` : '',
          trailerUrl: trailerUrl,
          reviewsCount: 0,
          genres: movieGenres,
        };

        if (!movieInstance) {
          movieInstance = this.movieRepo.create(movieData);
          movieInstance = await this.movieRepo.save(movieInstance);
        } else {
          Object.assign(movieInstance, movieData);
          movieInstance = await this.movieRepo.save(movieInstance);
        }

        try {
          const res = await fetch(`${baseUrl}/movie/${tmdbMovie.id}/credits?api_key=${apiKey}`);
          const credits = await res.json();

          if (credits && credits.cast) {
            for (const castMember of credits.cast.slice(0, 5)) {
              let person = await this.personRepo.findOne({ where: { name: castMember.name } });
              
              if (!person) {
                person = this.personRepo.create({
                  name: castMember.name,
                  photoUrl: castMember.profile_path ? `https://image.tmdb.org/t/p/w500${castMember.profile_path}` : '',
                });
                person = await this.personRepo.save(person);
              }

              const existingLink = await this.moviePersonRepo.findOne({
                where: {
                  movie: { id: movieInstance.id },
                  person: { id: person.id },
                  type: { id: actorType.id }
                }
              });

              if (!existingLink) {
                const moviePersonLink = this.moviePersonRepo.create({
                  movie: movieInstance,
                  person: person,
                  type: actorType,
                });
                await this.moviePersonRepo.save(moviePersonLink);
              }
            }
          }
        } catch (creditsError) {
          const castMsg = creditsError instanceof Error ? creditsError.message : String(creditsError);
          console.warn(`Could not seed cast details for movie "${details.title}":`, castMsg);
        }

        savedMovies.push(movieInstance);
      }
    }

    return {
      message: `Seeded ${savedMovies.length} movies with complete cast and trailer embeds from TMDB successfully`,
      count: savedMovies.length,
      movies: savedMovies,
    };
  }

  private async getAverageRating(movieId: number): Promise<number> {
    const result = await this.ratingRepo
      .createQueryBuilder('rating')
      .select('AVG(rating.value)', 'avg')
      .where('rating.movieId = :movieId', { movieId })
      .getRawOne();

    const avg = result?.avg;
    return parseFloat(parseFloat(avg || '0').toFixed(1));
  }
}