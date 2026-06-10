import prisma from "../config/prisma.js";

export const createComment = async (data, postId) => {
    const post = await prisma.post.findUnique({
        where: { id: Number(postId) }
    })
    if (!post) {
        throw new Error('Post not found')
    }
    return await prisma.comment.create({
        data: {
            content: data.content,
            postId: Number(postId),
            userId: data.userId    
        }
    })
}

export const getCommentsByPostId = async (postId) => {
    const post = await prisma.post.findUnique({
        where: { id: Number(postId) }
    })
    if (!post) {
        // throw new Error('Post not found')
        return ['Post not found']
    }
    return await prisma.comment.findMany({
        where: { postId: Number(postId) },
        include: {
            post: {
                select: {
                    id: true,
                    title: true
                }
            },
            user: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    })
}

export const deleteComment = async (commentId, userId) => {
    const comment = await prisma.comment.findUnique({
        where: { id: Number(commentId) }
    })
    if (!comment) {
        throw new Error('Comment not found')
    }
    if (comment.userId !== userId) {
        throw new Error('Unauthorized')
    }
    return await prisma.comment.delete({
        where: { id: Number(commentId) }
    })
}