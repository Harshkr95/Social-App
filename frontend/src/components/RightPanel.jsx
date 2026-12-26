import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Divider,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import UserAvatar from './common/UserAvatar';
import { fetchUsersRequest } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme/theme';

function RightPanel() {
  const { user, isAuthenticated } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadMembers = async () => {
      try {
        const data = await fetchUsersRequest({ limit: 5 });
        if (active) setMembers(data.users || []);
      } catch {
        // Non-critical sidebar panel
      } finally {
        if (active) setLoading(false);
      }
    };
    loadMembers();
    return () => {
      active = false;
    };
  }, []);

  return (
    <Box
      component="aside"
      sx={{
        width: 300,
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        height: '100vh',
        overflowY: 'auto',
        p: 2.5,
      }}
    >
      <Stack spacing={2.5}>
        {/* Current user quick card */}
        {isAuthenticated ? (
          <Paper
            sx={{
              p: 2.25,
              borderRadius: 4,
              background:
                'linear-gradient(145deg, rgba(99, 102, 241, 0.14) 0%, rgba(23, 32, 51, 0.96) 100%)',
              borderColor: COLORS.borderGlow,
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
              <UserAvatar
                src={user.profilePicture}
                name={user.fullName || user.username}
                size={46}
                ring
              />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle1" noWrap>
                  {user.fullName}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap display="block">
                  @{user.username}
                </Typography>
              </Box>
            </Stack>
            <Button
              component={RouterLink}
              to="/create"
              variant="contained"
              fullWidth
              size="small"
            >
              Share a New Post
            </Button>
          </Paper>
        ) : (
          <Paper
            sx={{
              p: 2.25,
              borderRadius: 4,
              background:
                'linear-gradient(145deg, rgba(99, 102, 241, 0.16) 0%, rgba(139, 92, 246, 0.1) 100%)',
              borderColor: COLORS.borderGlow,
            }}
          >
            <Typography variant="subtitle1" gutterBottom>
              Join 3W Social
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Create an account to share photos, like posts, and join the conversation.
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button component={RouterLink} to="/register" variant="contained" size="small" fullWidth>
                Sign Up
              </Button>
              <Button
                component={RouterLink}
                to="/login"
                variant="outlined"
                size="small"
                fullWidth
                sx={{ borderColor: COLORS.borderSubtle }}
              >
                Log In
              </Button>
            </Stack>
          </Paper>
        )}

        {/* Recent members list from MongoDB */}
        <Paper sx={{ p: 2.25, borderRadius: 4 }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
            <PeopleAltRoundedIcon sx={{ fontSize: 18, color: COLORS.accentPurple }} />
            <Typography variant="subtitle2" fontWeight={700}>
              Community Members
            </Typography>
          </Stack>
          <Divider sx={{ mb: 1.5 }} />

          {loading ? (
            <Stack spacing={1.5}>
              {[1, 2, 3].map((i) => (
                <Stack key={i} direction="row" spacing={1.25} alignItems="center">
                  <Skeleton variant="circular" width={36} height={36} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Skeleton width="60%" height={14} />
                    <Skeleton width="40%" height={12} sx={{ mt: 0.5 }} />
                  </Box>
                </Stack>
              ))}
            </Stack>
          ) : members.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Be the first to join and start posting!
            </Typography>
          ) : (
            <Stack spacing={1.5}>
              {members.map((member) => (
                <Stack
                  key={member._id}
                  component={RouterLink}
                  to={`/profile/${member._id}`}
                  direction="row"
                  spacing={1.25}
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    p: 0.75,
                    mx: -0.75,
                    borderRadius: 2.5,
                    transition: 'background 0.2s ease',
                    '&:hover': { bgcolor: 'rgba(148, 163, 184, 0.08)' },
                  }}
                >
                  <Stack direction="row" spacing={1.25} alignItems="center" sx={{ minWidth: 0 }}>
                    <UserAvatar
                      src={member.profilePicture}
                      name={member.fullName || member.username}
                      size={36}
                    />
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" fontWeight={600} noWrap>
                        {member.fullName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap display="block">
                        @{member.username}
                      </Typography>
                    </Box>
                  </Stack>
                  <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>
                    {member.postsCount} {member.postsCount === 1 ? 'post' : 'posts'}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          )}
        </Paper>

        <Typography variant="caption" color="text.secondary" sx={{ px: 1 }}>
          3W Social App • Full Stack Internship Project
        </Typography>
      </Stack>
    </Box>
  );
}

export default RightPanel;
