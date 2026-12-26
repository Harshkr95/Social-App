import { useState } from 'react';
import {
  Box,
  Button,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { Link as RouterLink } from 'react-router-dom';
import UserAvatar from './common/UserAvatar';
import LikeButton from './LikeButton';
import CommentSection from './CommentSection';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from '../context/SnackbarContext';
import { deletePostRequest } from '../services/postService';
import { getErrorMessage } from '../services/api';
import { formatRelativeTime } from '../utils/formatTime';
import { COLORS } from '../theme/theme';

function PostCard({ post, onPostUpdated, onPostDeleted }) {
  const { user } = useAuth();
  const { showToast } = useSnackbar();

  const [showComments, setShowComments] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const isAuthor =
    Boolean(user?._id) && user._id.toString() === post.author?._id?.toString();

  const handleShare = async () => {
    try {
      const shareUrl = `${window.location.origin}/feed`;
      await navigator.clipboard.writeText(shareUrl);
      showToast('Feed link copied to clipboard!', 'success');
    } catch {
      showToast('Could not copy link.', 'warning');
    }
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    try {
      await deletePostRequest(post._id);
      setConfirmOpen(false);
      showToast('Post deleted.', 'success');
      if (onPostDeleted) onPostDeleted(post._id);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Paper
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 4,
        transition: 'border-color 0.25s ease, transform 0.25s ease',
        '&:hover': {
          borderColor: COLORS.borderGlow,
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 1.75 }}
      >
        <Stack
          component={RouterLink}
          to={`/profile/${post.author?._id}`}
          direction="row"
          spacing={1.5}
          alignItems="center"
          sx={{ textDecoration: 'none', color: 'inherit', minWidth: 0 }}
        >
          <UserAvatar
            src={post.author?.profilePicture}
            name={post.author?.fullName || post.author?.username || 'U'}
            size={42}
          />
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" fontWeight={700} noWrap>
              {post.author?.fullName || post.author?.username}
            </Typography>
            <Stack direction="row" spacing={0.75} alignItems="center">
              <Typography variant="caption" color="text.secondary" noWrap>
                @{post.author?.username}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                •
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {formatRelativeTime(post.createdAt)}
              </Typography>
            </Stack>
          </Box>
        </Stack>

        {isAuthor && (
          <>
            <IconButton
              size="small"
              onClick={(e) => setMenuAnchor(e.currentTarget)}
              aria-label="Post options"
            >
              <MoreHorizRoundedIcon fontSize="small" />
            </IconButton>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={() => setMenuAnchor(null)}
            >
              <MenuItem
                onClick={() => {
                  setMenuAnchor(null);
                  setConfirmOpen(true);
                }}
                sx={{ color: 'error.light', gap: 1 }}
              >
                <DeleteOutlineRoundedIcon fontSize="small" />
                Delete Post
              </MenuItem>
            </Menu>
          </>
        )}
      </Stack>

      {/* Caption */}
      {post.caption && (
        <Typography
          variant="body1"
          sx={{
            mb: post.imageUrl ? 1.75 : 1.5,
            color: '#E2E8F0',
            lineHeight: 1.6,
            wordBreak: 'break-word',
            whiteSpace: 'pre-wrap',
          }}
        >
          {post.caption}
        </Typography>
      )}

      {/* Image */}
      {post.imageUrl && (
        <Box
          sx={{
            mb: 1.75,
            borderRadius: 3,
            overflow: 'hidden',
            border: `1px solid ${COLORS.borderSubtle}`,
            bgcolor: '#0B1020',
          }}
        >
          <Box
            component="img"
            src={post.imageUrl}
            alt={post.caption || `Post by @${post.author?.username}`}
            loading="lazy"
            sx={{
              display: 'block',
              width: '100%',
              maxHeight: 520,
              objectFit: 'cover',
            }}
          />
        </Box>
      )}

      {/* Action bar */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ pt: 0.5 }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <LikeButton post={post} onPostUpdated={onPostUpdated} />

          <Stack direction="row" alignItems="center" spacing={0.25}>
            <IconButton
              size="small"
              onClick={() => setShowComments((prev) => !prev)}
              aria-label="Toggle comments"
              sx={{
                color: showComments ? COLORS.accentBlue : 'text.secondary',
                '&:hover': {
                  color: COLORS.accentBlue,
                  bgcolor: 'rgba(99, 102, 241, 0.12)',
                },
              }}
            >
              <ChatBubbleOutlineRoundedIcon fontSize="small" />
            </IconButton>
            <Button
              size="small"
              color="inherit"
              onClick={() => setShowComments((prev) => !prev)}
              sx={{
                minWidth: 0,
                px: 0.75,
                py: 0.25,
                fontSize: 13.5,
                fontWeight: 600,
                color: showComments ? COLORS.accentBlue : 'text.secondary',
              }}
            >
              {post.commentsCount ?? post.comments?.length ?? 0}
            </Button>
          </Stack>
        </Stack>

        <IconButton
          size="small"
          onClick={handleShare}
          aria-label="Share post"
          sx={{
            color: 'text.secondary',
            '&:hover': {
              color: COLORS.accentPurple,
              bgcolor: 'rgba(139, 92, 246, 0.12)',
            },
          }}
        >
          <ShareRoundedIcon fontSize="small" />
        </IconButton>
      </Stack>

      {/* Collapsible Comments */}
      <Collapse in={showComments} timeout="auto" unmountOnExit>
        <CommentSection post={post} onPostUpdated={onPostUpdated} />
      </Collapse>

      {/* Delete confirmation dialog */}
      <Dialog open={confirmOpen} onClose={() => !deleting && setConfirmOpen(false)}>
        <DialogTitle>Delete post?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will permanently remove your post and its comments. This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setConfirmOpen(false)} disabled={deleting}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}

export default PostCard;
