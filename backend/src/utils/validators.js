export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,24}$/;
export const OBJECT_ID_REGEX = /^[a-fA-F0-9]{24}$/;

export const sanitizeText = (value, maxLength = 2000) => {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
};

export const escapeRegex = (str = '') =>
  str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const isValidEmail = (email) =>
  typeof email === 'string' && EMAIL_REGEX.test(email.trim());

export const isValidUsername = (username) =>
  typeof username === 'string' && USERNAME_REGEX.test(username.trim());

export const isValidPassword = (password) =>
  typeof password === 'string' && password.length >= 6;

export const isValidObjectId = (id) =>
  typeof id === 'string' && OBJECT_ID_REGEX.test(id);
