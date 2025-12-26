import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { generateToken } from '../utils/jwt.util';
import { ConflictError, UnauthorizedError, NotFoundError } from '../utils/error.util';
import { AuthRequest } from '../types';

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, studentId } = req.body;

    // Normalize email to lowercase (matching User model behavior)
    const normalizedEmail = email?.toLowerCase().trim();
    const normalizedStudentId = studentId?.trim();

    // Check if user already exists
    const existingUserByEmail = await User.findOne({ email: normalizedEmail });
    const existingUserByStudentId = await User.findOne({ studentId: normalizedStudentId });

    if (existingUserByEmail && existingUserByStudentId) {
      throw new ConflictError('Both email and student ID are already registered');
    } else if (existingUserByEmail) {
      throw new ConflictError('Email is already registered. Please use a different email or try logging in.');
    } else if (existingUserByStudentId) {
      throw new ConflictError('Student ID is already registered. Please use a different student ID or try logging in.');
    }

    // Create user
    const user = await User.create({
      name: name?.trim(),
      email: normalizedEmail,
      password,
      studentId: normalizedStudentId,
    });

    // Generate token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
    });

    // Return user without password
    const userObj = user.toObject();
    const { password: _, ...userWithoutPassword } = userObj;

    res.status(201).json({
      success: true,
      user: userWithoutPassword,
      token,
    });
  } catch (error: any) {
    // Handle MongoDB duplicate key error (E11000)
    if (error.name === 'MongoServerError' && error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0];
      if (duplicateField === 'email') {
        return next(new ConflictError('Email is already registered. Please use a different email or try logging in.'));
      } else if (duplicateField === 'studentId') {
        return next(new ConflictError('Student ID is already registered. Please use a different student ID or try logging in.'));
      }
      return next(new ConflictError(`${duplicateField} is already registered`));
    }
    // Handle validation errors
    if (error.name === 'ValidationError') {
      return next(error);
    }
    // Handle our custom errors
    if (error instanceof ConflictError) {
      return next(error);
    }
    // Log unexpected errors
    console.error('Registration error:', error);
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    // Normalize email to lowercase (matching User model behavior)
    const normalizedEmail = email?.toLowerCase().trim();

    // Find user and include password for comparison
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    // Generate token
    const token = generateToken({
      userId: user._id.toString(),
      email: user.email,
    });

    // Return user without password
    const userObj = user.toObject();
    const { password: _, ...userWithoutPassword } = userObj;

    res.json({
      success: true,
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    // Handle our custom errors
    if (error instanceof UnauthorizedError) {
      return next(error);
    }
    // Log unexpected errors
    console.error('Login error:', error);
    next(error);
  }
};

export const logout = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    // In a stateless JWT system, logout is handled client-side
    // But we can add token blacklisting here if needed
    res.json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getCurrentUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authReq = req as AuthRequest;
    if (!authReq.user?.userId) {
      throw new NotFoundError('User');
    }

    const user = await User.findById(authReq.user.userId).select('-password');
    if (!user) {
      throw new NotFoundError('User');
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

