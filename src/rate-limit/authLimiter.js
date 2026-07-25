import rateLimit from "express-rate-limit";
import { LIMITS } from "../config/rateLimit.js";

export const loginLimiter = rateLimit({
    windowMs: LIMITS.LOGIN.windowMs,
    max: LIMITS.LOGIN.max,
    message: {
        success: false,
        message: "Too many login attempts. Please try again later.",
    },
    standardHeaders: true,
    legacyHeaders: false,
});

export const registerLimiter = rateLimit({
    windowMs: LIMITS.REGISTER.windowMs,
    max: LIMITS.REGISTER.max,
    message: {
        success: false,
        message: "Too many registration attempts. Please try again later.",
    },
    standardHeaders: true,
    legacyHeaders: false,
});

export const forgotPasswordLimiter = rateLimit({
    windowMs: LIMITS.FORGOT_PASSWORD.windowMs,
    max: LIMITS.FORGOT_PASSWORD.max,
    message: {
        success: false,
        message: "Too many password reset requests. Please try again later.",
    },
    standardHeaders: true,
    legacyHeaders: false,
});

export const verifyEmailLimiter = rateLimit({
    windowMs: LIMITS.VERIFY_EMAIL.windowMs,
    max: LIMITS.VERIFY_EMAIL.max,
    message: {
        success: false,
        message: "Too many verification attempts. Please try again later.",
    },
    standardHeaders: true,
    legacyHeaders: false,
});

export const refreshTokenLimiter = rateLimit({
    windowMs: LIMITS.REFRESH_TOKEN.windowMs,
    max: LIMITS.REFRESH_TOKEN.max,
    message: {
        success: false,
        message: "Too many refresh requests. Please try again later.",
    },
    standardHeaders: true,
    legacyHeaders: false,
});