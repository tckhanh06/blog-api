import { verifyToken } from "../utils/jwt.js";


export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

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
}