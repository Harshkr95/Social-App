import { Box, Stack, Typography } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { COLORS } from '../../theme/theme';

function AppLogo({ size = 'medium' }) {
  const iconBox = size === 'small' ? 32 : size === 'large' ? 46 : 38;
  const textVariant = size === 'small' ? 'subtitle1' : size === 'large' ? 'h5' : 'h6';

  return (
    <Stack direction="row" spacing={1.25} alignItems="center">
      <Box
        sx={{
          width: iconBox,
          height: iconBox,
          borderRadius: 3,
          background: COLORS.gradientPrimary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 18px rgba(99, 102, 241, 0.35)',
          flexShrink: 0,
        }}
      >
        <AutoAwesomeRoundedIcon
          sx={{ color: '#fff', fontSize: Math.round(iconBox * 0.56) }}
        />
      </Box>
      <Typography
        variant={textVariant}
        component="span"
        sx={{
          fontWeight: 800,
          letterSpacing: '-0.02em',
          background: 'linear-gradient(90deg, #F8FAFC 0%, #C7D2FE 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        3W Social
      </Typography>
    </Stack>
  );
}

export default AppLogo;
