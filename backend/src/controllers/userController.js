import User from '../models/User.js';
import Post from '../models/Post.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { removeImageAsset, uploadImageFile } from '../services/imageService.js';
import { escapeRegex, isValidObjectId, sanitizeText } from '../utils/validators.js';

export const getUsers = asyncHandler(async (req, res) => {
  const search = sanitizeText(req.query.search || '', 60);
  const limit = Math.min(20, Math.max(1, Number.parseInt(req.query.limit, 10) || 6));

  const query = {};
  if (search) {
    const regex = new RegExp(escapeRegex(search), 'i');
    query.$or = [{ username: regex }, { fullName: regex }];
  }

  const users = await User.find(query)
    .select('fullName username profilePicture bio createdAt')
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  const userIds = users.map((u) => u._id);
  const postCounts = await Post.aggregate([
    { $match: { author: { $in: userIds } } },
    { $group: { _id: '$author', postsCount: { $sum: 1 } } },
  ]);

  const countMap = new Map(postCounts.map((p) => [p._id.toString(), p.postsCount]));

  res.status(200).json({
    success: true,
    users: users.map((user) => ({
      _id: user._id,
      fullName: user.fullName,
      username: user.username,
      profilePicture: user.profilePicture || '',
      bio: user.bio || '',
      postsCount: countMap.get(user._id.toString()) || 0,
      createdAt: user.createdAt,
    })),
  });
});

export const getUserProfile = asyncHandler(async (req, res) => {
  const { idOrUsername } = req.params;

  let user = null;
  if (isValidObjectId(idOrUsername)) {
    user = await User.findById(idOrUsername);
  } else {
    user = await User.findOne({ username: idOrUsername.trim().toLowerCase() });
  }

  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  const [statsAgg] = await Post.aggregate([
    { $match: { author: user._id } },
    {
      $group: {
        _id: '$author',
        postsCount: { $sum: 1 },
        totalLikes: { $sum: { $size: { $ifNull: ['$likes', []] } } },
        totalComments: { $sum: { $size: { $ifNull: ['$comments', []] } } },
      },
    },
  ]);

  res.status(200).json({
    success: true,
    user: {
      ...user.toPublicJSON(),
      postsCount: statsAgg?.postsCount || 0,
      totalLikes: statsAgg?.totalLikes || 0,
      totalComments: statsAgg?.totalComments || 0,
    },
  });
});

export const updateMyProfile = asyncHandler(async (req, res) => {
  const user = req.user;

  if (typeof req.body.fullName === 'string') {
    const cleanedName = sanitizeText(req.body.fullName, 60);
    if (cleanedName.length < 2) {
      throw new ApiError(400, 'Full name must be at least 2 characters.');
    }
    user.fullName = cleanedName;
  }

  if (typeof req.body.bio === 'string') {
    user.bio = sanitizeText(req.body.bio, 160);
  }

  if (req.file) {
    const uploaded = await uploadImageFile(req.file, '3w-social-app/avatars');
    if (user.profilePicturePublicId) {
      await removeImageAsset(user.profilePicturePublicId);
    }
    user.profilePicture = uploaded.url;
    user.profilePicturePublicId = uploaded.publicId;
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    user: user.toPublicJSON(),
  });
});
