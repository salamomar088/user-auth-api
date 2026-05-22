# 🔐 User Auth API

A robust and scalable **Node.js + Express** REST API for authentication and user management. Built with JWT-based auth, automatic token refresh, Redis caching, email notifications, Swagger documentation, and a full dashboard analytics system.

> 🖥️ Frontend: [my-auth-app](https://github.com/salamomar088/my-auth-app)

---

## ✨ Features

- 🔑 **JWT Authentication** — Secure login & register with access + refresh tokens
- 🔄 **Automatic Token Refresh** — Token service handles refresh cookie flow
- 👤 **User Management** — Full CRUD for user profiles
- 🖼️ **Profile Image Upload** — Multer-based image handling
- 📊 **Dashboard Analytics** — Visit tracking, growth stats, and charts data
- 📬 **Email Service** — Nodemailer integration for notifications
- ⚡ **Redis Caching** — Performance optimization with Redis
- 🕒 **Cron Jobs** — Scheduled background tasks
- 🛡️ **Middleware Stack** — Auth, error handling, logging, and visit tracking
- 📄 **Swagger API Docs** — Interactive API documentation via Swagger UI
- 🔒 **Password Hashing** — Bcrypt for secure password storage
- 🌐 **CORS Support** — Configured for cross-origin requests

---

## 🐳 Docker Support

This project is fully containerized and ready to run with Docker.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express 5** | Web framework |
| **JWT** | Authentication tokens |
| **Bcrypt** | Password hashing |
| **Redis** | Caching & session management |
| **Nodemailer** | Email notifications |
| **Multer** | File/image uploads |
| **Swagger UI** | API documentation |
| **Dotenv** | Environment configuration |
| **Nodemon** | Development auto-reload |

---

## 📁 Project Structure

```
src/
├── server.js                  # Entry point
├── app.js                     # Express app setup & middleware
│
├── config/
│   └── configdb.js            # Database connection
│
├── controllers/
│   ├── authController.js      # Login, register, logout
│   ├── userController.js      # User CRUD operations
│   ├── profileImageController.js  # Profile image upload/update
│   ├── dashboardController.js # Dashboard analytics data
│   └── visitController.js     # Visit tracking
│
├── middleware/
│   ├── authMiddleware.js      # JWT verification
│   ├── errorMiddleware.js     # Global error handler
│   ├── logMiddleware.js       # Request logging
│   └── trackDailyVisits.js   # Daily visit tracker
│
├── models/
│   ├── db.js                  # Database instance
│   └── user.js                # User model/schema
│
├── routes/
│   ├── authRoutes.js          # /api/auth/*
│   ├── userRoutes.js          # /api/users/*
│   ├── adminRoutes.js         # /api/admin/*
│   ├── profileImageRoutes.js  # /api/profile/*
│   ├── dashboardRoutes.js     # /api/dashboard/*
│   └── visitRoutes.js         # /api/visits/*
│
├── services/
│   ├── tokenService.js        # JWT generation & refresh
│   ├── emailService.js        # Nodemailer email sending
│   ├── redisService.js        # Redis cache operations
│   ├── cronService.js         # Scheduled background jobs
│   └── loggerService.js       # Logging utility
│
└── docs/
    └── swagger.json           # Swagger API documentation
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `>= 18.x`
- Redis server running locally or remotely
- A running database (MongoDB/MySQL/PostgreSQL)
- SMTP credentials for email service

### Installation

```bash
# Clone the repository
git clone https://github.com/salamomar088/user-auth-api.git

# Navigate to the project
cd user-auth-api

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_db_name
DB_USER=your_db_user
DB_PASSWORD=your_db_password

# JWT
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your_refresh_secret
JWT_REFRESH_EXPIRES_IN=7d

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_email_password

# Client
CLIENT_URL=http://localhost:4200
```

### Running the App

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:3000`

---

## 📄 API Documentation

Swagger UI is available at:
```
http://localhost:3000/api-docs
```

---

## 🔐 API Endpoints

### Auth Routes `/api/auth`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Login and get tokens |
| POST | `/logout` | Logout and clear refresh token |
| POST | `/refresh-token` | Get a new access token |

### User Routes `/api/users`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all users (admin) |
| GET | `/:id` | Get user by ID |
| PUT | `/:id` | Update user |
| DELETE | `/:id` | Delete user |

### Profile Routes `/api/profile`
| Method | Endpoint | Description |
|---|---|---|
| POST | `/upload` | Upload profile image |
| GET | `/:id/image` | Get profile image |

### Dashboard Routes `/api/dashboard`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/stats` | Get dashboard analytics |
| GET | `/growth` | Get user growth data |

### Visit Routes `/api/visits`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get visit statistics |

---

## 🔐 Authentication Flow

1. User registers/logs in → API returns **access token** + sets **refresh token cookie**
2. Client sends access token in `Authorization: Bearer <token>` header
3. `authMiddleware` verifies token on protected routes
4. On expiry → client calls `/api/auth/refresh-token` → new access token issued
5. Redis caches token data for performance

---

## 👨‍💻 Author

**Omar Salam**
- GitHub: [@salamomar088](https://github.com/salamomar088)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🐳 Running with Docker

Make sure you have **Docker** and **Docker Compose** installed.

```bash
# Build and start all containers
docker-compose up --build

# Run in detached mode (background)
docker-compose up -d --build

# Stop all containers
docker-compose down
```

> ⚠️ Make sure your `.env` file is configured before running Docker.
