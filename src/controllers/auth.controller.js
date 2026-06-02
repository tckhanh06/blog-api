import { createUser, loginUser } from "../services/auth.service.js";
import {generateAccessToken, generateRefreshToken, verifyToken} from "../utils/jwt.js"
import cookies from 'cookie-parser'

export const createUserController = async (req, res) => {
    const data = {
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
    };
    try {
        const user = await createUser(data);
        res.status(201).json({
            success: true,
            message: "Create user successful",
            user
        })
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: 'Server error'
        })
    }

}

export const loginUserController = async (req, res) => {
    const {email, password} = req.body;

    try {
        const user = await loginUser(email, password);
        const accessToken = generateAccessToken({id: user.id, role: user.role});
        const refreshToken = generateRefreshToken({id: user.id, role: user.role});

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true, // Không cho phép JavaScript truy cập cookie
            signed: true, // Ký cookie để đảm bảo tính toàn vẹn
            secure: process.env.NODE_ENV === 'production', // Chỉ gửi cookie qua HTTPS trong môi trường production
            sameSite: 'strict', // Chỉ gửi cookie trong cùng một trang web
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        })

        res.status(200).json({
            success: true,
            message: "Login successful",
            // accessToken,
            // refreshToken
            user: {...user, accessToken, refreshToken}
        })
    } catch (error) {
        console.log(error);
        return res.status(401).json({
            success: false,
            message: error.message
        })
    }
}

export const refreshTokenController = (req, res) => {
    const refreshToken = req.signedCookies.refreshToken; // Lấy refresh token từ cookie đã ký

    if(!refreshToken) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized'
        })
    }

    const decoded = verifyToken(refreshToken, process.env.JWT_REFRESH_SECRET_KEY);

    const accessToken = generateAccessToken({id: decoded.id, role: decoded.role});

    res.status(200).json({
        success: true,
        accessToken
    })
}

export const logoutController = (req, res) => {
    res.clearCookie('refreshToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
    });
    res.status(200).json({
        success: true,
        message: 'Logout successful'
    })
}