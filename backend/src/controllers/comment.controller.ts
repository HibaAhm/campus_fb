import { Request, Response, NextFunction } from 'express';
import { Comment } from '../models/Comment';
import { Post } from '../models/Post';
import { NotFoundError, UnauthorizedError } from '../utils/error.util';
import { AuthRequest } from '../middleware/auth.middleware';

// Create comment
export const createComment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { postId } = req.params as { postId: string };
    const { content } = req.body;
    const userId = req.user?.userId;
    
    const post = await Post.findById(postId);
    if (!post) {
      throw new NotFoundError('Post not found');
    }
    
    const comment = await Comment.create({
      content,
      author: userId,
      post: postId,
    });
    
    // Add comment to post's comments array
    post.comments.push(comment._id as any);
    await post.save();
    
    await comment.populate('author', 'name avatar studentId');
    
    res.status(201).json({
      success: true,
      comment,
    });
  } catch (error) {
    next(error);
  }
};

// Get comments for a post
export const getComments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { postId } = req.params as { postId: string };
    const page = parseInt((req.query.page as string) || '1');
    const limit = parseInt((req.query.limit as string) || '20');
    const skip = (page - 1) * limit;
    
    const comments = await Comment.find({ post: postId })
      .populate('author', 'name avatar studentId')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);
    
    const total = await Comment.countDocuments({ post: postId });
    
    res.json({
      success: true,
      comments,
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

// Update comment
export const updateComment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { content } = req.body;
    const userId = req.user?.userId;
    
    const comment = await Comment.findById(id);
    if (!comment) {
      throw new NotFoundError('Comment not found');
    }
    
    if (comment.author.toString() !== userId) {
      throw new UnauthorizedError('Not authorized to update this comment');
    }
    
    comment.content = content;
    await comment.save();
    
    await comment.populate('author', 'name avatar studentId');
    
    res.json({
      success: true,
      comment,
    });
  } catch (error) {
    next(error);
  }
};

// Delete comment
export const deleteComment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = req.user?.userId;
    
    const comment = await Comment.findById(id);
    if (!comment) {
      throw new NotFoundError('Comment not found');
    }
    
    if (comment.author.toString() !== userId) {
      throw new UnauthorizedError('Not authorized to delete this comment');
    }
    
    // Remove comment from post's comments array
    await Post.findByIdAndUpdate(comment.post, {
      $pull: { comments: id },
    });
    
    // Delete the comment
    await Comment.findByIdAndDelete(id);
    
    res.json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

