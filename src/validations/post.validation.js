import z from 'zod';

export const createPostSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    content: z.string().min(1, 'Content is required'),
    published: z.boolean().optional()
})

export const updatePostSchema = z.object({
    title: z.string().min(1, 'Title is required').optional(),
    content: z.string().min(1, 'Content is required').optional(),
    published: z.boolean().optional()
})

export const getPostByIdSchema = z.object({
    id: z.coerce.number().int().positive('ID must be a positive integer') // Sử dụng z.coerce.number() để tự động chuyển đổi chuỗi sang số nếu có thể
})

//delete post by query id
export const deletePostSchema = z.object({
    id: z.coerce.number().int().positive('ID must be a positive integer') // Sử dụng z.coerce.number() để tự động chuyển đổi chuỗi sang số nếu có thể
})