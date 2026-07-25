import { registerUser, loginUser } from "../services/auth.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import { refreshAccessToken } from "../services/auth.service.js";
import { logoutUser } from "../services/auth.service.js";
import { verifyUserEmail } from "../services/auth.service.js";
import { forgotUserPassword } from "../services/auth.service.js";
import { resetUserPassword } from "../services/auth.service.js";
import cookieOptions from "../config/cookieOptions.js";

//register controller
export const register = asyncHandler(async (req, res) => {

    const user = await registerUser(req.body);

    res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: user,
    });

});

//login controller
export const login = asyncHandler(async (req, res) => {

    const { user, accessToken, refreshToken } =
        await loginUser(req.body);

    res.cookie(
        "refreshToken",
        refreshToken,
        cookieOptions
    );

    res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
            user,
            accessToken,
        },
    });

});

//refresh token controller
export const refreshToken = asyncHandler(async (req, res) => {

    const { accessToken, refreshToken } =
        await refreshAccessToken(req.cookies.refreshToken);

    res.cookie(
        "refreshToken",
        refreshToken,
        cookieOptions
    );

    res.status(200).json({
        success: true,
        message: "Access token refreshed",
        data: {
            accessToken,
        },
    });

});

//logout controller
export const logout = asyncHandler(async (req, res) => {

    await logoutUser(req.cookies.refreshToken);

    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });

});

//verify email controller
export const verifyEmail = asyncHandler(async (req, res) => {

    await verifyUserEmail(req.query.token);

    res.status(200).json({
        success: true,
        message: "Email verified successfully",
    });

});

//forgot password controller
export const forgotPassword = asyncHandler(async (req, res) => {

    await forgotUserPassword(req.body.email);

    res.status(200).json({
        success: true,
        message: "Password reset email sent",
    });

});

//reset password controller
export const resetPassword = asyncHandler(async (req, res) => {

    const { token, password } = req.body;

    await resetUserPassword(token, password);

    res.status(200).json({
        success: true,
        message: "Password reset successful",
    });

});

//get  current user
export const getCurrentUser = (req, res) => {

    res.status(200).json({
        success: true,
        message: "Protected route accessed",
        data: req.user,
    });

};

//admin dashboard
export const adminDashboard = (req, res) => {

    res.status(200).json({
        success: true,
        message: "Welcome Admin",
    });

};