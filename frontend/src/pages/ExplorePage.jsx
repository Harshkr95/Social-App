import { useState } from 'react';
import {
  Chip,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import WhatshotRoundedIcon from '@mui/icons-material/WhatshotRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import PostFeed from '../components/PostFeed';
import { usePosts } from '../hooks/usePosts';
import { COLORS } from '../theme/theme';

function ExplorePage() {
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sort, setSort] = useState('popular');

  const {
    posts,
    pagination,
    loading,
    loadingMore,
    error,
    reload,
    loadMore,
    updatePost,
    removePost,
  } = usePosts({ pageSize: 6, search: searchQuery, sort });

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  return (
    <Stack spacing={2.5}>
      <Typography variant="h5">Explore</Typography>

      <Stack component="form" onSubmit={handleSearchSubmit} spacing={1.5}>
        <TextField
          fullWidth
          size="small"
          placeholder="Search captions, names, or @usernames..."
          value={searchInput}
          onChange={(e) => {
            setSearchInput(e.target.value);
            if (!e.target.value.trim()) setSearchQuery('');
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
        />

        <Stack direction="row" spacing={1}>
          <Chip
            icon={<WhatshotRoundedIcon />}
            label="Most Liked"
            clickable
            onClick={() => setSort('popular')}
            sx={{
              fontWeight: 600,
              bgcolor:
                sort === 'popular'
                  ? 'rgba(99, 102, 241, 0.2)'
                  : 'rgba(23, 32, 51, 0.8)',
              border: `1px solid ${
                sort === 'popular' ? COLORS.accentBlue : COLORS.borderSubtle
              }`,
              color: sort === 'popular' ? '#fff' : COLORS.textSecondary,
            }}
          />
          <Chip
            icon={<ScheduleRoundedIcon />}
            label="Newest"
            clickable
            onClick={() => setSort('newest')}
            sx={{
              fontWeight: 600,
              bgcolor:
                sort === 'newest'
                  ? 'rgba(99, 102, 241, 0.2)'
                  : 'rgba(23, 32, 51, 0.8)',
              border: `1px solid ${
                sort === 'newest' ? COLORS.accentBlue : COLORS.borderSubtle
              }`,
              color: sort === 'newest' ? '#fff' : COLORS.textSecondary,
            }}
          />
        </Stack>
      </Stack>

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
        emptyTitle={searchQuery ? 'No matching posts' : 'Nothing to explore yet'}
        emptyDescription={
          searchQuery
            ? `No posts matched "${searchQuery}". Try a different keyword.`
            : 'Once users share posts, trending and recent content will appear here.'
        }
      />
    </Stack>
  );
}

export default ExplorePage;
