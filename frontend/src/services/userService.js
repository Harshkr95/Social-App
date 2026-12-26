import api from './api';

export const fetchUsersRequest = async (params = {}) => {
  const { data } = await api.get('/users', { params });
  return data;
};

export const fetchUserProfileRequest = async (idOrUsername) => {
  const { data } = await api.get(`/users/${encodeURIComponent(idOrUsername)}`);
  return data;
};

export const updateProfileRequest = async ({ fullName, bio, avatarFile }) => {
  const formData = new FormData();
  if (typeof fullName === 'string') formData.append('fullName', fullName);
  if (typeof bio === 'string') formData.append('bio', bio);
  if (avatarFile) formData.append('image', avatarFile);

  const { data } = await api.patch('/users/me', formData);
  return data;
};
