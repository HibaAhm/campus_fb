import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Post } from '../models/Post';
import { ConflictError, NotFoundError, UnauthorizedError } from '../utils/error.util';
import { AuthRequest } from '../middleware/auth.middleware';

// Get current user profile
export const getCurrentUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const user = await User.findById(req.user?.userId)
      .select('-password')
      .populate('followers', 'name avatar')
      .populate('following', 'name avatar');
    
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    res.json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Get user by ID
export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const user = await User.findById(id)
      .select('-password')
      .populate('followers', 'name avatar')
      .populate('following', 'name avatar');
    
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    res.json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Update user profile
export const updateUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, bio, avatar } = req.body;
    const userId = req.user?.userId;
    
    const user = await User.findById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    // Update fields
    if (name !== undefined) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (avatar !== undefined) user.avatar = avatar;
    
    await user.save();
    
    const userObj = user.toObject();
    const { password, ...userWithoutPassword } = userObj;
    
    res.json({
      success: true,
      user: userWithoutPassword,
    });
  } catch (error) {
    next(error);
  }
};

// Delete user account
export const deleteUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.userId;
    
    // Delete all user's posts
    await Post.deleteMany({ author: userId });
    
    // Remove user from followers/following lists
    await User.updateMany(
      { $or: [{ followers: userId }, { following: userId }] },
      { $pull: { followers: userId, following: userId } }
    );
    
    // Delete user
    await User.findByIdAndDelete(userId);
    
    res.json({
      success: true,
      message: 'User account deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Follow/Unfollow user
export const followUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = req.user?.userId;
    
    if (id === userId) {
      throw new ConflictError('Cannot follow yourself');
    }
    
    const userToFollow = await User.findById(id);
    const currentUser = await User.findById(userId);
    
    if (!userToFollow || !currentUser) {
      throw new NotFoundError('User not found');
    }
    
    const isFollowing = currentUser.following.includes(id as any);
    
    if (isFollowing) {
      // Unfollow
      await User.findByIdAndUpdate(userId, { $pull: { following: id } });
      await User.findByIdAndUpdate(id, { $pull: { followers: userId } });
      
      res.json({
        success: true,
        message: 'User unfollowed successfully',
        following: false,
      });
    } else {
      // Follow
      await User.findByIdAndUpdate(userId, { $addToSet: { following: id } });
      await User.findByIdAndUpdate(id, { $addToSet: { followers: userId } });
      
      res.json({
        success: true,
        message: 'User followed successfully',
        following: true,
      });
    }
  } catch (error) {
    next(error);
  }
};

// Get user's posts
export const getUserPosts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const page = parseInt((req.query.page as string) || '1');
    const limit = parseInt((req.query.limit as string) || '10');
    const skip = (page - 1) * limit;
    
    const posts = await Post.find({ author: id })
      .populate('author', 'name avatar studentId')
      .populate('likes', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);
    
    const total = await Post.countDocuments({ author: id });
    
    res.json({
      success: true,
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

