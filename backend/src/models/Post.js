import mongoose from 'mongoose';

// Embedded comment subdocument inside Posts (strictly 2 collections: users & posts)
const commentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    text: {
      type: String,
      required: [true, 'Comment text is required'],
      trim: true,
      maxlength: [600, 'Comment cannot exceed 600 characters'],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

const postSchema = new mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    caption: {
      type: String,
      trim: true,
      default: '',
      maxlength: [2200, 'Caption cannot exceed 2200 characters'],
    },
    imageUrl: {
      type: String,
      default: '',
    },
    imagePublicId: {
      type: String,
      default: '',
    },
    // Embedded array of User references — duplicate likes prevented via $addToSet
    likes: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
      ],
      default: [],
    },
    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: 'posts',
  }
);

// Ensure at least caption or imageUrl is provided
postSchema.pre('validate', function ensureCaptionOrImage(next) {
  const hasCaption = Boolean(this.caption && this.caption.trim().length > 0);
  const hasImage = Boolean(this.imageUrl && this.imageUrl.trim().length > 0);

  if (!hasCaption && !hasImage) {
    this.invalidate('caption', 'Please provide a caption, an image, or both.');
  }

  next();
});

postSchema.index({ createdAt: -1 });
postSchema.index({ author: 1, createdAt: -1 });

const Post = mongoose.model('Post', postSchema);

export default Post;
