import {
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import AddBoxRoundedIcon from '@mui/icons-material/AddBoxRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import AppLogo from './common/AppLogo';
import UserAvatar from './common/UserAvatar';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from '../context/SnackbarContext';
import { COLORS } from '../theme/theme';

function Sidebar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useSnackbar();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Home', path: '/feed', icon: <HomeRoundedIcon /> },
    { label: 'Explore', path: '/explore', icon: <ExploreRoundedIcon /> },
    { label: 'Create Post', path: '/create', icon: <AddBoxRoundedIcon /> },
    ...(isAuthenticated
      ? [{ label: 'Profile', path: '/profile', icon: <PersonRoundedIcon /> }]
      : []),
  ];

  const handleLogout = async () => {
    await logout();
    showToast('Logged out successfully.', 'info');
    navigate('/');
  };

  return (
    <Box
      component="aside"
      sx={{
        width: 248,
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        p: 2.5,
        borderRight: `1px solid ${COLORS.borderSubtle}`,
        bgcolor: 'rgba(17, 24, 39, 0.72)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <Box>
        <Box
          component={RouterLink}
          to={isAuthenticated ? '/feed' : '/'}
          sx={{ display: 'inline-flex', textDecoration: 'none', mb: 4, px: 1 }}
        >
          <AppLogo />
        </Box>

        <List disablePadding sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
          {navItems.map((item) => {
            const active =
              item.path === '/profile'
                ? location.pathname === '/profile' ||
                  location.pathname === `/profile/${user?._id}`
                : location.pathname === item.path;

            return (
              <ListItemButton
                key={item.path}
                component={RouterLink}
                to={item.path}
                sx={{
                  borderRadius: 3,
                  px: 1.75,
                  py: 1.2,
                  color: active ? COLORS.textPrimary : COLORS.textSecondary,
                  background: active
                    ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.22) 0%, rgba(139, 92, 246, 0.16) 100%)'
                    : 'transparent',
                  border: active
                    ? `1px solid ${COLORS.borderGlow}`
                    : '1px solid transparent',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: active
                      ? 'rgba(99, 102, 241, 0.24)'
                      : 'rgba(148, 163, 184, 0.08)',
                    color: COLORS.textPrimary,
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 38,
                    color: active ? COLORS.accentBlue : 'inherit',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: active ? 700 : 500,
                    fontSize: 15,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Box>

      <Box>
        <Divider sx={{ mb: 2 }} />
        {isAuthenticated ? (
          <Stack spacing={1.5}>
            <Stack
              component={RouterLink}
              to="/profile"
              direction="row"
              spacing={1.25}
              alignItems="center"
              sx={{
                textDecoration: 'none',
                color: 'inherit',
                p: 1,
                borderRadius: 3,
                transition: 'background 0.2s ease',
                '&:hover': { bgcolor: 'rgba(148, 163, 184, 0.08)' },
              }}
            >
              <UserAvatar
                src={user.profilePicture}
                name={user.fullName || user.username}
                size={38}
                ring
              />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" fontWeight={700} noWrap>
                  {user.fullName}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap display="block">
                  @{user.username}
                </Typography>
              </Box>
            </Stack>

            <Button
              variant="outlined"
              color="inherit"
              fullWidth
              startIcon={<LogoutRoundedIcon />}
              onClick={handleLogout}
              sx={{
                borderColor: COLORS.borderSubtle,
                color: COLORS.textSecondary,
                '&:hover': {
                  borderColor: 'error.main',
                  color: 'error.light',
                  bgcolor: 'rgba(244, 63, 94, 0.08)',
                },
              }}
            >
              Logout
            </Button>
          </Stack>
        ) : (
          <Stack spacing={1}>
            <Button
              component={RouterLink}
              to="/login"
              variant="contained"
              fullWidth
              startIcon={<LoginRoundedIcon />}
            >
              Log In
            </Button>
            <Button
              component={RouterLink}
              to="/register"
              variant="outlined"
              fullWidth
              sx={{ borderColor: COLORS.borderSubtle }}
            >
              Sign Up
            </Button>
          </Stack>
        )}
      </Box>
    </Box>
  );
}

export default Sidebar;
