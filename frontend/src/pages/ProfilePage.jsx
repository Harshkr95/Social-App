import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import PhotoCameraRoundedIcon from '@mui/icons-material/PhotoCameraRounded';
import { useNavigate, useParams } from 'react-router-dom';
import UserAvatar from '../components/common/UserAvatar';
import PostFeed from '../components/PostFeed';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';
import { useAuth } from '../context/AuthContext';
import { useSnackbar } from '../context/SnackbarContext';
import { fetchUserPostsRequest } from '../services/postService';
import {
  fetchUserProfileRequest,
  updateProfileRequest,
} from '../services/userService';
import { getErrorMessage } from '../services/api';
import { COLORS } from '../theme/theme';

function ProfilePage() {
  const { userId } = useParams();
  const { user: currentUser, updateUser, isAuthenticated } = useAuth();
  const { showToast } = useSnackbar();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const targetId = userId || currentUser?._id;
  const isOwnProfile =
    Boolean(currentUser?._id) &&
    (!userId || userId === currentUser._id || userId === currentUser.username);

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({ hasMore: false, page: 1 });
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');

  // Edit profile dialog state
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [saving, setSaving] = useState(false);

  const loadProfileAndPosts = useCallback(async () => {
    if (!targetId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const [profileRes, postsRes] = await Promise.all([
        fetchUserProfileRequest(targetId),
        fetchUserPostsRequest(targetId, { page: 1, limit: 8 }),
      ]);
      setProfile(profileRes.user);
      setPosts(postsRes.posts || []);
      setPagination(postsRes.pagination || { hasMore: false, page: 1 });
    } catch (err) {
      setError(getErrorMessage(err, 'Unable to load profile.'));
    } finally {
      setLoading(false);
    }
  }, [targetId]);

  useEffect(() => {
    if (!userId && !isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }
    loadProfileAndPosts();
  }, [userId, isAuthenticated, navigate, loadProfileAndPosts]);

  const handleLoadMore = async () => {
    if (!pagination.hasMore || loadingMore) return;
    setLoadingMore(true);
    try {
      const nextPage = (pagination.page || 1) + 1;
      const res = await fetchUserPostsRequest(targetId, {
        page: nextPage,
        limit: 8,
      });
      setPosts((prev) => [...prev, ...(res.posts || [])]);
      setPagination(res.pagination);
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setLoadingMore(false);
    }
  };

  const handleOpenEdit = () => {
    setEditName(profile?.fullName || '');
    setEditBio(profile?.bio || '');
    setAvatarFile(null);
    setAvatarPreview(profile?.profilePicture || '');
    setEditOpen(true);
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Profile picture must be under 5 MB.', 'error');
      return;
    }
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    if (editName.trim().length < 2) {
      showToast('Full name must be at least 2 characters.', 'warning');
      return;
    }

    setSaving(true);
    try {
      const data = await updateProfileRequest({
        fullName: editName.trim(),
        bio: editBio.trim(),
        avatarFile,
      });
      updateUser(data.user);
      setProfile((prev) => ({ ...prev, ...data.user }));
      setEditOpen(false);
      showToast('Profile updated!', 'success');
      loadProfileAndPosts();
    } catch (err) {
      showToast(getErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading profile..." />;
  if (error) return <ErrorMessage message={error} onRetry={loadProfileAndPosts} />;
  if (!profile) return null;

  return (
    <Stack spacing={3}>
      {/* Profile Header Card */}
      <Paper
        sx={{
          p: { xs: 2.5, sm: 3.5 },
          borderRadius: 5,
          background:
            'linear-gradient(145deg, rgba(99, 102, 241, 0.16) 0%, rgba(23, 32, 51, 0.96) 55%)',
          borderColor: COLORS.borderGlow,
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2.5}
          alignItems={{ xs: 'center', sm: 'flex-start' }}
          textAlign={{ xs: 'center', sm: 'left' }}
        >
          <UserAvatar
            src={profile.profilePicture}
            name={profile.fullName || profile.username}
            size={84}
            ring
          />

          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'center', sm: 'flex-start' }}
              spacing={1.5}
            >
              <Box>
                <Typography variant="h5">{profile.fullName}</Typography>
                <Typography variant="body2" color="text.secondary">
                  @{profile.username}
                </Typography>
              </Box>

              {isOwnProfile && (
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<EditRoundedIcon />}
                  onClick={handleOpenEdit}
                  sx={{ borderColor: COLORS.borderGlow }}
                >
                  Edit Profile
                </Button>
              )}
            </Stack>

            {profile.bio && (
              <Typography variant="body2" sx={{ mt: 1.5, color: '#E2E8F0' }}>
                {profile.bio}
              </Typography>
            )}

            <Divider sx={{ my: 2 }} />

            <Stack
              direction="row"
              spacing={4}
              justifyContent={{ xs: 'center', sm: 'flex-start' }}
            >
              <Box>
                <Typography variant="h6">{profile.postsCount ?? posts.length}</Typography>
                <Typography variant="caption" color="text.secondary">
                  Posts
                </Typography>
              </Box>
              <Box>
                <Typography variant="h6">{profile.totalLikes ?? 0}</Typography>
                <Typography variant="caption" color="text.secondary">
                  Likes Received
                </Typography>
              </Box>
              <Box>
                <Typography variant="h6">{profile.totalComments ?? 0}</Typography>
                <Typography variant="caption" color="text.secondary">
                  Comments
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Stack>
      </Paper>

      <Typography variant="h6">
        {isOwnProfile ? 'Your Posts' : `${profile.fullName}'s Posts`}
      </Typography>

      <PostFeed
        posts={posts}
        loading={false}
        loadingMore={loadingMore}
        error=""
        hasMore={pagination.hasMore}
        onLoadMore={handleLoadMore}
        onPostUpdated={(updated) =>
          setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)))
        }
        onPostDeleted={(postId) => {
          setPosts((prev) => prev.filter((p) => p._id !== postId));
          setProfile((prev) =>
            prev ? { ...prev, postsCount: Math.max(0, (prev.postsCount || 1) - 1) } : prev
          );
        }}
        emptyTitle="No posts yet"
        emptyDescription={
          isOwnProfile
            ? 'Share your first text update or photo with the community!'
            : `@${profile.username} hasn't posted anything yet.`
        }
        emptyActionLabel={isOwnProfile ? 'Create Post' : undefined}
        onEmptyAction={isOwnProfile ? () => navigate('/create') : undefined}
      />

      {/* Edit Profile Dialog */}
      <Dialog
        open={editOpen}
        onClose={() => !saving && setEditOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Edit Profile</DialogTitle>
        <Box component="form" onSubmit={handleSaveProfile}>
          <DialogContent>
            <Stack spacing={2.5} alignItems="center">
              <Stack alignItems="center" spacing={1}>
                <UserAvatar
                  src={avatarPreview}
                  name={editName || profile.username}
                  size={76}
                  ring
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  hidden
                  onChange={handleAvatarChange}
                />
                <Button
                  size="small"
                  startIcon={<PhotoCameraRoundedIcon />}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Change Photo
                </Button>
              </Stack>

              <TextField
                label="Full Name"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                required
                fullWidth
                size="small"
              />
              <TextField
                label="Bio"
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                multiline
                minRows={2}
                maxRows={4}
                fullWidth
                size="small"
                inputProps={{ maxLength: 160 }}
                helperText={`${editBio.length}/160`}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2.5 }}>
            <Button onClick={() => setEditOpen(false)} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" disabled={saving}>
              {saving ? <CircularProgress size={20} color="inherit" /> : 'Save Changes'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Stack>
  );
}

export default ProfilePage;
