import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cookieParser from 'cookie-parser';

const app = express();
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET_KEY));

import authRoute from './routes/auth.route.js'
import postRoute from './routes/post.route.js'
import commentRoute from './routes/comment.route.js'
import { authMiddleware } from "./middlewares/auth.middleware.js";

app.use('/api', authRoute)
app.use('/api', authMiddleware, postRoute)
app.use('/api', authMiddleware, commentRoute)

app.listen(3000, () => {
    console.log("Server is running at port 3000");
})