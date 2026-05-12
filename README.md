# Agunwami Task Manager

A fully authenticated task manager application built with React, Node.js, JWT, and MongoDB. Features complete CRUD functionality with user authentication, deployed on Vercel (frontend) and Render (backend).

**Live Demo:** https://task-manager-abd.vercel.app/

## 🚀 Quick Links

- **Frontend:** https://task-manager-abd.vercel.app/
- **Backend API:** https://task-manager-f5hh.onrender.com/
- **Health Check:** https://task-manager-f5hh.onrender.com/health
- **GitHub:** https://github.com/Hayzedid/Task-Manager

## 📚 Stack

| Component          | Technology                    |
| ------------------ | ----------------------------- |
| **Frontend**       | React 19 + Vite 6             |
| **Backend**        | Node.js + Express             |
| **Database**       | MongoDB Atlas + Mongoose      |
| **Authentication** | JWT (JSON Web Tokens)         |
| **Security**       | bcryptjs for password hashing |

## 🏗️ Project Structure

```
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx        # Main app component
│   │   ├── Modal.jsx      # Reusable modal component
│   │   ├── api.js         # API client with logging
│   │   ├── main.jsx       # App entry point
│   │   └── styles.css     # Global styles
│   ├── vite.config.js
│   └── package.json
│
├── server/                # Node.js backend
│   ├── src/
│   │   ├── app.js         # Express app setup
│   │   ├── index.js       # Server entry point
│   │   ├── constants.js   # Shared constants (task status)
│   │   ├── config/
│   │   │   └── db.js      # MongoDB connection
│   │   ├── middleware/
│   │   │   ├── auth.js    # JWT authentication
│   │   │   ├── logger.js  # Request/response logging
│   │   │   └── errorLogger.js # Error handler
│   │   ├── models/
│   │   │   ├── User.js    # User schema with bcrypt
│   │   │   └── Task.js    # Task schema
│   │   └── routes/
│   │       ├── auth.js    # Auth endpoints
│   │       └── tasks.js   # CRUD endpoints
│   ├── package.json
│   └── .env              # Environment variables
│
├── render.yaml            # Render deployment config
├── DEPLOYMENT_GUIDE.md    # Detailed deployment instructions
└── README.md
```

## 🔐 API Endpoints

### Authentication

| Method | Endpoint             | Auth | Description        |
| ------ | -------------------- | ---- | ------------------ |
| POST   | `/api/auth/register` | ❌   | Create new account |
| POST   | `/api/auth/login`    | ❌   | Login & get JWT    |
| GET    | `/api/auth/me`       | ✅   | Get current user   |
| POST   | `/api/auth/logout`   | ✅   | Logout (stateless) |

### Tasks (All require JWT authentication)

| Method | Endpoint         | Description        | Body                              |
| ------ | ---------------- | ------------------ | --------------------------------- |
| GET    | `/api/tasks`     | Get all user tasks | -                                 |
| POST   | `/api/tasks`     | Create task        | `{title, description?, status?}`  |
| PUT    | `/api/tasks/:id` | Update task        | `{title?, description?, status?}` |
| DELETE | `/api/tasks/:id` | Delete task        | -                                 |

### Health Check

| Method | Endpoint  | Description         |
| ------ | --------- | ------------------- |
| GET    | `/health` | Server status check |

## 🌐 Local Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB Atlas account (free tier available)

### Installation

1. **Clone the repository:**

```bash
git clone https://github.com/Hayzedid/Task-Manager.git
cd Task-Manager
```

2. **Install dependencies:**

```bash
npm install
npm install --workspace client
npm install --workspace server
```

3. **Create `server/.env`:**

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster-host/agunwami_tasks
JWT_SECRET=your-super-secret-key-change-this
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

4. **Create `client/.env`:**

```env
VITE_API_URL=http://localhost:5000/api
```

5. **Start the development servers:**

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or `5174` if 5173 is in use).

