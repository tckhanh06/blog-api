import prisma from "../config/prisma.js";

export const createPost = async (data, userId) => {
    return await prisma.post.create({
        data: {
            title: data.title,
            content: data.content,
            published: data.published?? true, // Nếu không có giá trị published thì mặc định là true
            authorId: userId
        }
    })
}

export const getPosts = async () => {
    return await prisma.post.findMany({
        include: {
            author: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    })
}