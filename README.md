# 🔐 Production Authentication API

A production-grade Authentication & Authorization REST API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**, following clean architecture and industry-standard security practices.

This project demonstrates how modern backend authentication systems are designed, including JWT authentication, Refresh Token Rotation, Email Verification, Password Reset, Role-Based Access Control (RBAC), Rate Limiting, and secure cookie handling.

---
## 🚀 Live Demo

**Base URL**

```text
https://production-auth-api.onrender.com
```

---

# ⭐ Project Highlights

- Production-style MVC + Service Layer Architecture
- JWT Authentication with Refresh Token Rotation
- Secure HttpOnly Cookie-based Authentication
- Email Verification Workflow
- Forgot & Reset Password Workflow
- Role-Based Access Control (RBAC)
- Centralized Error Handling
- Centralized Request Validation
- Centralized Rate Limiting
- Environment-based Configuration
- Clean Folder Structure
- Production Security Best Practices

# 🚀 Features

- User Registration
- User Login
- JWT Authentication
- Access Token & Refresh Token
- Refresh Token Rotation
- Secure HttpOnly Cookies
- Role-Based Access Control (RBAC)
- Protected Routes
- Current Logged-in User Endpoint
- Admin Protected Route
- Email Verification
- Forgot Password
- Password Reset
- Password Hashing (bcrypt)
- Request Validation (Joi)
- Rate Limiting
- Centralized Error Handling
- Async Error Handling
- Secure Cookie Configuration
- User Enumeration Protection
- Hidden Sensitive Fields using `select: false`
- Helmet Security
- CORS Configuration
- Morgan Logging
- Clean MVC + Service Layer Architecture

---

# 🛠️ Tech Stack

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

### Authentication

- JWT (JSON Web Token)
- bcrypt

### Validation

- Joi

### Email

- Nodemailer
- Gmail App Password

### Security

- Helmet
- CORS
- express-rate-limit
- Cookie Parser

### Logging

- Morgan

---

# 📁 Project Structure

```text
src/
│
├── config/
│   ├── cookieOptions.js
│   └── rateLimit.js
│
├── controllers/
│
├── database/
│
├── middlewares/
│   ├── auth.middleware.js
│   ├── authorize.middleware.js
│   ├── validate.middleware.js
│   ├── error.middleware.js
│   └── notFound.middleware.js
│
├── models/
│
├── rate-limit/
│   └── authLimiter.js
│
├── routes/
│
├── services/
│
├── utils/
│
├── validators/
│
├── app.js
└── server.js
```

---

# 🏗️ Architecture

This project follows the **MVC + Service Layer Architecture**.

```text
Client (Postman / Frontend)
            │
            ▼
        Express App
            │
            ▼
     Global Middlewares
            │
            ▼
      Route Middleware
(Rate Limit → Validation → Auth)
            │
            ▼
        Controller
            │
            ▼
         Service Layer
            │
            ▼
         MongoDB Atlas
            │
            ▼
        Controller
            │
            ▼
      JSON Response
```

---

# 🔑 Authentication Flow

```text
Register
    │
    ▼
Hash Password
    │
    ▼
Generate Verification Token
    │
    ▼
Store User
    │
    ▼
Send Verification Email
```

---

```text
Login
    │
    ▼
Validate Credentials
    │
    ▼
Check Email Verification
    │
    ▼
Generate Access Token
    │
    ▼
Generate Refresh Token
    │
    ▼
Store Hashed Refresh Token
    │
    ▼
Return Access Token
+
Set Refresh Token Cookie
```

---

```text
Protected Route
    │
Authorization Header
    │
Bearer Access Token
    │
    ▼
Authenticate Middleware
    │
Verify JWT
    │
Fetch User
    │
    ▼
Controller
```

---

```text
Access Token Expired
        │
        ▼
Refresh Token Cookie
        │
        ▼
Refresh Endpoint
        │
        ▼
Generate New Access Token
        │
Generate New Refresh Token
        │
Hash & Store Refresh Token
        │
        ▼
Return New Access Token
```

---

# 🔄 Login Sequence Diagram

