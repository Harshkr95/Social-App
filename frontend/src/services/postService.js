import api from './api';

export const fetchPostsRequest = async (params = {}) => {
  const { data } = await api.get('/posts', { params });
  return data;
};

export const fetchPostByIdRequest = async (postId) => {
  const { data } = await api.get(`/posts/${postId}`);
  return data;
};

export const fetchUserPostsRequest = async (userId, params = {}) => {
  const { data } = await api.get(`/posts/user/${encodeURIComponent(userId)}`, {
    params,
  });
  return data;
};

export const createPostRequest = async ({ caption, imageFile, onUploadProgress }) => {
  const formData = new FormData();
  if (caption) formData.append('caption', caption);
  if (imageFile) formData.append('image', imageFile);

  const { data } = await api.post('/posts', formData, {
    onUploadProgress: (progressEvent) => {
      if (onUploadProgress && progressEvent.total) {
        const percent = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onUploadProgress(percent);
      }
    },
  });
  return data;
};

export const deletePostRequest = async (postId) => {
  const { data } = await api.delete(`/posts/${postId}`);
  return data;
};

export const likePostRequest = async (postId) => {
  const { data } = await api.post(`/posts/${postId}/like`);
  return data;
};

export const unlikePostRequest = async (postId) => {
  const { data } = await api.delete(`/posts/${postId}/like`);
  return data;
};

export const addCommentRequest = async (postId, text) => {
  const { data } = await api.post(`/posts/${postId}/comments`, { text });
  return data;
};

export const fetchCommentsRequest = async (postId) => {
  const { data } = await api.get(`/posts/${postId}/comments`);
  return data;
};
