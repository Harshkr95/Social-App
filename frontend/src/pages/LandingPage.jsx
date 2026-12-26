import { Box, Button, Chip, Container, Grid2 as Grid, Paper, Stack, Typography } from '@mui/material';
import PhotoCameraRoundedIcon from '@mui/icons-material/PhotoCameraRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import { Link as RouterLink, Navigate } from 'react-router-dom';
import AppLogo from '../components/common/AppLogo';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme/theme';

const FEATURES = [
  {
    icon: <PhotoCameraRoundedIcon sx={{ color: COLORS.accentBlue }} />,
    title: 'Share Text & Photos',
    description: 'Post moments with crisp captions, image previews, and fast cloud uploads.',
  },
  {
    icon: <FavoriteRoundedIcon sx={{ color: '#F43F5E' }} />,
    title: 'Instant Reactions',
    description: 'Like and unlike posts in real time with accurate like counts and liker lists.',
  },
  {
    icon: <ForumRoundedIcon sx={{ color: COLORS.accentPurple }} />,
    title: 'Open Conversations',
    description: 'Comment directly on posts and connect with creators across the public feed.',
  },
];

function LandingPage() {
  const { isAuthenticated, loading } = useAuth();

  if (!loading && isAuthenticated) {
    return <Navigate to="/feed" replace />;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient top glow */}
      <Box
        sx={{
          position: 'absolute',
          top: -180,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 780,
          height: 460,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(139,92,246,0.12) 45%, transparent 72%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      {/* Top header */}
      <Container maxWidth="lg" sx={{ py: 3, position: 'relative', zIndex: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <AppLogo />
          <Stack direction="row" spacing={1.25}>
            <Button
              component={RouterLink}
              to="/login"
              color="inherit"
              sx={{ color: COLORS.textSecondary, '&:hover': { color: '#fff' } }}
            >
              Log In
            </Button>
            <Button component={RouterLink} to="/register" variant="contained">
              Sign Up
            </Button>
          </Stack>
        </Stack>
      </Container>

      {/* Hero Section */}
      <Container
        maxWidth="md"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          textAlign: 'center',
          py: { xs: 6, md: 10 },
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box sx={{ mb: 3 }}>
          <Chip
            label="Full Stack Social Platform"
            sx={{
              bgcolor: 'rgba(99, 102, 241, 0.14)',
              border: `1px solid ${COLORS.borderGlow}`,
              color: '#C7D2FE',
              fontWeight: 600,
              px: 1,
            }}
          />
        </Box>

        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '2.4rem', sm: '3.4rem', md: '4rem' },
            lineHeight: 1.1,
            mb: 2.5,
            background: 'linear-gradient(135deg, #FFFFFF 0%, #C7D2FE 55%, #A78BFA 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Share Moments. Spark Real Conversations.
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
          sx={{
            fontWeight: 400,
            maxWidth: 600,
            mx: 'auto',
            mb: 4.5,
            fontSize: { xs: '1rem', sm: '1.15rem' },
            lineHeight: 1.65,
          }}
        >
          A modern, fast social community where you can create your profile,
          publish photos and updates, like posts, and connect with people in real time.
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="center"
          alignItems="center"
          sx={{ mb: 7 }}
        >
          <Button
            component={RouterLink}
            to="/register"
            variant="contained"
            size="large"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{ px: 4, py: 1.4, fontSize: 16, width: { xs: '100%', sm: 'auto' } }}
          >
            Get Started Free
          </Button>
          <Button
            component={RouterLink}
            to="/login"
            variant="outlined"
            size="large"
            sx={{
              px: 4,
              py: 1.4,
              fontSize: 16,
              borderColor: COLORS.borderGlow,
              width: { xs: '100%', sm: 'auto' },
              '&:hover': {
                borderColor: COLORS.accentBlue,
                bgcolor: 'rgba(99, 102, 241, 0.1)',
              },
            }}
          >
            Log In
          </Button>
          <Button
            component={RouterLink}
            to="/feed"
            color="inherit"
            startIcon={<ExploreRoundedIcon />}
            sx={{ color: COLORS.textSecondary, '&:hover': { color: '#fff' } }}
          >
            Browse Feed
          </Button>
        </Stack>

        {/* Feature Cards */}
        <Grid container spacing={2.5}>
          {FEATURES.map((feature) => (
            <Grid key={feature.title} size={{ xs: 12, md: 4 }}>
              <Paper
                sx={{
                  p: 3,
                  height: '100%',
                  textAlign: 'left',
                  borderRadius: 4,
                  bgcolor: 'rgba(23, 32, 51, 0.78)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: COLORS.borderGlow,
                    transform: 'translateY(-3px)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 3,
                    bgcolor: 'rgba(11, 16, 32, 0.85)',
                    border: `1px solid ${COLORS.borderSubtle}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography variant="subtitle1" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default LandingPage;
