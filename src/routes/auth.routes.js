import express from "express";

import {register, login,refreshToken,logout, getCurrentUser,verifyEmail,forgotPassword,resetPassword,adminDashboard} from "../controllers/auth.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";
import validate from "../middlewares/validate.middleware.js";
import { registerSchema,forgotPasswordSchema,resetPasswordSchema, loginSchema } from "../validators/auth.validator.js";
import {
    loginLimiter,
    registerLimiter,
    forgotPasswordLimiter,
    verifyEmailLimiter,
    refreshTokenLimiter,
} from "../rate-limit/authLimiter.js";

const router = express.Router();


// router.get("/health", healthCheck);

router.post(
	"/register",
    registerLimiter,
	validate(registerSchema),
	register
);

router.post(
    "/login",
    loginLimiter,
    validate(loginSchema),
    login
);

router.post(
    "/refresh-token",
    refreshTokenLimiter,
    refreshToken
);

router.post(
    "/logout",
    logout
);

router.get(
    "/verify-email",
    verifyEmailLimiter,
    verifyEmail
);

router.post(
    "/forgot-password",
    forgotPasswordLimiter,
    validate(forgotPasswordSchema),
    forgotPassword
);

router.post(
    "/reset-password",
    validate(resetPasswordSchema),
    resetPassword
);

router.get(
    "/me",
    authenticate,
    getCurrentUser
);

router.get(
    "/admin",
    authenticate,
    authorize("admin"),
    adminDashboard
);

export default router;