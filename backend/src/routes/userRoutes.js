import { Router } from 'express';
import {
  getUserProfile,
  getUsers,
  updateMyProfile,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadPostImage } from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/', getUsers);
router.patch('/me', protect, uploadPostImage, updateMyProfile);
router.get('/:idOrUsername', getUserProfile);

export default router;
