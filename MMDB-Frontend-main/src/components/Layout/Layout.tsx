import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container } from '@mui/material'; 
import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';

export const Layout: React.FC = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh', 
        backgroundColor: '#f0f0f0', 
      }}
    >
      {}
      <Header />

      {}
      <Box
        component="main"
        sx={{
          flexGrow: 1, 
          py: 4,
          backgroundColor: '#f0f0f0', 
          color: '#333', 
        }}
      >
        {}
        <Container maxWidth="lg" sx={{ height: '100%' }}> {}
          <Outlet /> {}
        </Container>
      </Box>

      {}
      <Footer />
    </Box>
  );
};