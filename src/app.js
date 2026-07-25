import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import notFound from "./middlewares/notFound.middleware.js";
import errorHandler from "./middlewares/error.middleware.js";


const app = express();

// Security
app.use(helmet());

// CORS
app.use(cors());

// Parse JSON
app.use(express.json());

// Parse Form Data
app.use(express.urlencoded({ extended: true }));

// Parse Cookies
app.use(cookieParser());

// Logging
if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
}

app.use("/api/v1/auth", authRoutes);

// Health Check root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 Production Authentication API is running",
    version: "1.0.0",
  });
});

// Not Found Middleware
app.use(notFound);

//  Error Handling Middleware
app.use(errorHandler);



export default app;