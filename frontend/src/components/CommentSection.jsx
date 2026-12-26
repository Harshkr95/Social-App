import { useState } from 'react';
import {
  Box,
  CircularProgress,
  Divider,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import UserAvatar from './common/UserAvatar';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from '../context/SnackbarContext';
import { addCommentRequest } from '../services/postService';
import { getErrorMessage } from '../services/api';
import { formatRelativeTime } from '../utils/formatTime';
import { COLORS } from '../theme/theme';

function CommentSection({ post, onPostUpdated }) {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useSnackbar();
  const navigate = useNavigate();

  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const comments = post.comments || [];

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isAuthenticated) {
      showToast('Please log in to comment on posts.', 'info');
      navigate('/login');
      return;
    }

    const cleaned = text.trim();
    if (!cleaned) {
      showToast('Comment cannot be empty.', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const data = await addCommentRequest(post._id, cleaned);
      onPostUpdated(data.post);
      setText('');
      showToast('Comment added!', 'success');
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ mt: 1.5 }}>
      <Divider sx={{ mb: 1.75 }} />

      {/* Add comment form */}
      <Stack
        component="form"
        onSubmit={handleSubmit}
        direction="row"
        spacing={1.25}
        alignItems="center"
        sx={{ mb: comments.length > 0 ? 2 : 0.5 }}
      >
        <UserAvatar
          src={user?.profilePicture}
          name={user?.fullName || user?.username || '?'}
          size={34}
        />
        <TextField
          fullWidth
          size="small"
          placeholder={
            isAuthenticated ? 'Write a comment...' : 'Log in to write a comment...'
          }
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={submitting}
          inputProps={{ maxLength: 600 }}
        />
        <IconButton
          type="submit"
          color="primary"
          disabled={submitting || !text.trim()}
          aria-label="Send comment"
          sx={{
            background: text.trim() ? COLORS.gradientPrimary : 'transparent',
            color: text.trim() ? '#fff' : 'text.secondary',
            '&:hover': {
              background: COLORS.gradientPrimary,
              color: '#fff',
            },
          }}
        >
          {submitting ? (
            <CircularProgress size={18} color="inherit" />
          ) : (
            <SendRoundedIcon fontSize="small" />
          )}
        </IconButton>
      </Stack>

      {/* Comments list */}
      {comments.length === 0 ? (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', pt: 0.75 }}
        >
          No comments yet. Be the first to share your thoughts!
        </Typography>
      ) : (
        <Stack spacing={1.25} sx={{ maxHeight: 280, overflowY: 'auto', pr: 0.5 }}>
          {comments.map((comment) => (
            <Stack
              key={comment._id}
              direction="row"
              spacing={1.25}
              alignItems="flex-start"
            >
              <Box
                component={RouterLink}
                to={`/profile/${comment.user?._id}`}
                sx={{ textDecoration: 'none', flexShrink: 0 }}
              >
                <UserAvatar
                  src={comment.user?.profilePicture}
                  name={comment.user?.fullName || comment.user?.username || 'U'}
                  size={30}
                />
              </Box>
              <Box
                sx={{
                  flexGrow: 1,
                  minWidth: 0,
                  bgcolor: 'rgba(11, 16, 32, 0.65)',
                  border: `1px solid ${COLORS.borderSubtle}`,
                  borderRadius: 3,
                  px: 1.5,
                  py: 1,
                }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="baseline"
                  justifyContent="space-between"
                >
                  <Typography
                    component={RouterLink}
                    to={`/profile/${comment.user?._id}`}
                    variant="caption"
                    fontWeight={700}
                    sx={{
                      color: COLORS.textPrimary,
                      textDecoration: 'none',
                      '&:hover': { textDecoration: 'underline' },
                    }}
                  >
                    @{comment.user?.username || 'user'}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ fontSize: 11 }}>
                    {formatRelativeTime(comment.createdAt)}
                  </Typography>
                </Stack>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.35,
                    color: '#E2E8F0',
                    wordBreak: 'break-word',
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {comment.text}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default CommentSection;
