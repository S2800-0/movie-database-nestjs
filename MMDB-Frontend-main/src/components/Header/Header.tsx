import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Button, Box,  Menu, MenuItem } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Link } from 'react-router-dom';
import { Container } from '@mui/material';
import { SearchBar } from '../SearchBar/SearchBar'; // Import SearchBar



export const Header: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        bgcolor: 'white',
        borderBottom: '1px solid #ddd',
        boxShadow: 'none',
        zIndex: theme => theme.zIndex.drawer + 1,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          {/* MMDB Logo */}
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              textDecoration: 'none',
              color: '#418CFB',
              fontWeight: 'bold',
              mr: 3,
            }}
          >
            MMDB
          </Typography>

          {/* Navigation Links */}
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center' }}>
            <Button
              color="inherit"
              component={Link}
              to="/"
              sx={{ color: 'black', mx: 1, textTransform: 'none' }}
            >
              Home
            </Button>
            <Button
              color="inherit"
              id="genre-button"
              aria-controls={open ? 'genre-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClick}
              sx={{ color: 'black', mx: 1, textTransform: 'none' }}
              endIcon={<KeyboardArrowDownIcon />}
            >
              Genre
            </Button>
            <Menu
              id="genre-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                'aria-labelledby': 'genre-button',
              }}
            >
              <MenuItem onClick={handleClose} component={Link} to="/genres/action">Action</MenuItem>
              <MenuItem onClick={handleClose} component={Link} to="/genres/comedy">Comedy</MenuItem>
              <MenuItem onClick={handleClose} component={Link} to="/genres/drama">Drama</MenuItem>
              <MenuItem onClick={handleClose} component={Link} to="/genres/sci-fi">Sci-Fi</MenuItem>
              <MenuItem onClick={handleClose} component={Link} to="/genres/horror">Horror</MenuItem>
            </Menu>
          </Box>

          {/* This Box pushes the Search component to the far right */}
          <Box sx={{ flexGrow: 1 }} />

          {/* Search bar - Place it here */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SearchBar />
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};