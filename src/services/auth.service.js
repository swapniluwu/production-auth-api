import User from "../models/User.model.js";
import ApiError from "../utils/ApiError.js";
import generateToken from "../utils/generateToken.js";
import generateRefreshToken from "../utils/generateRefreshToken.js";
import generateVerificationToken from "../utils/generateVerificationToken.js";
import sendEmail from "../utils/sendEmail.js";
import generatePasswordResetToken from "../utils/generatePasswordResetToken.js";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

//register user
export const registerUser = async (userData) => {

    const existingUser = await User.findOne({
        email: userData.email,
    });

    if (existingUser) {
        throw new ApiError(409, "User already exists");
    }
     
    // Hashing
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // Generate verification token
    const verificationToken = generateVerificationToken();

    const hashedVerificationToken = crypto
    .createHash("sha256")
    .update(verificationToken)
    .digest("hex");

    const user = await User.create({
        ...userData,
        password: hashedPassword,

        verificationToken: hashedVerificationToken,

        verificationTokenExpires:
            Date.now() + 15 * 60 * 1000,
    });

    // Send verification email
    const verificationUrl =
        `${process.env.CLIENT_URL}/verify-email?token=${verificationToken}`;

    await sendEmail({
        to: user.email,
        subject: "Verify your email",
        html: `
            <h2>Verify Your Email</h2>

            < p>
            Click the link below:
            </p>

            <a href="${verificationUrl}">
            Verify Email
            </a>
        `,
    });

    // Convert the user document to a plain object and remove the password field
    const userObject = user.toObject();

    delete userObject.password;

    return userObject;
};

//login user
export const loginUser = async ({ email, password }) => {

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw new ApiError(401, "Invalid email or password");
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new Error("Invalid email or password");
    }

    if (!user.isVerified) {
        throw new ApiError(
            403,
            "Please verify your email before logging in"
        );
    }

    const userObject = user.toObject();

    delete userObject.password;

    const accessToken = generateToken(user);

    //refresh token generation and hashing
    const refreshToken = generateRefreshToken(user);
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);

    user.refreshToken = hashedRefreshToken;

    await user.save();

    return {
        user: userObject,
        accessToken,
        refreshToken,
    };
};

//refresh access token & rotation
export const refreshAccessToken = async (refreshToken) => {

    if (!refreshToken) {
        throw new ApiError(401, "Refresh token missing");
    }

    const decoded = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET
    );

    const user = await User.findById(decoded.userId)
        .select("+refreshToken");

    if (!user || !user.refreshToken) {
        throw new ApiError(401, "Invalid refresh token");
    }

    const isValid = await bcrypt.compare(
        refreshToken,
        user.refreshToken
    );

    if (!isValid) {
        throw new ApiError(401, "Invalid refresh token");
    }

    const newAccessToken = generateToken(user);

    const newRefreshToken = generateRefreshToken(user);

    const hashedRefreshToken = await bcrypt.hash(
        newRefreshToken,
        10
    );

    user.refreshToken = hashedRefreshToken;

    await user.save();

    return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
    };
};

//logout user
export const logoutUser = async (refreshToken) => {

    if (!refreshToken) return;

    const decoded = jwt.verify(
        refreshToken,
        process.env.JWT_REFRESH_SECRET
    );

    const user = await User.findById(decoded.userId).select("+refreshToken");

    if (!user) return;

    user.refreshToken = undefined;

    await user.save();

};

//verify user email
export const verifyUserEmail = async (token) => {

    const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    const user = await User.findOne({
        verificationToken: hashedToken,
        verificationTokenExpires: {
            $gt: Date.now(),
        },
    });

    if (!user) {
        throw new ApiError(401, "Invalid or expired verification token");
    }
    
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;

    await user.save();

};

//forgot user password
export const forgotUserPassword = async (email) => {

    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const resetToken = generatePasswordResetToken();

    const hashedResetToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex");

    user.passwordResetToken = hashedResetToken;

    user.passwordResetTokenExpires =
        Date.now() + 15 * 60 * 1000;

    await user.save();

    const resetUrl =
        `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;

    await sendEmail({
        to: user.email,
        subject: "Reset Your Password",
        html: `
            <h2>Reset Password</h2>

            <p>Click below to reset your password.</p>

            <a href="${resetUrl}">
                Reset Password
            </a>
        `,
    });

};  

//reset user password
export const resetUserPassword = async (token, password) => {

    const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

    const user = await User.findOne({
        passwordResetToken: hashedToken,
        passwordResetTokenExpires: {
            $gt: Date.now(),
        },
    });

    if (!user) {
        throw new ApiError(400, "Invalid or expired reset token");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;

    user.passwordResetToken = undefined;
    user.passwordResetTokenExpires = undefined;

    await user.save();

};