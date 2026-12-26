import { Box, Paper, Skeleton, Stack } from '@mui/material';

function PostSkeleton() {
  return (
    <Paper sx={{ p: 2.5, borderRadius: 4 }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
        <Skeleton variant="circular" width={42} height={42} />
        <Box sx={{ flexGrow: 1 }}>
          <Skeleton width="35%" height={18} />
          <Skeleton width="22%" height={14} sx={{ mt: 0.5 }} />
        </Box>
      </Stack>
      <Skeleton width="92%" height={16} sx={{ mb: 1 }} />
      <Skeleton width="68%" height={16} sx={{ mb: 2 }} />
      <Skeleton
        variant="rounded"
        width="100%"
        height={240}
        sx={{ borderRadius: 3, mb: 2 }}
      />
      <Stack direction="row" spacing={2}>
        <Skeleton width={64} height={28} sx={{ borderRadius: 999 }} />
        <Skeleton width={64} height={28} sx={{ borderRadius: 999 }} />
      </Stack>
    </Paper>
  );
}

export default PostSkeleton;
