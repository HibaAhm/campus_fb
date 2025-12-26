import mongoose, { Document, Schema } from 'mongoose';

export interface IMedia {
  url: string;
  type: 'image' | 'video';
}

export interface ILocation {
  address?: string;
  latitude?: number;
  longitude?: number;
}

export interface IPost extends Document {
  content: string;
  author: mongoose.Types.ObjectId;
  media: IMedia[];
  likes: mongoose.Types.ObjectId[];
  comments: mongoose.Types.ObjectId[];
  groupId?: mongoose.Types.ObjectId;
  location?: ILocation;
  scheduledDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const postSchema = new Schema<IPost>(
  {
    content: {
      type: String,
      required: false,
      default: '',
      trim: true,
      maxlength: [5000, 'Post content cannot exceed 5000 characters'],
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    media: [
      {
        url: {
          type: String,
          required: true,
        },
        type: {
          type: String,
          enum: ['image', 'video'],
          required: true,
        },
      },
    ],
    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    comments: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Comment',
      },
    ],
    groupId: {
      type: Schema.Types.ObjectId,
      ref: 'Group',
      default: null,
    },
    location: {
      address: {
        type: String,
        default: null,
      },
      latitude: {
        type: Number,
        default: null,
      },
      longitude: {
        type: Number,
        default: null,
      },
    },
    scheduledDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
postSchema.index({ author: 1, createdAt: -1 });
postSchema.index({ groupId: 1, createdAt: -1 });
postSchema.index({ createdAt: -1 });

export const Post = mongoose.model<IPost>('Post', postSchema);

