import React from 'react';
import { Box, Typography, Link as MuiLink } from '@mui/material';

export const Footer: React.FC = () => {
  return (
    <Box
      sx={{
        background: 'linear-gradient(45deg, #003055 30%, #034A81 90%)',
        color: 'white',
        minHeight: 214,
        maxWidth: 1440,
        width: '100%',
        mx: 'auto',
        
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2, textAlign: 'center', py: 3 }}>
        {}
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2, color: '#418CFB' }}>
          MMDB
        </Typography>
        
        {}
        <Box sx={{ mb: 2 }}>
          <MuiLink href="#" color="inherit" sx={{ mx: 1 }}>About</MuiLink>
          <MuiLink href="#" color="inherit" sx={{ mx: 1 }}>Terms of Use</MuiLink>
          <MuiLink href="#" color="inherit" sx={{ mx: 1 }}>Privacy Policy</MuiLink>
          <MuiLink href="#" color="inherit" sx={{ mx: 1 }}>Help</MuiLink>
        </Box>
        
        {}
        <Box
          sx={{
            width: '100%',
            borderTop: '1px solid rgba(255, 255, 255, 0.2)',
            pt: 2,
          }}
        />

        {}
        <Typography variant="body2" sx={{ mt: 2 }}>
          © {new Date().getFullYear()} MMDB. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};