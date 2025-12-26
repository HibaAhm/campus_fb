import { Request, Response, NextFunction } from 'express';
import { Post } from '../models/Post';
import { Comment } from '../models/Comment';
import { NotFoundError, UnauthorizedError, ValidationError } from '../utils/error.util';
import { AuthRequest } from '../types/index';

// Create post
export const createPost = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { content, groupId, location, scheduledDate } = req.body;
    const userId = req.user?.userId;
    
    if (!userId) {
      throw new UnauthorizedError('User not authenticated');
    }
    
    const media: Array<{ url: string; type: 'image' | 'video' }> = [];
    if (req.files && Array.isArray(req.files)) {
      for (const file of req.files as Express.Multer.File[]) {
        const fileType: 'image' | 'video' = file.mimetype.startsWith('image/') ? 'image' : 'video';
        const fileUrl = `/uploads/${fileType === 'image' ? 'images' : 'videos'}/${file.filename}`;
        media.push({ url: fileUrl, type: fileType });
      }
    }
    
    // Parse location if it's a string (JSON)
    let locationObj = null;
    if (location) {
      try {
        locationObj = typeof location === 'string' ? JSON.parse(location) : location;
      } catch {
        locationObj = location;
      }
    }
    
    // Parse scheduledDate if provided
    const scheduled = scheduledDate ? new Date(scheduledDate) : null;
    
    // Validate that at least content, media, location, or scheduledDate is provided
    if (!content?.trim() && media.length === 0 && !locationObj && !scheduled) {
      throw new ValidationError('Post must have content, media, location, or scheduled date');
    }
    
    const post = await Post.create({
      content: content?.trim() || '',
      author: userId as any,
      media,
      groupId: groupId || null,
      location: locationObj || undefined,
      scheduledDate: scheduled || undefined,
    });
    
    await post.populate('author', 'name avatar studentId');
    
    res.status(201).json({
      success: true,
      post,
    });
  } catch (error) {
    next(error);
  }
};

// Get all posts (feed)
export const getPosts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt((req.query.page as string) || '1');
    const limit = parseInt((req.query.limit as string) || '10');
    const skip = (page - 1) * limit;
    const groupId = req.query.groupId as string | undefined;
    const userId = (req as any).user?.userId; // Get current user ID if authenticated
    
    const query: any = {};
    if (groupId) {
      query.groupId = groupId;
    }
    
    const posts = await Post.find(query)
      .populate('author', 'name avatar studentId')
      .populate('likes', 'name avatar')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name avatar studentId',
        },
        options: { sort: { createdAt: -1 }, limit: 5 }, // Get latest 5 comments
      })
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);
    
    const total = await Post.countDocuments(query);
    
    // Add isLiked and likesCount to each post
    const postsWithLikeStatus = posts.map((post) => {
      const postObj = post.toObject();
      const isLiked = userId ? post.likes.some((likeId: any) => likeId.toString() === userId) : false;
      return {
        ...postObj,
        isLiked,
        likesCount: post.likes.length,
      };
    });
    
    res.json({
      success: true,
      posts: postsWithLikeStatus,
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

// Get single post
export const getPostById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = (req as any).user?.userId; // Get current user ID if authenticated
    
    const post = await Post.findById(id)
      .populate('author', 'name avatar studentId')
      .populate('likes', 'name avatar')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name avatar studentId',
        },
        options: { sort: { createdAt: -1 } },
      });
    
    if (!post) {
      throw new NotFoundError('Post not found');
    }
    
    // Add isLiked and likesCount to post
    const postObj = post.toObject();
    const isLiked = userId ? post.likes.some((likeId: any) => likeId.toString() === userId) : false;
    
    res.json({
      success: true,
      post: {
        ...postObj,
        isLiked,
        likesCount: post.likes.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update post
export const updatePost = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { content } = req.body;
    const userId = req.user?.userId;
    
    const post = await Post.findById(id);
    if (!post) {
      throw new NotFoundError('Post not found');
    }
    
    if (post.author.toString() !== userId) {
      throw new UnauthorizedError('Not authorized to update this post');
    }
    
    post.content = content;
    await post.save();
    
    await post.populate('author', 'name avatar studentId');
    await post.populate('likes', 'name avatar');
    
    res.json({
      success: true,
      post,
    });
  } catch (error) {
    next(error);
  }
};

// Delete post
export const deletePost = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = req.user?.userId;
    
    const post = await Post.findById(id);
    if (!post) {
      throw new NotFoundError('Post not found');
    }
    
    if (post.author.toString() !== userId) {
      throw new UnauthorizedError('Not authorized to delete this post');
    }
    
    // Delete all comments associated with this post
    await Comment.deleteMany({ post: id });
    
    // Delete the post
    await Post.findByIdAndDelete(id);
    
    res.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Like/Unlike post
export const toggleLike = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = req.user?.userId;
    
    const post = await Post.findById(id);
    if (!post) {
      throw new NotFoundError('Post not found');
    }
    
    const isLiked = post.likes.includes(userId as any);
    
    if (isLiked) {
      // Unlike
      post.likes = post.likes.filter(
        (likeId) => likeId.toString() !== userId
      ) as any;
      await post.save();
      
      res.json({
        success: true,
        message: 'Post unliked',
        liked: false,
        likesCount: post.likes.length,
      });
    } else {
      // Like
      post.likes.push(userId as any);
      await post.save();
      
      res.json({
        success: true,
        message: 'Post liked',
        liked: true,
        likesCount: post.likes.length,
      });
    }
  } catch (error) {
    next(error);
  }
};

