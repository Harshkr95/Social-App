import { Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CreatePost from '../components/CreatePost';

function CreatePostPage() {
  const navigate = useNavigate();

  return (
    <Stack spacing={2.5}>
      <Stack spacing={0.5}>
        <Typography variant="h5">Create Post</Typography>
        <Typography variant="body2" color="text.secondary">
          Share a caption, upload an image, or combine both with the community.
        </Typography>
      </Stack>

      <CreatePost onPostCreated={() => navigate('/feed')} />
    </Stack>
  );
}

export default CreatePostPage;
