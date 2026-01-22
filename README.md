# NestJS Authentication System with MongoDB

A complete authentication system built with NestJS, MongoDB, TypeScript, following MVC architecture pattern.

## Features

- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Input validation with class-validator
- MongoDB integration with Mongoose

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (optional - MongoDB Atlas connection is already configured as default):
```env
MONGODB_URI=mongodb+srv://cc:cc@cluster0.buvaytv.mongodb.net/nati-final?appName=Cluster0
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
PORT=3000
```

**Note:** The MongoDB Atlas connection string is already configured as the default in `app.module.ts`. You can override it by creating a `.env` file with a different `MONGODB_URI` if needed.

## Running the application

### Option 1: Using Docker (Recommended)

**Production mode:**
```bash
# Build and start all services (app + MongoDB)
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

**Development mode:**
```bash
# Start with hot-reload
docker-compose -f docker-compose.dev.yml up

# Stop services
docker-compose -f docker-compose.dev.yml down
```

**Note:** Update environment variables in `docker-compose.yml` or `docker-compose.dev.yml` before running:
- `MONGODB_URI` - MongoDB connection string (or use local MongoDB from docker-compose)
- `JWT_SECRET` - Your JWT secret key
- `CLOUDINARY_*` - Your Cloudinary credentials

### Option 2: Local Development

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

## API Endpoints

### Authentication

- `POST /auth/register` - Register a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `POST /auth/login` - Login user
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- `GET /auth/profile` - Get current user profile (requires JWT token)

## Project Structure

```
src/
├── auth/              # Authentication module
│   ├── dto/          # Data Transfer Objects
│   ├── schemas/      # User schema
│   ├── strategies/   # JWT strategy
│   ├── guards/       # Auth guards
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── app.module.ts     # Root module
└── main.ts           # Application entry point
```

## Technologies Used

- NestJS - Progressive Node.js framework
- MongoDB - NoSQL database
- Mongoose - MongoDB object modeling
- TypeScript - Type-safe JavaScript
- JWT - JSON Web Tokens for authentication
- Passport - Authentication middleware
- bcrypt - Password hashing
- class-validator - Input validation

