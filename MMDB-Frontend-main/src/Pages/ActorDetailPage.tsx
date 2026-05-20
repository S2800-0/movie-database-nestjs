import React, { useEffect, useState } from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  CardMedia,
  Link,
  Paper,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';

interface PersonDetail {
  id: number;
  name: string;
  photoUrl?: string;
  biography?: string;
  gender?: string;
  birthdate?: string; 
  placeOfBirth?: string;
  moviePeople: Array<{
    characterName?: string;
    movie: {
      id: number;
      title: string;
      releaseYear: number;
    };
    type: {
      name: string; 
    };
  }>;
  episodePeople: Array<{
    characterName?: string;
    episode: {
      id: number;
      title: string;
      releaseYear: number; 
    };
    type: {
      name: string;
    };
  }>;
}
const MAX_BIO_LENGTH = 500;

export const ActorDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [person, setPerson] = useState<PersonDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
   const [isBioExpanded, setIsBioExpanded] = useState<boolean>(false);

  useEffect(() => {
    const fetchPerson = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`http://localhost:3000/people/${id}`);
        setPerson(response.data);
      } catch (err) {
        console.error('Error fetching person details:', err);
        setError('Failed to fetch person details. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPerson();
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

  if (!person) {
    return <Alert severity="info">Person not found.</Alert>;
  }

  
  const actingCredits = person.moviePeople.filter(mp => mp.type.name === 'Actor');

  return (
    <Box sx={{ color: '#333' }}>
      {}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <Link component={RouterLink} to="/" underline="hover" sx={{ color: 'text.secondary' }}>Home</Link>
          {' | '}
          {person.name}
        </Typography>
      </Box>

      {}
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, mb: 4, borderRadius: '8px' }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
          {}
          <Box sx={{ flex: '0 0 250px', maxWidth: { xs: '100%', md: '250px' }, textAlign: { xs: 'center', md: 'left' } }}>
            <CardMedia
              component="img"
              image={person.photoUrl || 'https://via.placeholder.com/250x350?text=No+Photo'}
              alt={person.name}
              sx={{ borderRadius: '8px', boxShadow: 3, objectFit: 'cover', width: '100%', aspectRatio: '250/350' }}
            />
            <Typography variant="h6" sx={{ mt: 2, fontWeight: 'bold' }}>
              Personal information
            </Typography>
            <List dense sx={{ py: 0 }}>
              {}
              <ListItem sx={{ px: 0 }}>
                <ListItemText primary="Known For" secondary="Acting" />
              </ListItem>
              {person.gender && (
                <ListItem sx={{ px: 0 }}>
                  <ListItemText primary="Gender" secondary={person.gender} />
                </ListItem>
              )}
              {person.birthdate && (
                <ListItem sx={{ px: 0 }}>
                  <ListItemText primary="Birthdate" secondary={new Date(person.birthdate).toLocaleDateString()} />
                </ListItem>
              )}
              {person.placeOfBirth && (
                <ListItem sx={{ px: 0 }}>
                  <ListItemText primary="Place of Birth" secondary={person.placeOfBirth} />
                </ListItem>
              )}
            </List>
          </Box>

          {}
          <Box sx={{ flex: '1 1 auto' }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
              {person.name}
            </Typography>

            {}
            {/* Biography with Read More/Show Less */}
            {person.biography && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Biography
                </Typography>
                <Typography variant="body1" paragraph>
                  {isBioExpanded || person.biography.length <= MAX_BIO_LENGTH
                    ? person.biography
                    : `${person.biography.slice(0, MAX_BIO_LENGTH)}...`}
                  {person.biography.length > MAX_BIO_LENGTH && (
                    <Link
                      component="button"
                      onClick={() => setIsBioExpanded(!isBioExpanded)}
                      sx={{ ml: 1, textDecoration: 'none', color: '#418CFB', cursor: 'pointer' }}
                    >
                      {isBioExpanded ? 'Show less' : 'Read more'}
                    </Link>
                  )}
                </Typography>
              </Box>
            )}

            {}
            {actingCredits.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Acting
                </Typography>
                <List dense>
                  {actingCredits.map((credit, index) => (
                    <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                      <ListItemText
                        primary={
                          <Link component={RouterLink} to={`/movies/${credit.movie.id}`} underline="hover" color="inherit">
                            {credit.movie.title}
                          </Link>
                        }
                        secondary={credit.characterName ? `as ${credit.characterName}` : ''}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}

            {}
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                Awards & Nominations
              </Typography>
              <Typography variant="body2" color="text.secondary">
                
              </Typography>
              {}
              <List dense>
                <ListItem sx={{ px: 0, py: 0.5 }}>
                  <ListItemText
                    primary="2020 Nominee: Oscar"
                    secondary="Best Performance by an Actress in a Supporting Role - Bombshell"
                  />
                </ListItem>
                <ListItem sx={{ px: 0, py: 0.5 }}>
                  <ListItemText
                    primary="2018 Nominee: Oscar"
                    secondary="Best Performance by an Actress in a Leading Role - I, Tonya"
                  />
                </ListItem>
              </List>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};