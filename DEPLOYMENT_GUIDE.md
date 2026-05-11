# Render Deployment Guide

This guide walks through deploying the Agunwami Task Manager to Render.

## Prerequisites

1. GitHub account with your code pushed
2. Render account (https://render.com)
3. MongoDB Atlas cluster (https://www.mongodb.com/cloud/atlas)

## Step 1: Prepare MongoDB Atlas

1. Create a MongoDB Atlas cluster
2. Create a database user with a strong password
3. Add your deployment host to Network Access (or use 0.0.0.0/0 during setup)
4. Copy the connection string: `mongodb+srv://username:password@cluster-host/agunwami_tasks`

## Step 2: Deploy Backend Service

1. Go to Render Dashboard → New → Web Service
2. Connect your GitHub repository
3. Configure:
   - **Name**: `agunwami-server`
   - **Root Directory**: `server`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add Environment Variables:
   - `PORT`: `5000`
   - `NODE_ENV`: `production`
   - `MONGO_URI`: (paste from Atlas)
   - `JWT_SECRET`: (generate a strong random string)
   - `CLIENT_URL`: (leave blank for now, update after frontend deployment)
5. Click Deploy

Wait for the backend deployment to complete. Copy the backend URL (e.g., `https://agunwami-server.onrender.com`).

## Step 3: Deploy Frontend Service

1. Go to Render Dashboard → New → Static Site
2. Connect your GitHub repository
3. Configure:
   - **Name**: `agunwami-client`
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. Add Environment Variables:
   - `VITE_API_URL`: `https://agunwami-server.onrender.com/api`
5. Click Deploy

Wait for the frontend deployment to complete. Copy the frontend URL.

## Step 4: Update Backend CORS

1. Go back to the backend service settings
2. Update the `CLIENT_URL` environment variable with your frontend URL
3. Redeploy

## Step 5: Test

1. Visit your frontend URL
2. Register a new account
3. Create and manage tasks
4. Verify everything works

## Monitoring

- Backend logs: Render Dashboard → Logs
- Check server health: `https://agunwami-server.onrender.com/health`

## Using render.yaml (Optional)

Instead of manual setup, you can use the included `render.yaml`:

1. Ensure `render.yaml` is in your repository root
2. Go to Render Dashboard → New → Blueprint
3. Select your GitHub repository
4. Render will auto-configure services from `render.yaml`

## Troubleshooting

**Frontend can't connect to backend:**
- Check `VITE_API_URL` environment variable
- Ensure backend `CLIENT_URL` includes your frontend domain
- Check browser Network tab for CORS errors

**Database connection fails:**
- Verify `MONGO_URI` is correct
- Check MongoDB Atlas Network Access allows Render IPs
- Ensure database user has correct permissions

**Build fails:**
- Check Render logs for specific errors
- Verify `package.json` scripts are correct
- Ensure all dependencies are listed (not just devDependencies)
