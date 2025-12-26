import { Request, Response, NextFunction } from 'express';
import { Post } from '../models/Post';
import { Comment } from '../models/Comment';
import { NotFoundError, UnauthorizedError } from '../utils/error.util';
import { AuthRequest } from '../middleware/auth.middleware';

// Create post
export const createPost = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { content, groupId } = req.body;
    const userId = req.user?.userId;
    
    const media: Array<{ url: string; type: 'image' | 'video' }> = [];
    if (req.files && Array.isArray(req.files)) {
      for (const file of req.files as Express.Multer.File[]) {
        const fileType: 'image' | 'video' = file.mimetype.startsWith('image/') ? 'image' : 'video';
        const fileUrl = `/uploads/${fileType === 'image' ? 'images' : 'videos'}/${file.filename}`;
        media.push({ url: fileUrl, type: fileType });
      }
    }
    
    const post = await Post.create({
      content,
      author: userId,
      media,
      groupId: groupId || null,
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

// Get single post
export const getPostById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    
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
    
    res.json({
      success: true,
      post,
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

