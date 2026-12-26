import { BottomNavigation as MuiBottomNav, BottomNavigationAction, Paper } from '@mui/material';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import AddBoxRoundedIcon from '@mui/icons-material/AddBoxRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme/theme';

function BottomNavigation() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const currentValue = (() => {
    if (location.pathname.startsWith('/explore')) return '/explore';
    if (location.pathname.startsWith('/create')) return '/create';
    if (location.pathname.startsWith('/profile')) return '/profile';
    if (location.pathname.startsWith('/login')) return '/login';
    return '/feed';
  })();

  return (
    <Paper
      component="nav"
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        borderRadius: 0,
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: 'none',
        borderTop: `1px solid ${COLORS.borderSubtle}`,
        bgcolor: 'rgba(11, 16, 32, 0.94)',
        backdropFilter: 'blur(14px)',
      }}
    >
      <MuiBottomNav
        value={currentValue}
        onChange={(_e, nextPath) => navigate(nextPath)}
        showLabels
        sx={{
          bgcolor: 'transparent',
          height: 64,
          '& .MuiBottomNavigationAction-root': {
            color: COLORS.textSecondary,
            minWidth: 0,
          },
          '& .Mui-selected': {
            color: `${COLORS.accentBlue} !important`,
          },
        }}
      >
        <BottomNavigationAction label="Home" value="/feed" icon={<HomeRoundedIcon />} />
        <BottomNavigationAction label="Explore" value="/explore" icon={<ExploreRoundedIcon />} />
        <BottomNavigationAction label="Create" value="/create" icon={<AddBoxRoundedIcon />} />
        {isAuthenticated ? (
          <BottomNavigationAction label="Profile" value="/profile" icon={<PersonRoundedIcon />} />
        ) : (
          <BottomNavigationAction label="Log In" value="/login" icon={<LoginRoundedIcon />} />
        )}
      </MuiBottomNav>
    </Paper>
  );
}

export default BottomNavigation;
