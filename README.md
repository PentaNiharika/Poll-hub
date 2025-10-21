# MERN Polling App

A full-stack polling application built with MongoDB, Express.js, React, and Node.js.

## Features

- 🔐 JWT Authentication (Register, Login, Logout)
- 📊 Create and manage polls
- 🗳️ Vote on polls with real-time results
- 🔖 Bookmark favorite polls
- 📱 Responsive design with Tailwind CSS
- 🎨 Beautiful and colorful UI
- 📈 User dashboard with activity tracking
- 🏷️ Tag-based poll categorization
- 🔍 Search functionality

## Project Structure

```
mern-polling-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── mail/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── views/
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/
    ├── src/
    │   ├── app/
    │   ├── components/
    │   ├── features/
    │   ├── hook/
    │   ├── images/
    │   ├── pages/
    │   └── utils/
    ├── package.json
    └── vite.config.js
```

## Installation & Setup

### Backend Setup
1. Navigate to backend folder: `cd backend`
2. Install dependencies: `npm install`
3. Start the server: `npm run dev`

### Frontend Setup
1. Navigate to frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## Environment Variables

The `.env` file is already configured with:
- MongoDB Atlas connection string
- JWT secret key
- Server port

## Database Seeding

The application automatically seeds the database with dummy data if no data exists:
- 3 sample users
- 4 sample polls with votes
- Various poll categories and tags

## API Endpoints

### Auth Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Poll Routes
- `GET /api/polls` - Get all polls
- `POST /api/polls` - Create new poll
- `GET /api/polls/:id` - Get specific poll
- `POST /api/polls/:id/vote` - Vote on poll
- `POST /api/polls/:id/bookmark` - Bookmark/unbookmark poll
- `DELETE /api/polls/:id` - Delete poll

## Frontend Routes

- `/` - Home page with all polls
- `/login` - User login
- `/register` - User registration
- `/create-poll` - Create new poll
- `/poll/:id` - Poll details and voting
- `/dashboard` - User dashboard

## Technologies Used

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- Tailwind CSS for styling
- Heroicons for icons
- Vite for build tool

## Usage

1. Start both backend and frontend servers
2. Open browser to `http://localhost:5173`
3. Register a new account or login with demo accounts:
   - Email: `john@example.com` / Password: `password123`
   - Email: `jane@example.com` / Password: `password123`
   - Email: `master@example.com` / Password: `password123`
4. Explore polls, create new ones, vote, and bookmark favorites

## Features Showcase

- **Colorful UI**: Modern gradient designs and hover effects
- **Real-time Results**: Vote percentages update immediately
- **Responsive Design**: Works on all device sizes
- **Search & Filter**: Find polls by keywords or tags
- **User Management**: Complete authentication system
- **Dashboard**: Track created, voted, and bookmarked polls

Enjoy polling! 🎉