```text
Client (Postman / React)
        │
        │ POST /login
        ▼
Express Router
        │
        ▼
Rate Limiter
        │
        ▼
Joi Validation
        │
        ▼
Controller
        │
        ▼
Service Layer
        │
        ▼
MongoDB
        │
Check User
        │
Compare Password
        │
Generate Tokens
        │
Hash Refresh Token
        │
Store Refresh Token
        │
        ▼
Controller
        │
Set HttpOnly Cookie
Return Access Token
        │
        ▼
Client
```

---

# 🔄 Complete Request Lifecycle

```text
Postman / Frontend
        │
        ▼
Express Server
        │
        ▼
Global Middlewares
(helmet, cors, json, cookies)
        │
        ▼
Express Router
        │
        ▼
Rate Limiter
        │
        ▼
Validation Middleware
        │
        ▼
Authentication Middleware
(if required)
        │
        ▼
Authorization Middleware
(if required)
        │
        ▼
Controller
        │
        ▼
Service Layer
        │
        ▼
MongoDB
        │
        ▼
Service Layer
        │
        ▼
Controller
        │
        ▼
Cookie / JSON Response
        │
        ▼
Client
```

---

# 🗂️ Database Schema

```text
User
│
├── _id
├── name
├── email
├── password
├── role
├── isVerified
├── refreshToken
├── verificationToken
├── verificationTokenExpires
├── passwordResetToken
├── passwordResetTokenExpires
├── createdAt
└── updatedAt
```
---

# 🔒 Security Features

- Password Hashing using bcrypt
- JWT Authentication
- Refresh Token Rotation
- Refresh Token Hashing
- HttpOnly Cookies
- Secure Cookie Configuration
- Role-Based Authorization
- Email Verification
- Password Reset Workflow
- Request Validation (Joi)
- Rate Limiting
- Helmet Security
- CORS Protection
- Centralized Error Handling
- User Enumeration Protection
- Hidden Sensitive Database Fields
- Environment Variables

---

# 📚 Concepts Implemented

- MVC Architecture
- Service Layer Pattern
- Authentication vs Authorization
- JWT Authentication
- Refresh Token Rotation
- Role-Based Access Control (RBAC)
- Middleware Pipeline
- Express Middleware
- Request Validation
- Centralized Error Handling
- Async Error Handling
- Password Hashing
- Email Verification Workflow
- Forgot Password Workflow
- Password Reset Workflow
- Secure Cookie Management
- Rate Limiting
- Environment-based Configuration
- Clean Folder Structure

---

# 📌 API Endpoints

For the API Endpoints section, use the deployed base URL in examples:

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/v1/auth/register` | Register User |
| POST | `/api/v1/auth/login` | Login User |
| POST | `/api/v1/auth/refresh-token` | Refresh Access Token |
| POST | `/api/v1/auth/logout` | Logout User |
| GET | `/api/v1/auth/me` | Get Current User |
| GET | `/api/v1/auth/admin` | Admin Protected Route |
| GET | `/api/v1/auth/verify-email` | Verify Email |
| POST | `/api/v1/auth/forgot-password` | Send Password Reset Email |
| POST | `/api/v1/auth/reset-password` | Reset Password |

for example : POST https://production-auth-api.onrender.com/api/v1/auth/register

---

# ⚙️ Environment Variables

Create a `.env` file using `.env.example`

```env
PORT=5000

MONGODB_URI=

JWT_SECRET=
JWT_EXPIRES_IN=15m

JWT_REFRESH_SECRET=
JWT_REFRESH_EXPIRES_IN=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=
EMAIL_PASS=

CLIENT_URL=http://localhost:5173

NODE_ENV=development
```

---

# 🚀 Installation

```bash
git clone <repository-url>

cd auth-api

npm install
```

---

# ▶️ Run

Development

```bash
npm run dev
```

Production

```bash
npm start
```

---

# 🧪 Testing

The API can be tested using:

- Postman
- Thunder Client
- Insomnia

---

# 📈 Future Improvements

- Docker Support
- Swagger/OpenAPI Documentation
- Redis Session & Token Store
- OAuth (Google / GitHub Login)
- Two-Factor Authentication (2FA)
- Account Lockout after Multiple Failed Attempts
- Audit Logs
- CI/CD Pipeline
- Unit & Integration Tests

---

# 👨‍💻 Author

**Swapnil Durgam**

Backend Developer | MERN Stack Learner
