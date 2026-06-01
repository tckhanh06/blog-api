import jwt from "jsonwebtoken";

export const generateAccessToken = (payload) => {
    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET_KEY,
        { expiresIn: '15m' }
    );
    return token;
}

export const generateRefreshToken = (payload) => {
    const refreshToken = jwt.sign(
        payload,
        process.env.JWT_REFRESH_SECRET_KEY,
        { expiresIn: '7d' }
    );
    return refreshToken;
}

export const verifyToken = (token, secretKey) => {
    try {
        const decoded = jwt.verify(token, secretKey);
        return decoded;
    } catch (error) {
        throw new Error('Invalid token or token expired');
    }
}