import { z } from 'zod';

// Auth Schemas
export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must not exceed 20 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, underscores, and hyphens'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain uppercase, lowercase, and numbers'
    ),
});

export const loginSchema = z.object({
  emailOrUsername: z.string().min(1, 'Email or username is required'),
  password: z.string().min(1, 'Password is required'),
});

// Video Schemas
export const videoUploadSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(255, 'Title must not exceed 255 characters'),
  description: z
    .string()
    .max(5000, 'Description must not exceed 5000 characters')
    .optional(),
  categoryId: z
    .string()
    .min(1, 'Category is required'),
  isPrivate: z.boolean().default(false),
});

export const videoUpdateSchema = videoUploadSchema.partial();

// Comment Schemas
export const commentSchema = z.object({
  content: z
    .string()
    .min(1, 'Comment cannot be empty')
    .max(500, 'Comment must not exceed 500 characters'),
  videoId: z.string().min(1, 'Video ID is required'),
  parentCommentId: z.string().optional(),
});

// Playlist Schemas
export const playlistSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(255, 'Title must not exceed 255 characters'),
  description: z
    .string()
    .max(500, 'Description must not exceed 500 characters')
    .optional(),
  isPrivate: z.boolean().default(false),
});

export const playlistUpdateSchema = playlistSchema.partial();

// User Profile Schemas
export const userProfileUpdateSchema = z.object({
  bio: z.string().max(500, 'Bio must not exceed 500 characters').optional(),
});

// Type exports
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type VideoUploadInput = z.infer<typeof videoUploadSchema>;
export type VideoUpdateInput = z.infer<typeof videoUpdateSchema>;
export type CommentInput = z.infer<typeof commentSchema>;
export type PlaylistInput = z.infer<typeof playlistSchema>;
export type PlaylistUpdateInput = z.infer<typeof playlistUpdateSchema>;
export type UserProfileUpdateInput = z.infer<typeof userProfileUpdateSchema>;
