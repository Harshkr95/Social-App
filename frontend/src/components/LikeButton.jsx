import { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Popover,
  Stack,
  Typography,
} from '@mui/material';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from '../context/SnackbarContext';
import { likePostRequest, unlikePostRequest } from '../services/postService';
import { getErrorMessage } from '../services/api';

function LikeButton({ post, onPostUpdated }) {
  const { isAuthenticated } = useAuth();
  const { showToast } = useSnackbar();
  const navigate = useNavigate();

  const [busy, setBusy] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleToggleLike = async () => {
    if (!isAuthenticated) {
      showToast('Please log in to like posts.', 'info');
      navigate('/login');
      return;
    }
    if (busy) return;

    setBusy(true);
    try {
      const data = post.isLiked
        ? await unlikePostRequest(post._id)
        : await likePostRequest(post._id);
      onPostUpdated(data.post);
      if (!post.isLiked) {
        showToast('Post liked!', 'success');
      }
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setBusy(false);
    }
  };

  const likesList = post.likes || [];

  return (
    <Stack direction="row" alignItems="center" spacing={0.25}>
      <IconButton
        size="small"
        onClick={handleToggleLike}
        disabled={busy}
        aria-label={post.isLiked ? 'Unlike post' : 'Like post'}
        sx={{
          color: post.isLiked ? 'error.main' : 'text.secondary',
          transition: 'transform 0.15s ease, color 0.15s ease',
          '&:hover': {
            color: 'error.main',
            bgcolor: 'rgba(244, 63, 94, 0.1)',
            transform: 'scale(1.1)',
          },
        }}
      >
        {post.isLiked ? (
          <FavoriteRoundedIcon fontSize="small" />
        ) : (
          <FavoriteBorderRoundedIcon fontSize="small" />
        )}
      </IconButton>

      <Button
        size="small"
        color="inherit"
        disabled={likesList.length === 0}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        sx={{
          minWidth: 0,
          px: 0.75,
          py: 0.25,
          fontSize: 13.5,
          fontWeight: 600,
          color: post.isLiked ? 'error.light' : 'text.secondary',
          '&.Mui-disabled': {
            color: 'text.secondary',
          },
        }}
      >
        {post.likesCount ?? likesList.length}
      </Button>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        slotProps={{
          paper: {
            sx: { p: 1.5, minWidth: 180, maxWidth: 260, borderRadius: 3 },
          },
        }}
      >
        <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ px: 1 }}>
          Liked by
        </Typography>
        <Box sx={{ maxHeight: 200, overflowY: 'auto', mt: 0.5 }}>
          <List dense disablePadding>
            {likesList.map((liker) => (
              <ListItem key={liker._id} sx={{ px: 1, py: 0.35 }}>
                <ListItemText
                  primary={`@${liker.username || 'user'}`}
                  primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </Popover>
    </Stack>
  );
}

export default LikeButton;
