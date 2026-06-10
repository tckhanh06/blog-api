import { createPost, deletePost, getPostById, getPosts, updatePost } from "../services/post.service.js"
import redis from "../config/redis.js";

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
    // const cacheKey = `posts:page:${page}:limit:${limit}`;
    try {
        // Kiểm tra cache trước khi truy vấn cơ sở dữ liệu
        // const cachedPosts = await redis.get(cacheKey);
        // if (cachedPosts) {
        //     return res.status(200).json({
        //         success: true,
        //         message: 'Posts retrieved successfully (from cache)',
        //         data: JSON.parse(cachedPosts)
        //     });
        // }
        const posts = await getPosts(limit, page);

        // Lưu kết quả vào cache
        // await redis.set(cacheKey, JSON.stringify(posts), 'EX', 3600); // Cache trong 1 giờ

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
    // const cacheKey = `post:${postId}`;
    // try {
    //     // Kiểm tra cache trước khi truy vấn cơ sở dữ liệu
    //     const cachedPost = await redis.get(cacheKey);
    //     if (cachedPost) {
    //         return res.status(200).json({
    //             success: true,
    //             message: 'Post retrieved successfully (from cache)',
    //             post: JSON.parse(cachedPost)
    //         });
    //     }
    // }
    // catch (error) {
    //     next(error)
    // }


    try {
        const post = await getPostById(postId);
        if (!post) {
            return res.status(404).json({
                success: false,
                message: 'Post not found'
            })
        }
        // Lưu kết quả vào cache
        // await redis.set(cacheKey, JSON.stringify(post), 'EX', 3600); // Cache trong 1 giờ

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