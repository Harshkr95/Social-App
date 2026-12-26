export const POST_POPULATE_FIELDS = [
  { path: 'author', select: 'fullName username profilePicture bio' },
  { path: 'likes', select: 'fullName username profilePicture' },
  { path: 'comments.user', select: 'fullName username profilePicture' },
];

/**
 * Serialize a populated Post document into a consistent, frontend-friendly API object.
 */
export const serializePost = (post, currentUserId = null) => {
  const viewerId = currentUserId ? currentUserId.toString() : null;

  const likesList = (post.likes || []).map((like) => {
    const id = like?._id?.toString() || like?.toString();
    return {
      _id: id,
      fullName: like?.fullName || '',
      username: like?.username || '',
      profilePicture: like?.profilePicture || '',
    };
  });

  const commentsList = (post.comments || []).map((comment) => ({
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

  const isLiked = viewerId
    ? likesList.some((like) => like._id === viewerId)
    : false;

  return {
    _id: post._id,
    author: post.author?._id
      ? {
          _id: post.author._id,
          fullName: post.author.fullName,
          username: post.author.username,
          profilePicture: post.author.profilePicture || '',
          bio: post.author.bio || '',
        }
      : {
          _id: post.author,
          fullName: 'Unknown User',
          username: 'unknown',
          profilePicture: '',
        },
    caption: post.caption || '',
    imageUrl: post.imageUrl || '',
    likes: likesList,
    likesCount: likesList.length,
    comments: commentsList,
    commentsCount: commentsList.length,
    isLiked,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
  };
};
