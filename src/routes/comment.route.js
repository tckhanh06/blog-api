import express from 'express';
import { createCommentController, deleteCommentController, getCommentsByPostIdController } from '../controllers/comment.controller.js';

const router = express.Router()

router.post('/posts/:postId/comments', createCommentController)
router.get('/posts/:postId/comments', getCommentsByPostIdController)
router.delete('/comments/:commentId', deleteCommentController)

export default router