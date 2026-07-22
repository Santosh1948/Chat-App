# MERN Stack Real-Time Chat Application

A modern, full-stack real-time chat application built with **MongoDB**, **Express.js**, **React.js (Vite)**, **Node.js**, and **Socket.IO**. Designed with a dark glassmorphic UI inspired by Discord and WhatsApp Web.

---

## 🌟 Key Features

- **Authentication & Security**: User Registration & Login with JWT authentication and bcrypt password hashing.
- **Real-Time 1-to-1 Messaging**: Instant message delivery using Socket.IO server & client.
- **Online User Detection**: Real-time online/offline status indicators for active users.
- **Chat History**: Message history persistence stored in MongoDB.
- **Smart UI/UX**:
  - Auto-scroll to the latest message on receive/send.
  - Formatted timestamps (e.g. 10:45 AM).
  - Searchable user contact list with online filtering.
  - Loading states & clean empty chat placeholders.
  - Fully responsive mobile drawer layout.

---

## 📁 Project Structure

```text
mern-chat-app/
├── client/                     # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/         # Reusable UI components (Sidebar, ChatArea, Avatar, etc.)
│   │   ├── context/            # AuthContext & SocketContext
│   │   ├── pages/              # LoginPage, RegisterPage, ChatPage
│   │   ├── services/           # Axios API configuration & endpoints
│   │   ├── App.jsx             # Main router & provider wrapper
│   │   ├── main.jsx            # DOM entry point
│   │   └── index.css           # Modern dark styling & glassmorphism
│   ├── .env.example            # Environment template for frontend
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── server/                     # Backend (Node.js + Express.js)
    ├── config/                 # Database configuration (db.js)
    ├── controllers/            # Request handlers (auth, user, message)
    ├── middleware/             # JWT auth & error handling middleware
    ├── models/                 # Mongoose schemas (User, Message)
    ├── routes/                 # Express API routes
    ├── socket/                 # Socket.IO connection & event handlers
    ├── .env.example            # Environment template for backend
    ├── package.json
    └── server.js               # Entry point combining Express & Socket.IO
```

---

## ⚡ Installation & Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local installation or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster)

### 1. Backend Setup

Navigate to the `server` directory:
```bash
cd server
```

Install dependencies:
```bash
npm install
```

Create a `.env` file inside `server/` (or copy `.env.example`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chat_app
JWT_SECRET=your_super_secret_jwt_key_here
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
# Production mode
npm start

# Development mode (with auto-reload via nodemon)
npm run dev
```
The server will start at `http://localhost:5000`.

---

### 2. Frontend Setup

Navigate to the `client` directory:
```bash
cd client
```

Install dependencies:
```bash
npm install
```

Create a `.env` file inside `client/` (or copy `.env.example`):
```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:
```bash
npm run dev
```
The client app will be accessible at `http://localhost:5173`.

---

## 🍃 MongoDB Setup

### Option A: Local MongoDB
1. Make sure MongoDB Community Server is running on your machine.
2. Default connection string: `mongodb://localhost:27017/chat_app`.

### Option B: MongoDB Atlas (Cloud Database)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and log in.
2. Create a new Cluster (Shared/Free tier available).
3. Create a Database User with read/write credentials under **Database Access**.
4. Allow network access under **Network Access** (e.g. Add `0.0.0.0/0` for universal access).
5. Click **Connect** -> **Drivers**, copy the connection string, and update your `server/.env`:
   ```env
   MONGODB_URI=mongodb+sandbox.mongodb.net/chat_app?retryWrites=true&w=majority
   ```

---

## 🚀 Deployment Guide

### Deploying Backend to Render
1. Create a repository on GitHub and push the `server/` folder (or full monorepo).
2. Log in to [Render](https://render.com/) and click **New +** -> **Web Service**.
3. Connect your GitHub repository.
4. Set the Root Directory to `server`.
5. Set Build Command: `npm install`
6. Set Start Command: `npm start`
7. In the **Environment Variables** section, add:
   - `PORT`: `5000`
   - `MONGODB_URI`: `<Your MongoDB Atlas Connection String>`
   - `JWT_SECRET`: `<Your Production Secret>`
   - `CLIENT_URL`: `https://your-frontend-domain.vercel.app`
8. Deploy! Render will provide your backend URL (e.g., `https://mern-chat-server.onrender.com`).

---

### Deploying Frontend to Vercel
1. Log in to [Vercel](https://vercel.com/) and click **Add New** -> **Project**.
2. Import your repository.
3. Set Root Directory to `client`.
4. Framework Preset: **Vite**.
5. Add Environment Variable:
   - `VITE_API_URL`: `https://your-backend-domain.onrender.com` (Your Render Backend URL)
6. Click **Deploy**.
