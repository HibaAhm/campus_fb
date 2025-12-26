import { Request, Response, NextFunction } from 'express';
import { Group } from '../models/Group';
import { Post } from '../models/Post';
import { NotFoundError, UnauthorizedError, ConflictError } from '../utils/error.util';
import { AuthRequest } from '../types/index';

// Create group
export const createGroup = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, description, isPrivate } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      throw new UnauthorizedError('User not authenticated');
    }

    const group = await Group.create({
      name,
      description,
      isPrivate: isPrivate || false,
      creator: userId as any,
      members: [userId as any], // Creator is automatically a member
    });

    await group.populate('creator', 'name avatar studentId');
    await group.populate('members', 'name avatar studentId');

    res.status(201).json({
      success: true,
      group,
    });
  } catch (error) {
    next(error);
  }
};

// Get all groups
export const getGroups = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt((req.query.page as string) || '1');
    const limit = parseInt((req.query.limit as string) || '20');
    const skip = (page - 1) * limit;
    const userId = (req as any).user?.userId;

    const query: any = {};
    
    // If user is authenticated, show membership status
    const groups = await Group.find(query)
      .populate('creator', 'name avatar studentId')
      .populate('members', 'name avatar studentId')
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);

    const total = await Group.countDocuments(query);

    // Add membership status if user is authenticated
    const groupsWithMembership = groups.map((group) => {
      const groupObj = group.toObject();
      const isMember = userId && group.members.some(
        (memberId) => memberId.toString() === userId
      );
      return {
        ...groupObj,
        isMember: !!isMember,
        membersCount: group.members.length,
      };
    });

    res.json({
      success: true,
      groups: groupsWithMembership,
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

// Get group by ID
export const getGroupById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = (req as any).user?.userId;

    const group = await Group.findById(id)
      .populate('creator', 'name avatar studentId')
      .populate('members', 'name avatar studentId');

    if (!group) {
      throw new NotFoundError('Group not found');
    }

    const groupObj = group.toObject();
    const isMember = userId && group.members.some(
      (memberId) => memberId.toString() === userId
    );

    res.json({
      success: true,
      group: {
        ...groupObj,
        isMember: !!isMember,
        membersCount: group.members.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update group
export const updateGroup = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const { name, description, isPrivate } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      throw new UnauthorizedError('User not authenticated');
    }

    const group = await Group.findById(id);
    if (!group) {
      throw new NotFoundError('Group not found');
    }

    if (group.creator.toString() !== userId) {
      throw new UnauthorizedError('Not authorized to update this group');
    }

    if (name !== undefined) group.name = name;
    if (description !== undefined) group.description = description;
    if (isPrivate !== undefined) group.isPrivate = isPrivate;

    await group.save();
    await group.populate('creator', 'name avatar studentId');
    await group.populate('members', 'name avatar studentId');

    res.json({
      success: true,
      group: {
        ...group.toObject(),
        membersCount: group.members.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Delete group
export const deleteGroup = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = req.user?.userId;

    if (!userId) {
      throw new UnauthorizedError('User not authenticated');
    }

    const group = await Group.findById(id);
    if (!group) {
      throw new NotFoundError('Group not found');
    }

    if (group.creator.toString() !== userId) {
      throw new UnauthorizedError('Not authorized to delete this group');
    }

    // Delete all posts in this group
    await Post.deleteMany({ groupId: id });

    // Delete the group
    await Group.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Group deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Join group
export const joinGroup = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = req.user?.userId;

    if (!userId) {
      throw new UnauthorizedError('User not authenticated');
    }

    const group = await Group.findById(id);
    if (!group) {
      throw new NotFoundError('Group not found');
    }

    if (group.members.includes(userId as any)) {
      throw new ConflictError('Already a member of this group');
    }

    group.members.push(userId as any);
    await group.save();

    await group.populate('creator', 'name avatar studentId');
    await group.populate('members', 'name avatar studentId');

    res.json({
      success: true,
      message: 'Joined group successfully',
      group: {
        ...group.toObject(),
        isMember: true,
        membersCount: group.members.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Leave group
export const leaveGroup = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const userId = req.user?.userId;

    if (!userId) {
      throw new UnauthorizedError('User not authenticated');
    }

    const group = await Group.findById(id);
    if (!group) {
      throw new NotFoundError('Group not found');
    }

    if (group.creator.toString() === userId) {
      throw new ConflictError('Group creator cannot leave the group');
    }

    if (!group.members.includes(userId as any)) {
      throw new ConflictError('Not a member of this group');
    }

    group.members = group.members.filter(
      (memberId) => memberId.toString() !== userId
    ) as any;
    await group.save();

    await group.populate('creator', 'name avatar studentId');
    await group.populate('members', 'name avatar studentId');

    res.json({
      success: true,
      message: 'Left group successfully',
      group: {
        ...group.toObject(),
        isMember: false,
        membersCount: group.members.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get group posts
export const getGroupPosts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params as { id: string };
    const page = parseInt((req.query.page as string) || '1');
    const limit = parseInt((req.query.limit as string) || '10');
    const skip = (page - 1) * limit;

    const group = await Group.findById(id);
    if (!group) {
      throw new NotFoundError('Group not found');
    }

    const posts = await Post.find({ groupId: id })
      .populate('author', 'name avatar studentId')
      .populate('likes', 'name avatar')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name avatar studentId',
        },
        options: { sort: { createdAt: -1 }, limit: 5 },
      })
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip);

    const total = await Post.countDocuments({ groupId: id });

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

