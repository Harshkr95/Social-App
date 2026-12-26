import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { verifyAuthToken } from '../utils/token.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }
  if (req.cookies?.token) {
    return req.cookies.token;
  }
  return null;
};

export const protect = asyncHandler(async (req, _res, next) => {
  const token = extractToken(req);

  if (!token) {
    throw new ApiError(401, 'Please sign in to perform this action.');
  }

  let decoded;
  try {
    decoded = verifyAuthToken(token);
  } catch {
    throw new ApiError(401, 'Invalid or expired session. Please sign in again.');
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new ApiError(401, 'Account no longer exists.');
  }

  req.user = user;
  next();
});

export const optionalAuth = asyncHandler(async (req, _res, next) => {
  const token = extractToken(req);
  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const decoded = verifyAuthToken(token);
    req.user = await User.findById(decoded.id);
  } catch {
    req.user = null;
  }

  next();
});
