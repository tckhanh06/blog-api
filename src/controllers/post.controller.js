import { createPost, getPosts } from "../services/post.service.js"

export const createPostController = async (req, res, next) => {
    const data = {
        title: req.body.title,
        content: req.body.content,
        published: req.body.published
    };

    const userId = req.user.id

    try {
        await createPost(data, userId)
        res.status(201).json({
            success: true,
            message: 'Post created successfully'
        })
    } catch (error) {
        next(error)
    }
}

export const getPostsController = async (req, res, next) => {
    try {
        const posts = await getPosts();
        res.status(200).json({
            success: true,
            message: 'Posts retrieved successfully',
            posts
        })
    } catch (error) {
        next(error)
    }
}