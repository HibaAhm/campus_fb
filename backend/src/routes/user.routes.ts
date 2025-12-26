import { Router } from 'express';
import { body } from 'express-validator';
import {
  getCurrentUser,
  getUserById,
  updateUser,
  deleteUser,
  followUser,
  getUserPosts,
} from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';

const router = Router();

// Validation rules
const updateUserValidation = [
  body('name').optional().trim().isLength({ min: 2, max: 50 }),
  body('bio').optional().trim().isLength({ max: 500 }),
  body('avatar').optional().trim().isURL(),
];

// Routes
router.get('/me', authenticate, getCurrentUser as any);
router.get('/:id', getUserById as any);
router.get('/:id/posts', getUserPosts as any);
router.put('/me', authenticate, validate(updateUserValidation), updateUser as any);
router.delete('/me', authenticate, deleteUser as any);
router.post('/:id/follow', authenticate, followUser as any);

export default router;

