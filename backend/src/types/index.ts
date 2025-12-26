import { Request } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';

export type { AuthRequest };

// Extend Express Request to include user
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        email: string;
      };
    }
  }
}

