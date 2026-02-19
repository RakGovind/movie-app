# MovieFlix - Netflix-Style Movie Web Application

A production-ready full stack movie web application with a minimalist Netflix-style UI, built with React, Node.js, TMDB API, and Aiven PostgreSQL.

## Tech Stack

- **Frontend**: React 18 + Vite + TailwindCSS
- **Backend**: Node.js + Express.js
- **Database**: Aiven PostgreSQL
- **Authentication**: JWT with bcrypt password hashing
- **API**: TMDB (The Movie Database)

## Project Structure

```
movie-app/
├── frontend/          # React + Vite + TailwindCSS
│   ├── src/
│   │   ├── pages/     # Login, Signup, Home
│   │   ├── components/
│   │   └── services/
│   └── ...
├── backend/           # Node.js + Express
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── config/
└── README.md
```

## Setup

### 1. Get TMDB API Key

1. Create an account at [themoviedb.org](https://www.themoviedb.org)
2. Go to [API Settings](https://www.themoviedb.org/settings/api)
3. Request an API key (free)
4. Copy your API key

### 2. Set Up Aiven PostgreSQL

1. Create an Aiven account at [aiven.io](https://aiven.io)
2. Create a PostgreSQL service
3. Copy the connection string from the Aiven console

### 3. Backend Setup

```bash
cd movie-app/backend
npm install
```

Create `.env` file (or copy from `.env.example`):

```
DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require
JWT_SECRET=your_super_secret_jwt_key
PORT=5000
```

Run the server:

```bash
node server.js
```

### 4. Frontend Setup

```bash
cd movie-app/frontend
npm install
```

Create `.env` file (or copy from `.env.example`):

```
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_BACKEND_URL=http://localhost:5000
```

Run the dev server:

```bash
npm run dev
```

## Features

- **Authentication**: Signup, Login with JWT
- **Password Security**: bcrypt hashing (never stores plain passwords)
- **Protected Routes**: Home page requires authentication
- **Movie Sections**: Trending, Popular, Top Rated, Now Playing, Upcoming
- **Movie Modal**: Click any movie for details (poster, title, overview, rating, release date)
- **Responsive**: Works on desktop and mobile
- **Dark Theme**: Netflix-style minimalist design with glassmorphism

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | Login (returns JWT) |
| GET | /api/auth/profile | Get user profile (requires JWT) |

## Design

- Dark background (#000)
- White text
- Red accent (#E50914)
- Glassmorphism cards
- Smooth hover animations
- Responsive design
"# movie-app" 
"# movie-app" 
"# movie-app" 
"# movie-app" 
