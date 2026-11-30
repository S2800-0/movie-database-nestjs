import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import axios from 'axios';
import { MovieCard } from '../components/MovieCard/MovieCard';

interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  releaseYear: number;
  averageRating?: number;
}

export const GenrePage: React.FC = () => {
  const { genreName } = useParams<{ genreName: string }>();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMoviesByGenre = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`http://localhost:3000/movies`, {
          params: { genre: genreName },
        });
        setMovies(response.data.data);
      } catch (err) {
        console.error('Error fetching movies by genre:', err);
        setError('Failed to fetch movies. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMoviesByGenre();
  }, [genreName]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ my: 4 }}>{error}</Alert>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, padding: 2 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', textTransform: 'capitalize' }}>
        {genreName} Movies
      </Typography>
      {movies.length > 0 ? (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '24px', justifyContent: 'flex-start' }}>
          {movies.map((movie) => (
            <Box
              key={movie.id}
              sx={{
                width: { xs: '100%', sm: 'calc(50% - 12px)', md: 'calc(33.33% - 16px)', lg: 'calc(25% - 18px)' },
                maxWidth: 278,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <Link to={`/movies/${movie.id}`} style={{ textDecoration: 'none' }}>
                <MovieCard
                  id={movie.id}
                  title={movie.title}
                  releaseYear={movie.releaseYear}
                  posterUrl={movie.posterUrl}
                  rating={movie.averageRating}
                />
              </Link>
            </Box>
          ))}
        </Box>
      ) : (
        <Typography variant="h6" sx={{ mt: 4, color: 'text.secondary' }}>
          No movies found for this genre.
        </Typography>
      )}
    </Box>
  );
};