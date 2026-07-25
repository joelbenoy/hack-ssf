# MERN Stack Hackathon Starter

This is a complete MERN stack starter template designed for quick hackathon setups. It uses a monorepo-style structure, meaning both the frontend and backend are housed within the same repository.

## Features
- **Frontend**: React, Vite, Tailwind CSS, React Router DOM, Axios, React Icons
- **Backend**: Node.js, Express, MongoDB, Mongoose, JSON Web Token (JWT), bcryptjs
- **Tooling**: Concurrently (run both client and server simultaneously), Nodemon

## Folder Structure
```
hack-ssf/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Full page views
│   │   ├── layouts/        # Layout wrappers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services (Axios)
│   │   ├── utils/          # Utility functions
│   │   ├── assets/         # Static assets
│   │   ├── context/        # React Context providers
│   │   └── routes/         # Routing logic
├── server/                 # Node.js + Express backend
│   ├── config/             # Configuration (e.g. database connection)
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom Express middleware
│   ├── models/             # Mongoose schemas/models
│   ├── routes/             # Express routes
│   └── utils/              # Utility functions
├── package.json            # Root configuration for concurrently
└── README.md
```

## Quick Start

### 1. Install Dependencies
To install dependencies for both the root, client, and server simultaneously, run:
```bash
npm run install-all
```
*(Alternatively, you can navigate to `client/` and `server/` and run `npm install` in each).*

### 2. Configure Environment Variables
Inside the `server/` folder, create a `.env` file based on `.env.example`:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hackathon
JWT_SECRET=your_jwt_secret_key_here
```

### 3. Run the Development Server
From the root directory, you can start both the React frontend and the Express backend simultaneously:
```bash
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **API Health Check:** http://localhost:5000/api/health
