import { Avatar, Box } from '@mui/material';
import { getInitials } from '../../utils/formatTime';

const AVATAR_COLORS = [
  '#2563eb',
  '#7c3aed',
  '#0891b2',
  '#059669',
  '#d97706',
  '#e11d48',
];

const getColorForName = (name = '') => {
  let sum = 0;
  for (let i = 0; i < name.length; i += 1) {
    sum += name.charCodeAt(i);
  }
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
};

function UserAvatar({
  src = '',
  name = '?',
  size = 40,
  ring = false,
  sx = {},
}) {
  const avatar = (
    <Avatar
      src={src || undefined}
      alt={name}
      sx={{
        width: size,
        height: size,
        fontSize: Math.max(12, Math.round(size * 0.38)),
        fontWeight: 700,
        bgcolor: getColorForName(name),
        color: '#ffffff',
        ...sx,
      }}
    >
      {getInitials(name)}
    </Avatar>
  );

  if (!ring) return avatar;

  return (
    <Box
      sx={{
        p: '2px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #22c55e 0%, #eab308 55%, #3b82f6 100%)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          borderRadius: '50%',
          p: '2px',
          bgcolor: 'background.default',
          display: 'inline-flex',
        }}
      >
        {avatar}
      </Box>
    </Box>
  );
}

export default UserAvatar;
