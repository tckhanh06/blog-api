import express from 'express';
import { createPostController, getPostByIdController, getPostsController, updatePostController, deletePostController } from '../controllers/post.controller.js';

const router = express.Router()

router.post('/', createPostController)
router.get('/', getPostsController)
router.get('/:id', getPostByIdController)
router.put('/:id', updatePostController)
router.delete('/:id', deletePostController)

export default router