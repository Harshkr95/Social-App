import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  clearAuthCookie,
  setAuthCookie,
  signAuthToken,
} from '../utils/token.js';
import {
  isValidEmail,
  isValidPassword,
  isValidUsername,
  sanitizeText,
} from '../utils/validators.js';

export const register = asyncHandler(async (req, res) => {
  const fullName = sanitizeText(req.body.fullName, 60);
  const username = sanitizeText(req.body.username, 24).toLowerCase();
  const email = sanitizeText(req.body.email, 120).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const confirmPassword =
    typeof req.body.confirmPassword === 'string' ? req.body.confirmPassword : null;

  if (!fullName || !username || !email || !password) {
    throw new ApiError(400, 'Full name, username, email, and password are required.');
  }

  if (fullName.length < 2) {
    throw new ApiError(400, 'Full name must be at least 2 characters.');
  }

  if (!isValidUsername(username)) {
    throw new ApiError(
      400,
      'Username must be 3–24 characters and contain only letters, numbers, and underscores.'
    );
  }

  if (!isValidEmail(email)) {
    throw new ApiError(400, 'Please provide a valid email address.');
  }

  if (!isValidPassword(password)) {
    throw new ApiError(400, 'Password must be at least 6 characters long.');
  }

  if (confirmPassword !== null && password !== confirmPassword) {
    throw new ApiError(400, 'Passwords do not match.');
  }

  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    if (existingUser.email === email) {
      throw new ApiError(409, 'An account with this email already exists.');
    }
    throw new ApiError(409, 'This username is already taken.');
  }

  const user = await User.create({
    fullName,
    username,
    email,
    password,
  });

  const token = signAuthToken(user._id);
  setAuthCookie(res, token);

  res.status(201).json({
    success: true,
    message: 'Account created successfully.',
    token,
    user: user.toPublicJSON(),
  });
});

export const login = asyncHandler(async (req, res) => {
  const rawIdentifier = req.body.identifier || req.body.email || req.body.username || '';
  const identifier = sanitizeText(rawIdentifier, 120).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password : '';

  if (!identifier || !password) {
    throw new ApiError(400, 'Email or username and password are required.');
  }

  const user = await User.findOne({
    $or: [{ email: identifier }, { username: identifier }],
  }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid credentials. Please check your details and try again.');
  }

  const token = signAuthToken(user._id);
  setAuthCookie(res, token);

  res.status(200).json({
    success: true,
    message: 'Logged in successfully.',
    token,
    user: user.toPublicJSON(),
  });
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);
  res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user.toPublicJSON(),
  });
});
