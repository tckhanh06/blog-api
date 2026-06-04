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

export const getPosts = async (limit = 10, page = 1) => {
    const take = limit;
    const skip = (page - 1) * limit;
    const posts = await Promise.all([
        prisma.post.findMany({
            take,
            skip,
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    }
                },
                comments: true
            },
            orderBy: {
                createAt: 'desc'
            }
        }),
        prisma.post.count()
    ])
    const totalPosts = posts[1];

    return {
        posts: posts[0],
        currentPage: page,
        totalPosts,
        totalPages: Math.ceil(totalPosts / limit),
        hasNextPage: page * limit < totalPosts,
        hasPreviousPage: page > 1,
        nextPage: page * limit < totalPosts ? page + 1 : null,
        previousPage: page > 1 ? page - 1 : null
    };
}

export const getPostById = async (id) => {
    return await prisma.post.findUnique({
        where: { 
            id: Number(id)
         },
        include: {
            author: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true
                }
            },
            comments: {
                select: {
                    id: true,
                    content: true,
                    createAt: true,
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true
                        }
                    }
                }
            }
        }
    })
}

export const updatePost = async (id, data, userId) => {
    const post = await prisma.post.findUnique({
        where: { id: Number(id) }
    })
    if (!post) {
        throw new Error('Post not found')
    }
    if (post.authorId !== userId) {
        throw new Error('Unauthorized')
    }
    return await prisma.post.update({
        where: { 
            id: Number(id) 
        },
        data: {
            title: data.title ?? post.title, // Nếu không có giá trị title thì giữ nguyên title cũ
            content: data.content ?? post.content, // Nếu không có giá trị content thì giữ nguyên content cũ
            published: typeof data.published === 'boolean' ? data.published : post.published // Nếu không có giá trị published thì giữ nguyên published cũ
        }
    })
}

export const deletePost = async (id, userId) => {
    const post = await prisma.post.findUnique({
        where: { id: Number(id) }
    })
    if (!post) {
        throw new Error('Post not found')
    }
    if (post.authorId !== userId) {
        throw new Error('Unauthorized')
    }
    return await prisma.post.delete({
        where: { id: Number(id) }
    })
}