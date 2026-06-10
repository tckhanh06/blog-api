import z from "zod";

export const createCommentSchema = z.object({
    content: z.string().min(1, 'Content is required')
})

export const getCommentsByPostIdSchema = z.object({
  postId: z.string()
    // 1. Kiểm tra xem chuỗi nhập vào có phải chỉ gồm các chữ số không
    .regex(/^\d+$/, 'postId must be a valid number') 
    // 2. Chuyển đổi chuỗi đã hợp lệ thành kiểu số
    .transform((val) => parseInt(val, 10)) 
    // 3. Bây giờ nó đã là số, bạn có thể kiểm tra số dương thoải mái
    .pipe(
      z.number().positive('postId must be a positive integer')
    )
});

export const deleteCommentSchema = z.object({
    commentId: z.string()
    .regex(/^\d+$/, 'commentId must be a valid number') 
    .transform((val) => parseInt(val, 10)) 
    .pipe(
      z.number().positive('commentId must be a positive integer')
    )
})