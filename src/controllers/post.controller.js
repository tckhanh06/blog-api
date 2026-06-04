import { createPost, deletePost, getPostById, getPosts, updatePost } from "../services/post.service.js"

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
    const limit = parseInt(req.query.limit) || 10; // Số lượng bài viết mỗi trang, mặc định là 10
    const page = parseInt(req.query.page) || 1; // Trang hiện tại, mặc định là 1
    try {
        const posts = await getPosts(limit, page);
        res.status(200).json({
            success: true,
            message: 'Posts retrieved successfully',
            data: posts
        })
    } catch (error) {
        next(error)
    }
}

export const getPostByIdController = async (req, res, next) => {
    const postId = parseInt(req.params.id);
    try {
        const post = await getPostById(postId);
        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Post retrieved successfully',
            post
        })
    } catch (error) {
        next(error)
    }
}

export const updatePostController = async (req, res, next) => {
    const data = {
        title: req.body.title,
        content: req.body.content,
        published: req.body.published
    };
    const postId = req.params.id;
    const userId = req.user.id;
    try {
        await updatePost(postId, data, userId);
        res.status(200).json({
            success: true,
            message: 'Post updated successfully'
        })
    } catch (error) {
        next(error)
    }
}

export const deletePostController = async (req, res, next) => {
    const postId = req.params.id;
    const userId = req.user.id;
    try {
        await deletePost(postId, userId);
        res.status(200).json({  
            success: true,
            message: 'Post deleted successfully'
        })
    } catch (error) {
        next(error)
    }

}