import Post from '../models/Post.js';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { removeImageAsset, uploadImageFile } from '../services/imageService.js';
import { POST_POPULATE_FIELDS, serializePost } from '../services/postService.js';
import { escapeRegex, isValidObjectId, sanitizeText } from '../utils/validators.js';

const buildPagination = (page, limit, total) => {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return {
    page,
    limit,
    total,
    totalPages,
    hasMore: page < totalPages,
  };
};

export const createPost = asyncHandler(async (req, res) => {
  const caption = sanitizeText(req.body.caption, 2200);
  const rawImageUrl = sanitizeText(req.body.imageUrl, 1000);

  let imageUrl = '';
  let imagePublicId = '';

  if (req.file) {
    const uploaded = await uploadImageFile(req.file, '3w-social-app/posts');
    imageUrl = uploaded.url;
    imagePublicId = uploaded.publicId;
  } else if (rawImageUrl) {
    if (!/^https?:\/\/.+/i.test(rawImageUrl)) {
      throw new ApiError(400, 'Image URL must start with http:// or https://');
    }
    imageUrl = rawImageUrl;
  }

  if (!caption && !imageUrl) {
    throw new ApiError(400, 'Please add a caption, upload an image, or both.');
  }

  const post = await Post.create({
    author: req.user._id,
    caption,
    imageUrl,
    imagePublicId,
  });

  await post.populate(POST_POPULATE_FIELDS);

  res.status(201).json({
    success: true,
    message: 'Post created successfully.',
    post: serializePost(post, req.user._id),
  });
});

export const getPosts = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(30, Math.max(1, Number.parseInt(req.query.limit, 10) || 8));
  const search = sanitizeText(req.query.search || '', 100);
  const sortMode = sanitizeText(req.query.sort || 'newest', 20);
  const skip = (page - 1) * limit;

  const query = {};

  if (search) {
    const regex = new RegExp(escapeRegex(search), 'i');
    const matchingUsers = await User.find({
      $or: [{ username: regex }, { fullName: regex }],
    })
      .select('_id')
      .lean();

    query.$or = [
      { caption: regex },
      ...(matchingUsers.length > 0
        ? [{ author: { $in: matchingUsers.map((u) => u._id) } }]
        : []),
    ];
  }

  let posts;
  let total;

  if (sortMode === 'popular') {
    const [aggResult, countResult] = await Promise.all([
      Post.aggregate([
        { $match: query },
        {
          $addFields: {
            likesCountSort: { $size: { $ifNull: ['$likes', []] } },
          },
        },
        { $sort: { likesCountSort: -1, createdAt: -1 } },
        { $skip: skip },
        { $limit: limit },
      ]),
      Post.countDocuments(query),
    ]);

    const ids = aggResult.map((doc) => doc._id);
    const populatedDocs = await Post.find({ _id: { $in: ids } }).populate(
      POST_POPULATE_FIELDS
    );
    const docMap = new Map(populatedDocs.map((d) => [d._id.toString(), d]));
    posts = ids.map((id) => docMap.get(id.toString())).filter(Boolean);
    total = countResult;
  } else {
    [posts, total] = await Promise.all([
      Post.find(query)
        .populate(POST_POPULATE_FIELDS)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Post.countDocuments(query),
    ]);
  }

  res.status(200).json({
    success: true,
    posts: posts.map((post) => serializePost(post, req.user?._id)),
    pagination: buildPagination(page, limit, total),
  });
});

export const getPostById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const post = await Post.findById(id).populate(POST_POPULATE_FIELDS);
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  res.status(200).json({
    success: true,
    post: serializePost(post, req.user?._id),
  });
});

export const getPostsByUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(30, Math.max(1, Number.parseInt(req.query.limit, 10) || 12));
  const skip = (page - 1) * limit;

  let targetUser = null;
  if (isValidObjectId(userId)) {
    targetUser = await User.findById(userId);
  } else {
    targetUser = await User.findOne({ username: userId.trim().toLowerCase() });
  }

  if (!targetUser) {
    throw new ApiError(404, 'User not found.');
  }

  const [posts, total] = await Promise.all([
    Post.find({ author: targetUser._id })
      .populate(POST_POPULATE_FIELDS)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Post.countDocuments({ author: targetUser._id }),
  ]);

  res.status(200).json({
    success: true,
    user: targetUser.toPublicJSON(),
    posts: posts.map((post) => serializePost(post, req.user?._id)),
    pagination: buildPagination(page, limit, total),
  });
});

export const deletePost = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const post = await Post.findById(id);
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  if (post.author.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'You are only allowed to delete your own posts.');
  }

  if (post.imagePublicId) {
    await removeImageAsset(post.imagePublicId);
  }

  await post.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Post deleted successfully.',
    postId: id,
  });
});

export const likePost = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  // Atomic $addToSet prevents duplicate likes even under concurrent requests
  const post = await Post.findByIdAndUpdate(
    id,
    { $addToSet: { likes: req.user._id } },
    { new: true }
  ).populate(POST_POPULATE_FIELDS);

  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Post liked.',
    post: serializePost(post, req.user._id),
  });
});

export const unlikePost = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const post = await Post.findByIdAndUpdate(
    id,
    { $pull: { likes: req.user._id } },
    { new: true }
  ).populate(POST_POPULATE_FIELDS);

  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  res.status(200).json({
    success: true,
    message: 'Post unliked.',
    post: serializePost(post, req.user._id),
  });
});

export const addComment = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const text = sanitizeText(req.body.text, 600);
  if (!text) {
    throw new ApiError(400, 'Comment text cannot be empty.');
  }

  const post = await Post.findById(id);
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  post.comments.push({
    user: req.user._id,
    text,
    createdAt: new Date(),
  });

  await post.save();
  await post.populate(POST_POPULATE_FIELDS);

  res.status(201).json({
    success: true,
    message: 'Comment added successfully.',
    post: serializePost(post, req.user._id),
  });
});

export const getComments = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const post = await Post.findById(id)
    .select('comments')
    .populate({ path: 'comments.user', select: 'fullName username profilePicture' });

  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  const comments = (post.comments || []).map((comment) => ({
    _id: comment._id,
    user: comment.user?._id
      ? {
          _id: comment.user._id,
          fullName: comment.user.fullName,
          username: comment.user.username,
          profilePicture: comment.user.profilePicture || '',
        }
      : {
          _id: comment.user,
          fullName: 'User',
          username: 'user',
          profilePicture: '',
        },
    text: comment.text,
    createdAt: comment.createdAt,
  }));

  res.status(200).json({
    success: true,
    comments,
    commentsCount: comments.length,
  });
});
