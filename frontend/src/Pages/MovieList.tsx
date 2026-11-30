import React, { useEffect, useState } from 'react';
import { Typography, Box, CircularProgress } from '@mui/material';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { MovieCard } from '../components/MovieCard/MovieCard';

// Define the shape of a movie object
interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  releaseYear: number;
}

export const MovieList: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get<Movie[]>('http://localhost:3000/movies');
        setMovies(response.data);
      } catch (err) {
        setError('Failed to fetch movies. Please check the API.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, padding: 2 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        All Movies
      </Typography>
      {movies.length > 0 ? (
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: { xs: 'center', md: 'flex-start' },
          }}
        >
          {movies.map((movie) => (
            <Link
              key={movie.id}
              to={`/movies/${movie.id}`}
              style={{ textDecoration: 'none' }}
            >
              <MovieCard
                // Pass individual properties here
                id={movie.id}
                title={movie.title}
                releaseYear={movie.releaseYear}
                posterUrl={movie.posterUrl}
              />
            </Link>
          ))}
        </Box>
      ) : (
        <Typography variant="h6" sx={{ mt: 4, color: 'text.secondary' }}>
          No movies found. Please add some via the API.
        </Typography>
      )}
    </Box>
  );
};