# Vercel Deployment Guide

## Overview
This guide covers deploying the Green Game Academy application to Vercel with both frontend and backend components.

## Prerequisites
- Vercel account
- MongoDB Atlas account (for production database)
- Environment variables configured

## Deployment Steps

### 1. Frontend Deployment
The frontend is automatically built and deployed from the `dist` folder using Vercel's static build process.

### 2. Backend Deployment
The backend is deployed as a Vercel serverless function using the `@vercel/node` runtime.

### 3. Environment Variables
Set the following environment variables in your Vercel dashboard:

#### Required Variables:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/greenverse
JWT_SECRET=your-super-secret-jwt-key-for-production
JWT_EXPIRE=24h
NODE_ENV=production
FRONTEND_URL=https://your-app.vercel.app
```

#### Optional Variables:
```
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=Greenverse <noreply@greenverse.com>
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 4. Database Setup
1. Create a MongoDB Atlas cluster
2. Create a database named `greenverse`
3. Add your connection string to the `MONGODB_URI` environment variable
4. The application will automatically seed the database with initial data

### 5. Deployment Process
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the configuration from `vercel.json`
3. The build process will:
   - Build the frontend using Vite
   - Deploy the backend as serverless functions
   - Set up proper routing

### 6. Features Included
- ✅ Fixed Vercel deployment configuration
- ✅ Comprehensive coding quiz questions (16 total questions)
- ✅ Category-specific quiz navigation
- ✅ Fixed quiz completion issues
- ✅ Backend API with proper quiz routes
- ✅ Database seeding with coding questions
- ✅ Offline mode support for frontend

### 7. Quiz Categories Available
- Environment & Climate (6 questions)
- Energy & Resources (3 questions)
- Eco-Coding & Technology (10 questions)
- Green Web Development (6 questions)
- Waste & Recycling (3 questions)
- Water Conservation (3 questions)
- Biodiversity (2 questions)

### 8. Testing the Deployment
1. Visit your deployed URL
2. Register a new account or use mock authentication
3. Navigate to the Quizzes tab
4. Click on "Eco-Coding" to test the coding quiz
5. Complete the quiz to verify it works correctly

### 9. Troubleshooting
- If quizzes show as completed immediately, check the backend API connection
- If you see CORS errors, verify the `FRONTEND_URL` environment variable
- If database operations fail, check the `MONGODB_URI` connection string

## File Structure
```
├── vercel.json (Vercel configuration)
├── package.json (Frontend dependencies)
├── backend/
│   ├── server.js (Backend entry point)
│   ├── package.json (Backend dependencies)
│   ├── models/ (Database models)
│   ├── routes/ (API routes)
│   └── utils/ (Seed data and utilities)
└── src/
    ├── pages/ (React components)
    ├── components/ (UI components)
    └── lib/ (API client and utilities)
```

## Support
For issues with deployment, check the Vercel function logs and ensure all environment variables are properly set.
