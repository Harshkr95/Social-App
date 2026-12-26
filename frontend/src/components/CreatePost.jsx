import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import UserAvatar from './common/UserAvatar';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from '../context/SnackbarContext';
import { createPostRequest } from '../services/postService';
import { getErrorMessage } from '../services/api';
import { COLORS } from '../theme/theme';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

function CreatePost({ onPostCreated, compact = false }) {
  const { user } = useAuth();
  const { showToast } = useSnackbar();
  const fileInputRef = useRef(null);

  const [caption, setCaption] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Unsupported file format. Please choose a JPG, PNG, WebP, or GIF image.');
      event.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError('Image must be 5 MB or smaller.');
      event.target.value = '';
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setError('');
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const cleanedCaption = caption.trim();

    if (!cleanedCaption && !imageFile) {
      setError('Please write a caption or select an image to share.');
      return;
    }

    setSubmitting(true);
    setError('');
    setUploadProgress(0);

    try {
      const data = await createPostRequest({
        caption: cleanedCaption,
        imageFile,
        onUploadProgress: (percent) => setUploadProgress(percent),
      });

      setCaption('');
      handleRemoveImage();
      setUploadProgress(0);
      showToast('Post published successfully!', 'success');
      if (onPostCreated) onPostCreated(data.post);
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to publish post.'));
      showToast(getErrorMessage(err, 'Failed to publish post.'), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        p: compact ? 2 : { xs: 2.5, sm: 3 },
        borderRadius: 4,
        borderColor: COLORS.borderSubtle,
        transition: 'border-color 0.25s ease',
        '&:focus-within': {
          borderColor: COLORS.borderGlow,
        },
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <UserAvatar
            src={user?.profilePicture}
            name={user?.fullName || user?.username || 'U'}
            size={42}
            ring
          />
          <TextField
            fullWidth
            multiline
            minRows={compact ? 2 : 4}
            maxRows={10}
            placeholder={`What's on your mind, ${user?.fullName?.split(' ')[0] || 'friend'}?`}
            value={caption}
            onChange={(e) => {
              setCaption(e.target.value);
              if (error) setError('');
            }}
            disabled={submitting}
            inputProps={{ maxLength: 2200 }}
          />
        </Stack>

        {error && (
          <Alert severity="error" sx={{ borderRadius: 2.5 }}>
            {error}
          </Alert>
        )}

        {/* Upload Drop Zone (shown when full page & no image selected) */}
        {!compact && !previewUrl && (
          <Box
            onClick={() => fileInputRef.current?.click()}
            sx={{
              p: 3.5,
              borderRadius: 3,
              border: `1.5px dashed ${COLORS.borderGlow}`,
              bgcolor: 'rgba(11, 16, 32, 0.5)',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'rgba(99, 102, 241, 0.08)',
                borderColor: COLORS.accentBlue,
              },
            }}
          >
            <CloudUploadRoundedIcon
              sx={{ fontSize: 36, color: COLORS.accentBlue, mb: 1 }}
            />
            <Typography variant="subtitle2" fontWeight={600}>
              Click to upload an image
            </Typography>
            <Typography variant="caption" color="text.secondary">
              JPG, PNG, WebP, or GIF • Optional • Max 5 MB
            </Typography>
          </Box>
        )}

        {/* Image Preview */}
        {previewUrl && (
          <Box
            sx={{
              position: 'relative',
              borderRadius: 3,
              overflow: 'hidden',
              border: `1px solid ${COLORS.borderSubtle}`,
              bgcolor: '#0B1020',
            }}
          >
            <Box
              component="img"
              src={previewUrl}
              alt="Selected preview"
              sx={{
                display: 'block',
                width: '100%',
                maxHeight: compact ? 260 : 420,
                objectFit: 'cover',
              }}
            />
            <IconButton
              size="small"
              onClick={handleRemoveImage}
              disabled={submitting}
              aria-label="Remove image"
              sx={{
                position: 'absolute',
                top: 10,
                right: 10,
                bgcolor: 'rgba(11, 16, 32, 0.8)',
                color: '#fff',
                '&:hover': { bgcolor: 'rgba(244, 63, 94, 0.9)' },
              }}
            >
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          </Box>
        )}

        {/* Upload progress indicator */}
        {submitting && (
          <Box>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="caption" color="text.secondary">
                Uploading post...
              </Typography>
              <Typography variant="caption" color="primary.light" fontWeight={600}>
                {uploadProgress}%
              </Typography>
            </Stack>
            <LinearProgress
              variant={uploadProgress > 0 ? 'determinate' : 'indeterminate'}
              value={uploadProgress}
              sx={{ borderRadius: 999, height: 6 }}
            />
          </Box>
        )}

        {/* Action row */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={1}
        >
          <Stack direction="row" spacing={1} alignItems="center">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              hidden
              onChange={handleFileSelect}
            />
            <Button
              variant="outlined"
              size="small"
              startIcon={<CloudUploadRoundedIcon />}
              onClick={() => fileInputRef.current?.click()}
              disabled={submitting}
              sx={{ borderColor: COLORS.borderSubtle }}
            >
              {imageFile ? 'Change Image' : 'Add Photo'}
            </Button>
            <Typography variant="caption" color="text.secondary">
              {caption.length}/2200
            </Typography>
          </Stack>

          <Button
            type="submit"
            variant="contained"
            endIcon={<SendRoundedIcon />}
            disabled={submitting || (!caption.trim() && !imageFile)}
          >
            {submitting ? 'Posting...' : 'Publish'}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

export default CreatePost;
