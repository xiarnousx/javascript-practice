import express from "express";
import { registerUser, loginUser, logoutUser, me, forgotPassword, resetPassword } from "./controllers/main.controller.js";
import { registerValidator, loginValidator, forgotPasswordValidator, resetPasswordValidator } from "./validators/auth.validator.js";
import { validateHandler } from "../middlewares/validate.handler.js";
import { authHandler } from "../middlewares/auth.handler.js"

export const router = express.Router();


router.route('/register')
    .post(registerValidator, validateHandler, registerUser);

router.route('/login')
    .post(loginValidator, validateHandler, loginUser );

router.route('/forgot-password')
    .post(forgotPasswordValidator, forgotPassword);

router.route('/reset-password/:reset')
    .put(resetPasswordValidator, resetPassword);

router.route('/me')
    .get(authHandler, me)

router.route('/logout')
    .post(authHandler, logoutUser);