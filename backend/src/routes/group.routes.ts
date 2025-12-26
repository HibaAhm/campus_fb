import { Router } from 'express';
import { body } from 'express-validator';
import {
  createGroup,
  getGroups,
  getGroupById,
  updateGroup,
  deleteGroup,
  joinGroup,
  leaveGroup,
  getGroupPosts,
} from '../controllers/group.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validation.middleware';

const router = Router();

// Validation rules
const createGroupValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Group name is required')
    .isLength({ max: 100 })
    .withMessage('Group name cannot exceed 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('isPrivate').optional().isBoolean(),
];

const updateGroupValidation = [
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Group name cannot be empty')
    .isLength({ max: 100 })
    .withMessage('Group name cannot exceed 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('isPrivate').optional().isBoolean(),
];

// Routes
router.post('/', authenticate, validate(createGroupValidation), createGroup as any);
router.get('/', getGroups as any);
router.get('/:id', getGroupById as any);
router.put('/:id', authenticate, validate(updateGroupValidation), updateGroup as any);
router.delete('/:id', authenticate, deleteGroup as any);
router.post('/:id/join', authenticate, joinGroup as any);
router.delete('/:id/leave', authenticate, leaveGroup as any);
router.get('/:id/posts', getGroupPosts as any);

export default router;

