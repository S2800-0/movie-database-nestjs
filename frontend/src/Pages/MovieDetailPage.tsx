import React, { useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  CardMedia,
  List,
  ListItem,
  ListItemText,
  Link,
  Paper,
} from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { CastCard } from '../components/CastCard/CastCard';

interface MovieDetail {
  id: number;
  title: string;
  description: string;
  duration: number;
  releaseYear: number;
  posterUrl: string;
  averageRating: number;
  reviewsCount: number;
  trailerUrl: string;
  genres: { id: number; name: string }[];
  moviePeople: Array<{
    person: { id: number; name: string; photoUrl: string };
    type: { id: number; name: string };
    characterName?: string;
  }>;
}

export const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`http://localhost:3000/movies/${id}`);
        setMovie(response.data);
      } catch (err) {
        console.error('Error fetching movie details:', err);
        setError('Failed to fetch movie details. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchMovie();
    }
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!movie) {
    return <Alert severity="info">Movie not found.</Alert>;
  }

  const directors = movie.moviePeople.filter(mp => mp.type.name === 'Director');
  const writers = movie.moviePeople.filter(mp => mp.type.name === 'Writer');
  const actors = movie.moviePeople.filter(mp => mp.type.name === 'Actor');

  return (
    <Box sx={{ color: '#333' }}>
      {}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <Link component={RouterLink} to="/" underline="hover" sx={{ color: 'text.secondary' }}>Home</Link>
          {' | '}
          {movie.title}
        </Typography>
      </Box>

      {}
      {}
      {}
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, mb: 4, borderRadius: '8px' }}>
        {}
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4, mb: 4 }}>
          <Box sx={{ flex: '0 0 33.33%', maxWidth: { xs: '100%', md: '33.33%' } }}>
            <CardMedia
              component="img"
              image={movie.posterUrl}
              alt={movie.title}
              sx={{ borderRadius: '8px', boxShadow: 3, objectFit: 'cover', width: '100%' }}
            />
          </Box>
          <Box sx={{ flex: '1 1 66.67%', maxWidth: { xs: '100%', md: '66.67%' } }}>
            {movie.trailerUrl && (
              <Box sx={{ position: 'relative', width: '100%', paddingTop: '56.25%', borderRadius: '8px', overflow: 'hidden', boxShadow: 3 }}>
                <iframe
                  src={movie.trailerUrl}
                  title={`Trailer for ${movie.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                />
              </Box>
            )}
          </Box>
        </Box>

        {}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-end', mb: 1, flexWrap: 'wrap' }}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mr: 1, mb: 0 }}>
              {movie.title}
            </Typography>
            <Typography variant="h4" sx={{ color: 'text.secondary' }}>
              ({movie.releaseYear})
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, flexWrap: 'wrap' }}>
            <StarIcon sx={{ color: '#FFD700', fontSize: '1rem', mr: 0.5 }} />
            <Typography variant="body1" sx={{ fontWeight: 'bold', mr: 1 }}>
              {movie.averageRating ? movie.averageRating.toFixed(1) : '--'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mr: 1 }}>
              ({movie.reviewsCount} reviews)
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              | {movie.duration} min | {movie.genres.map(g => g.name).join(', ')}
            </Typography>
          </Box>

          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            Overview
          </Typography>
          <Typography variant="body1" paragraph>
            {movie.description}
          </Typography>

          <List dense sx={{ py: 0 }}>
            {directors.length > 0 && (
              <ListItem sx={{ px: 0 }}>
                <ListItemText primary="Director" secondary={directors.map(d => d.person.name).join(', ')} />
              </ListItem>
            )}
            {writers.length > 0 && (
              <ListItem sx={{ px: 0 }}>
                <ListItemText primary="Writer" secondary={writers.map(w => w.person.name).join(', ')} />
              </ListItem>
            )}
            <ListItem sx={{ px: 0 }}>
              <ListItemText primary="Language" secondary="English" />
            </ListItem>
          </List>
        </Box>

        {}
        <Box>
    <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
      Cast
    </Typography>
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
      {actors.map((actor) => (
        <CastCard
          key={actor.person.id}
          personId={actor.person.id} 
          photoUrl={actor.person.photoUrl}
          name={actor.person.name}
          role={actor.characterName ? `as ${actor.characterName}` : undefined} 
          type={actor.type.name} 
        />
      ))}
    </Box>
  </Box>
      </Paper>
    </Box>
  );
};