import { createUser, loginUser } from "../services/auth.service.js";
import {generateAccessToken, generateRefreshToken} from "../utils/jwt.js"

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