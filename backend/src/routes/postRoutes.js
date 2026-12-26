import { Router } from 'express';
import {
  addComment,
  createPost,
  deletePost,
  getComments,
  getPostById,
  getPosts,
  getPostsByUser,
  likePost,
  unlikePost,
} from '../controllers/postController.js';
import { optionalAuth, protect } from '../middleware/authMiddleware.js';
import { uploadPostImage } from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/', optionalAuth, getPosts);
router.get('/user/:userId', optionalAuth, getPostsByUser);
router.get('/:id', optionalAuth, getPostById);
router.post('/', protect, uploadPostImage, createPost);
router.delete('/:id', protect, deletePost);

// Likes
router.post('/:id/like', protect, likePost);
router.delete('/:id/like', protect, unlikePost);

// Comments
router.get('/:id/comments', getComments);
router.post('/:id/comments', protect, addComment);

export default router;
