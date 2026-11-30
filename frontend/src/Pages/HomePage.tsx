import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Pagination,
  FormControl,
  Select,
  MenuItem,
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import axios from 'axios';
import { MovieCard } from '../components/MovieCard/MovieCard';

interface Movie {
  id: number;
  title: string;
  description: string;
  duration: number;
  releaseYear: number;
  posterUrl?: string;
  averageRating?: number;
  genres: { id: number; name: string }[];
  moviePeople: any[];
}

export const HomePage: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<string>('releaseYear');
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const limit = 8; 

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`http://localhost:3000/movies`, {
          params: {
            page: page,
            limit: limit,
            sortBy: sortBy,
          },
        });
        setMovies(response.data.data);
        setTotalPages(Math.ceil(response.data.total / limit));
      } catch (err) {
        console.error('Error fetching movies:', err);
        setError('Failed to fetch movies. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [page, sortBy]);

  const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleSortChange = (event: { target: { value: string } }) => {
    setSortBy(event.target.value);
    setPage(1);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ color: '#333' }}>All movies</Typography>
        
        {}
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <Select
            id="sort-by-select"
            value={sortBy}
            onChange={handleSortChange}
            displayEmpty
            inputProps={{ 'aria-label': 'Without label' }}
            sx={{
              borderRadius: '24px',
              backgroundColor: '#fff',
              color: '#333',
              '.MuiOutlinedInput-notchedOutline': {
                borderColor: '#ccc',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#333',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#333',
              },
              '& .MuiSelect-select': {
                pr: 1,
              },
            }}
            startAdornment={
              <Box sx={{ display: 'flex', alignItems: 'center', pl: 1 }}>
                <FilterListIcon sx={{ color: '#333' }} />
              </Box>
            }
          >
            <MenuItem value="releaseYear">Release Year</MenuItem>
            <MenuItem value="title">Title</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress sx={{ color: '#333' }} />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ my: 4 }}>{error}</Alert>
      )}

      {!loading && !error && movies.length === 0 && (
        <Typography variant="body1" align="center" sx={{ color: '#333' }}>
          No movies found. Please seed some data!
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
              <MovieCard
                id={movie.id}
                title={movie.title}
                releaseYear={movie.releaseYear}
                posterUrl={movie.posterUrl || `https://via.placeholder.com/278x464?text=${encodeURIComponent(movie.title || 'Movie')}`}
                rating={movie.averageRating || parseFloat((Math.random() * 2 + 6).toFixed(1))}
              />
            </Box>
          ))}
        </Box>
      )}

      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            sx={{
              '& .MuiPaginationItem-root': { color: '#333' },
              '& .MuiPaginationItem-ellipsis': { color: '#333' },
              '& .Mui-selected': {
                bgcolor: '#192841 !important',
                color: 'white !important'
              }
            }}
          />
        </Box>
      )}
    </Box>
  );
};