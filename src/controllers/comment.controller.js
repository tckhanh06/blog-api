import { createComment, deleteComment, getCommentsByPostId } from '../services/comment.service.js';

export const createCommentController = async (req, res, next) => {
    const data = {
        content: req.body.content,
        userId: req.user.id
    }
    const postId = req.params.postId
    try {
        const comment = await createComment(data, postId)
        res.status(201).json(comment)
    } catch (error) {
        next(error)
    }
}

export const getCommentsByPostIdController = async (req, res, next) => {
    const postId = req.params.postId
    try {
        const comments = await getCommentsByPostId(postId)
        res.status(200).json({ 
            success: true,
            comments })
    } catch (error) {
        next(error)
    }
}

export const deleteCommentController = async (req, res, next) => {
    const commentId = req.params.commentId
    const userId = req.user.id
    try {
        await deleteComment(commentId, userId)
        res.status(200).json({ message: 'Comment deleted successfully' })
    } catch (error) {
        next(error)
    }
}
