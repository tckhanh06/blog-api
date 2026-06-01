import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const createUser = async (data) => {

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
        data:{
            name: data.name,
            email: data.email,
            password: hashedPassword
            },select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createAt: true
            }
        }
    )

    return user
}

export const loginUser = async (email, password) => {
    const user = await prisma.user.findUnique({
        where: { email },
    });

    if(!user) {
        throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        throw new Error('Invalid email or password');
    }

    return {...user, password: undefined}
}