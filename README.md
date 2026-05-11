# Agunwami Task Manager

A simple authenticated task manager built with React, Node.js, JWT, and MongoDB Atlas.

## Stack

- React + Vite frontend
- Node.js + Express REST API
- JWT authentication
- MongoDB + Mongoose

## Local setup

1. Install dependencies:

```bash
npm install
npm install --workspace client
npm install --workspace server
```

2. Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/agunwami_tasks
JWT_SECRET=replace-with-a-strong-secret
CLIENT_URL=http://localhost:5173
```

3. Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the app:

```bash
npm run dev
```

## Deployment

- Frontend: Vercel or Netlify
- Backend: Render or Railway
- Database: MongoDB Atlas

### MongoDB Atlas setup

1. In Atlas, keep your current IP address allowed in Network Access for local development.
2. Add the backend host IP or use 0.0.0.0/0 only if your deployment platform requires it and you understand the risk.
3. Create a dedicated database user for the app.
4. Rotate any database password that was exposed outside Atlas before using the cluster in production.

### Production environment variables

Backend:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/agunwami_tasks?retryWrites=true&w=majority
JWT_SECRET=<strong-random-secret>
CLIENT_URL=https://<your-frontend-domain>
```

Frontend:

```env
VITE_API_URL=https://<your-backend-domain>/api
```

### Deployment flow

1. Deploy the backend first.
2. Set the backend `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` in your host's environment settings.
3. Deploy the frontend and set `VITE_API_URL` to the backend URL.
4. Confirm the frontend can register, log in, and load tasks against the hosted API.