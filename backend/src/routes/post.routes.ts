import { Router } from 'express';
import { body } from 'express-validator';
import {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
} from '../controllers/post.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';
import { uploadMultiple } from '../middleware/upload.middleware';

const router = Router();

// Validation rules
const createPostValidation = [
  body('content')
    .optional()
    .trim()
    .isLength({ max: 5000 })
    .withMessage('Post content cannot exceed 5000 characters'),
  body('groupId').optional().isMongoId(),
  body('location').optional(),
  body('scheduledDate').optional().isISO8601().withMessage('Invalid date format'),
];

const updatePostValidation = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Post content is required')
    .isLength({ max: 5000 })
    .withMessage('Post content cannot exceed 5000 characters'),
];

// Routes
router.post('/', authenticate, uploadMultiple, validate(createPostValidation), createPost as any);
router.get('/', getPosts as any);
router.get('/:id', getPostById as any);
router.put('/:id', authenticate, validate(updatePostValidation), updatePost as any);
router.delete('/:id', authenticate, deletePost as any);
router.post('/:id/like', authenticate, toggleLike as any);

export default router;

