import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import { Link } from 'react-router-dom';

interface MovieCardProps {
  id: number; 
  title: string;
  releaseYear: number;
  posterUrl: string;
  rating?: number;
}

export const MovieCard: React.FC<MovieCardProps> = ({ id, title, releaseYear, posterUrl, rating }) => {
  return (
    <Link to={`/movies/${id}`} style={{ textDecoration: 'none' }}>
      <Card
        sx={{
          width: '100%',
          maxWidth: 278,
          height: 464,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 3,
          borderRadius: '8px',
          bgcolor: '#fff',
          transition: 'transform 0.2s ease-in-out',
          '&:hover': {
            transform: 'scale(1.03)',
          },
        }}
      >
        <CardMedia
          component="img"
          height="390"
          image={posterUrl}
          alt={title}
          sx={{
            objectFit: 'cover',
            borderRadius: '8px 8px 0 0',
          }}
        />
        
        <CardContent sx={{ flexGrow: 1, p: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
            <StarIcon sx={{ color: '#FFD700', fontSize: '1rem', mr: 0.5 }} />
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {rating ? rating.toFixed(1) : '--'}
            </Typography>
          </Box>

          <Typography variant="subtitle1" component="div" sx={{
            fontWeight: 'bold',
            fontSize: '0.9rem',
            lineHeight: 1.2,
            minHeight: '2.2em',
            mb: 0.5,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}>
            {title}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem', mt: -2 }}>
            {releaseYear}
          </Typography>
        </CardContent>
      </Card>
    </Link>
  );
};