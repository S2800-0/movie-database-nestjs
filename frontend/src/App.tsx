import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './Pages/HomePage'; // Ensure correct casing: 'Pages' or 'pages'
import { MovieDetailPage } from './Pages/MovieDetailPage'; // Ensure correct casing
import { ActorDetailPage } from './Pages/ActorDetailPage'; // Ensure correct casing
import { Box, CssBaseline, Container } from '@mui/material';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
// Assuming SearchResultsPage is moved to src/pages
import { SearchResultsPage } from './Pages/SearchResultsPage'; // Corrected path if moved
import { GenrePage } from './Pages/GenrePage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f4f6f8' }}>
        <Header /> {/* Header contains the SearchBar */}
        <Container maxWidth="lg" sx={{ flexGrow: 1, py: 4 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movies/:id" element={<MovieDetailPage />} />
            <Route path="/persons/:id" element={<ActorDetailPage />} />
            <Route path="/search-results" element={<SearchResultsPage />} /> {}
            <Route path="/genres/:genreName" element={<GenrePage />} />
            <Route path="*" element={<Box sx={{ mt: 4 }}><h1 style={{ textAlign: 'center' }}>404 - Page Not Found</h1></Box>} />
          </Routes>
        </Container>
        <Footer />
      </Box>
    </BrowserRouter>
  );
};