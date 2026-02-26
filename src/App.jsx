import { useState } from 'react';
import { 
  Box,
  Container,
  Typography,
  Paper,
  CssBaseline,
  GlobalStyles,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  IconButton,
  Collapse,
  LinearProgress
} from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { personalities } from './data';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const currentPerson = personalities[currentIndex];

  // Looping logic for Next and Previous buttons
  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % personalities.length);
    setExpanded(false); // Reset collapse when changing slides
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + personalities.length) % personalities.length);
    setExpanded(false); // Reset collapse when changing slides
  };

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const progressValue = ((currentIndex + 1) / personalities.length) * 100;

  return (
    <>
      <CssBaseline />
      <GlobalStyles
        styles={{
          body: {
            margin: 0,
            minHeight: '100vh',
            background: 'radial-gradient(circle at top left, #203a7f 0%, #12192d 42%, #06070b 100%)'
          },
          '#root': {
            minHeight: '100vh'
          }
        }}
      />

      <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 800, color: '#fff', mb: 2 }}>
            Legendary NBA Players
          </Typography>

          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              mx: 'auto',
              maxWidth: 460,
              borderRadius: 3,
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'linear-gradient(145deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08))',
              backdropFilter: 'blur(10px)',
              color: '#fff',
              textAlign: 'left'
            }}
          >
            <Typography variant="body1" sx={{ mb: 0.5 }}>
              <strong>Full Name:</strong> Jose Miguel Garcia
            </Typography>
            <Typography variant="body1" sx={{ mb: 0.5 }}>
              <strong>Subject:</strong> CPEITEL3
            </Typography>
            <Typography variant="body1">
              <strong>Section:</strong> BSIT-3B
            </Typography>
          </Paper>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Card
            elevation={0}
            sx={{
              width: '100%',
              borderRadius: 4,
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'linear-gradient(145deg, rgba(255,255,255,0.2), rgba(255,255,255,0.1))',
              backdropFilter: 'blur(12px)'
            }}
          >
            <Box sx={{ position: 'relative' }}>
              <CardMedia
                component="img"
                image={currentPerson.image}
                alt={currentPerson.name}
                sx={{
                  height: { xs: 300, sm: 400, md: 460 },
                  objectFit: 'cover',
                  objectPosition: 'center 20%'
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 20%, rgba(0,0,0,0.7) 100%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  p: 3
                }}
              >
                <Box sx={{ color: '#fff' }}>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {currentPerson.name}
                  </Typography>
                  <Typography>
                    Personality {currentIndex + 1} of {personalities.length}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <CardContent>
              <Typography sx={{ color: 'rgba(255,255,255,0.88)', mb: 1 }}>
                Explore one legendary personality at a time.
              </Typography>
              <LinearProgress
                variant="determinate"
                value={progressValue}
                sx={{
                  height: 8,
                  borderRadius: 99,
                  bgcolor: 'rgba(255,255,255,0.2)',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 99,
                    background: 'linear-gradient(90deg, #6ee7ff, #7c8dff)'
                  }
                }}
              />
            </CardContent>

            <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
              <IconButton
                onClick={handlePrev}
                size="large"
                aria-label="previous"
                sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' } }}
              >
                <NavigateBeforeIcon fontSize="inherit" />
              </IconButton>

              <Button
                onClick={handleExpandClick}
                endIcon={<ExpandMoreIcon sx={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} />}
                variant="contained"
                sx={{
                  borderRadius: 999,
                  px: 3,
                  textTransform: 'none',
                  fontWeight: 700,
                  background: 'linear-gradient(90deg, #6ee7ff, #7c8dff)',
                  color: '#09111f',
                  '&:hover': { background: 'linear-gradient(90deg, #7beaff, #8e9bff)' }
                }}
              >
                {expanded ? 'Read Less' : 'Read More'}
              </Button>

              <IconButton
                onClick={handleNext}
                size="large"
                aria-label="next"
                sx={{ bgcolor: 'rgba(255,255,255,0.15)', color: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.25)' } }}
              >
                <NavigateNextIcon fontSize="inherit" />
              </IconButton>
            </CardActions>

            <Collapse in={expanded} timeout="auto" unmountOnExit>
              <CardContent
                sx={{
                  borderTop: '1px solid rgba(255,255,255,0.14)',
                  background: 'rgba(5,10,18,0.36)'
                }}
              >
                <Typography sx={{ lineHeight: 1.8, color: 'rgba(255,255,255,0.92)' }}>
                  {currentPerson.description}
                </Typography>
              </CardContent>
            </Collapse>
          </Card>
        </Box>
      </Container>
    </>
  );
}

export default App;