import React from 'react';
import { Box, Typography, CardMedia } from '@mui/material';
import { Link } from 'react-router-dom';

interface CastCardProps {
  photoUrl: string;
  name: string;
  role?: string;
  personId: number;
  type?: string;
}

export const CastCard: React.FC<CastCardProps> = ({ photoUrl, name,  type, personId }) => {
  return (
    <Box
      component={Link}
      to={`/persons/${personId}`}
      sx={{
        width: 225,
        height: 74,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        p: 1,
        borderRadius: '8px',
        border: '1px solid #e0e0e0',
        textDecoration: 'none',
        color: 'inherit',
        boxShadow: 1,
        transition: 'box-shadow 0.3s ease',
        '&:hover': {
          boxShadow: 4,
          border: '1px solid #418CFB',
        },
      }}
    >
      <CardMedia
        component="img"
        image={photoUrl}
        alt={name}
        sx={{ width: 50, height: 50, borderRadius: '4px', objectFit: 'cover' }}
      />
      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        minWidth: 0, 
      }}>
        <Typography 
          variant="body1" 
          sx={{ 
            fontWeight: '600',
            lineHeight: '17px',
            fontFamily: 'Inter',
            fontSize: '14px',
            mb: '-2px', 
          }}
        >
          {name}
        </Typography>
         <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              lineHeight: '17px',
              fontFamily: 'Inter',
              fontSize: '14px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              mb: 'px',
            }}
          >
            {type}
          </Typography>
      </Box>
    </Box>
  );
};