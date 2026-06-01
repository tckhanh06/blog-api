import express from 'express'
import { createUserController, loginUserController } from "../controllers/auth.controller.js";
import { registerSchema, loginSchema } from "../validations/auth.validation.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = express.Router()

router.post('/register', validate({body: registerSchema}), createUserController)
router.post('/login', validate({body: loginSchema}), loginUserController)

export default router
