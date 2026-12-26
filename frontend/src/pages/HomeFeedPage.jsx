import { Button, Stack, Typography } from '@mui/material';
import AddBoxRoundedIcon from '@mui/icons-material/AddBoxRounded';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import CreatePost from '../components/CreatePost';
import PostFeed from '../components/PostFeed';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../hooks/usePosts';

function HomeFeedPage() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const {
    posts,
    pagination,
    loading,
    loadingMore,
    error,
    reload,
    loadMore,
    updatePost,
    prependPost,
    removePost,
  } = usePosts({ pageSize: 6, sort: 'newest' });

  return (
    <Stack spacing={2.5}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="h5">Home Feed</Typography>
        <Button
          component={RouterLink}
          to={isAuthenticated ? '/create' : '/login'}
          variant="contained"
          size="small"
          startIcon={<AddBoxRoundedIcon />}
        >
          Create Post
        </Button>
      </Stack>

      {isAuthenticated && <CreatePost compact onPostCreated={prependPost} />}

      <PostFeed
        posts={posts}
        loading={loading}
        loadingMore={loadingMore}
        error={error}
        hasMore={pagination.hasMore}
        onRetry={reload}
        onLoadMore={loadMore}
        onPostUpdated={updatePost}
        onPostDeleted={removePost}
        emptyActionLabel={isAuthenticated ? 'Create First Post' : 'Sign Up to Post'}
        onEmptyAction={() => navigate(isAuthenticated ? '/create' : '/register')}
      />
    </Stack>
  );
}

export default HomeFeedPage;
