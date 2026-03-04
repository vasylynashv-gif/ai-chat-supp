# 🚀 Backend API Server

## Description

This is the backend API for the AI-powered clinic management system, built with [NestJS](https://github.com/nestjs/nest) framework. It provides comprehensive REST APIs for clinic operations, AI chat integration, and administrative functions.

## 🛠️ Installation

```bash
npm install
```

## 🏃‍♂️ Running the Application

```bash
# development mode
npm run start

# watch mode (recommended for development)
npm run start:dev

# production mode
npm run start:prod
```

## 🧪 Testing

```bash
# unit tests
npm run test

# end-to-end tests
npm run test:e2e

# test coverage report
npm run test:cov
```

## ⚙️ Environment Configuration

Create a `.env` file in the backend directory with the following variables:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/clinic-management

# Authentication
JWT_SECRET=your-super-secret-jwt-key-here

# OpenAI Configuration (Required for AI features)
OPENAI_API_KEY=your-openai-api-key-here

# Server Configuration
PORT=4000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

## 📚 API Documentation

Once the server is running, you can access the interactive Swagger API documentation:

- **Development**: [http://localhost:4000/api](http://localhost:4000/api)
- **Production**: `https://your-domain.com/api`

## 🗂️ Project Structure

```
src/
├── controllers/     # API endpoint handlers
├── services/        # Business logic and data processing
├── modules/         # NestJS feature modules
├── schemas/         # MongoDB data models
├── dto/            # Data Transfer Objects
├── guards/         # Authentication and authorization
└── strategies/     # Passport authentication strategies
```

## 🔑 Key Features

- **AI Chat Integration** - OpenAI GPT-3.5-turbo powered assistant
- **RESTful APIs** - Comprehensive CRUD operations
- **JWT Authentication** - Secure user authentication system
- **MongoDB Integration** - Robust data persistence
- **Swagger Documentation** - Interactive API documentation
- **Input Validation** - Request/response data validation
- **Error Handling** - Centralized error management

## 📄 License

This project is licensed under the MIT License.
