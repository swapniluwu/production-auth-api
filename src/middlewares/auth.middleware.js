import jwt from "jsonwebtoken";

import ApiError from "../utils/ApiError.js";
import User from "../models/User.model.js";

const authenticate = async (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new ApiError(401, "Access token missing"));
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const  user = await User.findById(decoded.userId);

        if (!user) {
            return next(
                new ApiError(401, "User not found")
         );
        }

        req.user = user;

        next();
    } catch (error) {
        next(new ApiError(401, "Invalid or expired token"));
    }
};

export default authenticate;