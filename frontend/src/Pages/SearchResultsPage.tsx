import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import axios from 'axios';
import { Link } from 'react-router-dom';
// Corrected import path for MovieCard
import { MovieCard } from '../components/MovieCard/MovieCard';


interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  releaseYear: number;
  averageRating?: number;
}

export const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query) {
        setMovies([]);
        setLoading(false);
        return;
      }
      
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`http://localhost:3000/movies/search`, {
          params: { q: query },
        });
        setMovies(response.data);
      } catch (err) {
        console.error('Error fetching search results:', err);
        setError('Failed to fetch search results. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <Box sx={{ flexGrow: 1, padding: 2 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        Search Results for "{query}"
      </Typography>
      
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ my: 4 }}>{error}</Alert>
      )}

      {!loading && !error && movies.length === 0 && (
        <Typography variant="h6" sx={{ mt: 4, color: 'text.secondary' }}>
          No results found for "{query}".
        </Typography>
      )}

      {!loading && !error && movies.length > 0 && (
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'flex-start',
            gap: '24px',
          }}
        >
          {movies.map((movie) => (
            <Box
              key={movie.id}
              sx={{
                width: {
                  xs: '100%',
                  sm: 'calc(50% - 12px)',
                  md: 'calc(33.33% - 16px)',
                  lg: 'calc(25% - 18px)',
                },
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
      )}
    </Box>
  );
};