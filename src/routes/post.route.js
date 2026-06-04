import express from 'express';
import { createPostController, getPostByIdController, getPostsController, updatePostController, deletePostController } from '../controllers/post.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { createPostSchema, deletePostSchema, getPostByIdSchema, updatePostSchema } from '../validations/post.validation.js';

const router = express.Router()

router.post('/posts', validate({body: createPostSchema}), createPostController)
router.get('/posts',  getPostsController)
router.get('/posts/:id', validate({params: getPostByIdSchema}), getPostByIdController)
router.put('/posts/:id', validate({params: updatePostSchema}), updatePostController)
router.delete('/posts/:id', validate({params: deletePostSchema}), deletePostController)

export default router