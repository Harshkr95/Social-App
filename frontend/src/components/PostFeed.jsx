import { Box, Button, CircularProgress, Stack } from '@mui/material';
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';
import PostCard from './PostCard';
import PostSkeleton from './common/PostSkeleton';
import ErrorMessage from './common/ErrorMessage';
import EmptyState from './common/EmptyState';
import { COLORS } from '../theme/theme';

function PostFeed({
  posts,
  loading,
  loadingMore,
  error,
  hasMore,
  onRetry,
  onLoadMore,
  onPostUpdated,
  onPostDeleted,
  emptyTitle = 'No posts yet',
  emptyDescription = 'Be the first to share a photo or thought with the community!',
  emptyActionLabel,
  onEmptyAction,
}) {
  if (loading) {
    return (
      <Stack spacing={2.5}>
        <PostSkeleton />
        <PostSkeleton />
      </Stack>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (!posts || posts.length === 0) {
    return (
      <EmptyState
        icon={<PhotoLibraryOutlinedIcon sx={{ fontSize: 44 }} />}
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
      />
    );
  }

  return (
    <Stack spacing={2.5}>
      {posts.map((post) => (
        <PostCard
          key={post._id}
          post={post}
          onPostUpdated={onPostUpdated}
          onPostDeleted={onPostDeleted}
        />
      ))}

      {hasMore && (
        <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1 }}>
          <Button
            variant="outlined"
            onClick={onLoadMore}
            disabled={loadingMore}
            sx={{
              px: 4,
              py: 1,
              borderColor: COLORS.borderGlow,
              '&:hover': {
                borderColor: COLORS.accentBlue,
                bgcolor: 'rgba(99, 102, 241, 0.1)',
              },
            }}
          >
            {loadingMore ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              'Load More Posts'
            )}
          </Button>
        </Box>
      )}
    </Stack>
  );
}

export default PostFeed;
