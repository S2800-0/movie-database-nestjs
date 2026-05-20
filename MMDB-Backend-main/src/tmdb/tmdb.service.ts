import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class TmdbService {
  // Explicitly declaring strict string properties
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(private readonly configService: ConfigService) {
    // FIXED: Added fallback empty strings to satisfy strict null check compilers
    this.apiKey = this.configService.get<string>('TMDB_API_KEY') || '';
    this.baseUrl = this.configService.get<string>('TMDB_BASE_URL') || 'https://api.themoviedb.org/3';

    // Optional: Crash early during development if env vars are completely missing
    if (!this.apiKey) {
      console.warn('Warning: TMDB_API_KEY is missing in your environment configuration!');
    }
  }

  private get client() {
    return axios.create({
      baseURL: this.baseUrl,
      params: {
        api_key: this.apiKey,
      },
    });
  }

  async getPopularMovies() {
    try {
      const response = await this.client.get('/movie/popular');
      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch popular movies from TMDB',
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  async getMovieDetails(tmdbId: number) {
    try {
      const response = await this.client.get(`/movie/${tmdbId}`);
      return response.data;
    } catch (error) {
      throw new HttpException(
        `Failed to fetch movie details for ID ${tmdbId} from TMDB`,
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  async getMovieVideos(tmdbId: number) {
    try {
      const response = await this.client.get(`/movie/${tmdbId}/videos`);
      return response.data;
    } catch (error) {
      return { results: [] }; 
    }
  }
}