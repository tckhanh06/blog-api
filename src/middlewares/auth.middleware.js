import { verifyToken } from "../utils/jwt.js";


export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    try {
    if(!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized'
        })
    }

    const token = authHeader.split(' ')[1];

    if(!token) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized'
        })
    }

    const decoded = verifyToken(token, process.env.JWT_SECRET_KEY);

    req.user = decoded;
    // req.token = token;
    next();
} catch (error) {
    console.error("JWT Error:", error.message, error.name);
        
        // 4. Trả về dạng Response lỗi tùy thuộc vào loại lỗi của JWT
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token has expired. Please log in again.'
            });
        }

        return res.status(401).json({
            success: false,
            message: 'Invalid token.'
        });
}
}