## 🚀 Deployment

### Frontend (Vercel)

- URL: https://task-manager-abd.vercel.app
- Automatically deploys from GitHub main branch
- Environment variable: `VITE_API_URL=https://task-manager-f5hh.onrender.com/api`

### Backend (Render)

- URL: https://task-manager-f5hh.onrender.com
- Automatically deploys from GitHub main branch (server directory)
- Root Directory: `server`
- Environment variables:
  - `MONGO_URI` - MongoDB connection string
  - `JWT_SECRET` - Secret for signing tokens
  - `CLIENT_URL` - Frontend URL (for CORS)
  - `PORT` - 5000
  - `NODE_ENV` - production

### Database (MongoDB Atlas)

- Connection string in `MONGO_URI` environment variable
- Network Access: Render and local IPs whitelisted
- Database user with appropriate permissions

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed step-by-step instructions.

## 🔑 Key Features

✅ **User Authentication**

- Secure registration with password validation
- Email format validation
- Password hashing with bcryptjs
- JWT tokens with 7-day expiration

✅ **Task Management**

- Create, read, update, delete tasks
- Task status tracking (todo, in_progress, completed)
- Per-user task isolation
- Sorted by creation date (newest first)

✅ **Error Handling**

- Comprehensive error logging
- Sanitized error responses
- Request/response logging with masked tokens
- Database connection error handling

✅ **Security**

- CORS configured for production domains
- Password hashing (10 salt rounds)
- JWT verification on protected routes
- Input validation and sanitization
- Authorization checks (users can only access their tasks)

✅ **Code Quality**

- Organized folder structure
- Reusable components (Modal)
- Centralized API client with logging
- Shared constants
- ES6 modules

## 🧪 Testing

### Local Testing

1. Register a new account
2. Create a few tasks with different statuses
3. Edit task title/status
4. Delete a task
5. Logout and login to verify persistence

### API Testing (curl)

```bash
# Health check
curl https://task-manager-f5hh.onrender.com/health

# Register
curl -X POST https://task-manager-f5hh.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"123456"}'

# Login
curl -X POST https://task-manager-f5hh.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"123456"}'
```

## 📝 Environment Variables Reference

### Server (.env)

- `PORT` - Express server port (default: 5000)
- `MONGO_URI` - MongoDB connection string (required)
- `JWT_SECRET` - Secret for signing JWT tokens (required)
- `CLIENT_URL` - Frontend domain for CORS (required in production)
- `NODE_ENV` - Environment mode (development/production)

### Client (.env)

- `VITE_API_URL` - Backend API base URL (required)

## 🛠️ Scripts

```bash
# Development
npm run dev                    # Start both servers with hot reload

# Production
npm run build                  # Build both frontend and backend
npm run start                  # Start backend in production

# Individual scripts
npm run dev --workspace server
npm run dev --workspace client
npm run build --workspace client
```

## 📋 Development Notes

### Adding New Features

1. Update backend routes in `server/src/routes/`
2. Update frontend API calls in `client/src/api.js`
3. Update models/schema as needed
4. Test locally before pushing

### Debugging

- Frontend: Open DevTools (F12) → Console tab
- Backend: Check Render logs in dashboard
- Database: Use MongoDB Atlas dashboard
- API calls: Frontend logs all requests/responses to console

### Common Issues

- **"Failed to fetch"** - Check `VITE_API_URL` and CORS `CLIENT_URL`
- **CORS blocked** - Verify frontend domain matches backend's `CLIENT_URL`
- **MongoDB connection failed** - Whitelist your IP in Atlas Network Access
- **Invalid token** - Token may have expired (7 day expiration)

## 🔄 Continuous Deployment

Both services auto-deploy on GitHub push:

- Frontend: Pushes to GitHub → Vercel automatically builds and deploys
- Backend: Pushes to GitHub → Render automatically builds and deploys

CI/CD happens automatically. No manual deployment needed!



