# Hackathon Starter — React + Express + Supabase

This is a full-stack starter template designed for quick hackathon setups. It uses a monorepo-style structure with a React frontend and Express backend connected to Supabase (PostgreSQL).

## Features
- **Frontend**: React, Vite, Tailwind CSS, React Router DOM, Axios, React Icons
- **Backend**: Node.js, Express, Supabase (PostgreSQL), Telegram Bot OTP Auth
- **Tooling**: Nodemon

## Folder Structure
```
hack-ssf/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Full page views
│   │   ├── services/       # API services (Axios)
│   │   └── ...
├── server/                 # Node.js + Express backend
│   ├── config/             # Supabase client configuration
│   ├── routes/             # Express routes
│   └── server.js           # Entry point
├── .gitignore
└── README.md
```

## Quick Start

### 1. Install Dependencies
Install dependencies for the client and server separately.

**Frontend:**
```bash
cd client
npm install
```

**Backend:**
```bash
cd server
npm install
```

### 2. Set Up Supabase
1. Create a project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor** and run:
```sql
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  telegram_id TEXT NOT NULL UNIQUE,
  otp TEXT,
  otp_expiry TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 3. Configure Environment Variables
Inside the `server/` folder, create a `.env` file based on `.env.example`:
```env
PORT=5000
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here
```

### 4. Run the Development Servers
Open two terminal windows:

**Terminal 1 (Frontend):**
```bash
cd client
npm run dev
```

**Terminal 2 (Backend):**
```bash
cd server
npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000
- **API Health Check:** http://localhost:5000/api/health
