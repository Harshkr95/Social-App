import { AppBar, Box, Button, IconButton, Stack, Toolbar, Tooltip } from '@mui/material';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import AddBoxRoundedIcon from '@mui/icons-material/AddBoxRounded';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import AppLogo from './common/AppLogo';
import UserAvatar from './common/UserAvatar';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from '../context/SnackbarContext';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useSnackbar();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    showToast('Logged out successfully.', 'info');
    navigate('/');
  };

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 1.5, sm: 3 } }}>
        <Box
          component={RouterLink}
          to={isAuthenticated ? '/feed' : '/'}
          sx={{ textDecoration: 'none' }}
        >
          <AppLogo size="small" />
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">
          {/* Tablet quick links (hidden on mobile where BottomNavigation handles it) */}
          <Stack
            direction="row"
            spacing={0.5}
            sx={{ display: { xs: 'none', sm: 'flex' } }}
          >
            <Button component={RouterLink} to="/explore" color="inherit" size="small" startIcon={<ExploreRoundedIcon />}>
              Explore
            </Button>
            {isAuthenticated && (
              <Button component={RouterLink} to="/create" color="inherit" size="small" startIcon={<AddBoxRoundedIcon />}>
                Create
              </Button>
            )}
          </Stack>

          {isAuthenticated ? (
            <>
              <Tooltip title="Profile">
                <IconButton component={RouterLink} to="/profile" size="small">
                  <UserAvatar
                    src={user.profilePicture}
                    name={user.fullName || user.username}
                    size={34}
                    ring
                  />
                </IconButton>
              </Tooltip>
              <Tooltip title="Logout">
                <IconButton onClick={handleLogout} size="small" aria-label="Logout">
                  <LogoutRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <>
              <Button component={RouterLink} to="/login" color="inherit" size="small">
                Log In
              </Button>
              <Button component={RouterLink} to="/register" variant="contained" size="small">
                Sign Up
              </Button>
            </>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
