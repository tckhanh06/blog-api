import express from 'express';
import { createCommentController, deleteCommentController, getCommentsByPostIdController } from '../controllers/comment.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { createCommentSchema, deleteCommentSchema, getCommentsByPostIdSchema } from '../validations/comment.validation.js';

const router = express.Router()

router.post('/posts/:postId/comments', validate({params: createCommentSchema}), createCommentController)
router.get('/posts/:postId/comments', validate({params: getCommentsByPostIdSchema}), getCommentsByPostIdController)
router.delete('/comments/:commentId', validate({params: deleteCommentSchema}), deleteCommentController)

export default router