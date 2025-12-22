import { Request } from 'express';
import { Document, Types } from 'mongoose';

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  studentId: string;
  avatar?: string;
  bio?: string;
  followers: string[];
  following: string[];
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IPost extends Document {
  _id: Types.ObjectId;
  content: string;
  author: string | IUser;
  media: Array<{
    url: string;
    type: 'image' | 'video';
  }>;
  likes: string[];
  comments: string[];
  groupId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IComment extends Document {
  _id: Types.ObjectId;
  content: string;
  author: string | IUser;
  post: string | IPost;
  createdAt: Date;
  updatedAt: Date;
}

export interface IGroup extends Document {
  _id: Types.ObjectId;
  name: string;
  description?: string;
  isPrivate: boolean;
  creator: string | IUser;
  members: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface INotification extends Document {
  _id: Types.ObjectId;
  user: string | IUser;
  type: 'like' | 'comment' | 'mention' | 'group_join';
  message: string;
  postId?: string;
  groupId?: string;
  read: boolean;
  createdAt: Date;
}

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

