# ChatHive Production Deployment Guide

This guide details how to deploy ChatHive's separated frontend and backend in production.

---

## 1. Backend Deployment (e.g., Render, Railway, fly.io)

Since the backend uses `socket.io` for real-time messaging, it requires a host that supports persistent connections (WebSockets). Do not deploy the backend to Vercel Serverless.

### Recommended Providers
- [Render](https://render.com/) (Web Service)
- [Railway](https://railway.app/)
- [fly.io](https://fly.io/)
- Any VPS (DigitalOcean, AWS EC2, etc.)

### Backend Configuration Settings
- **Root Directory**: `backend` (or run in root with appropriate path configuration)
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Node Version**: `>= 20.0.0`

### Required Environment Variables

| Variable | Example / Description |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `PORT` | `3000` (or let the host assign one automatically) |
| `MONGO_URI` | `mongodb+srv://...` (Your MongoDB Atlas connection URI) |
| `MY_SECRET_TOKEN` | `your_jwt_secret_token` |
| `CLIENT_URL` | `https://your-frontend.vercel.app` (The URL of your deployed frontend on Vercel) |
| `RESEND_API_KEY` | `re_...` (For emails) |
| `EMAIL_FROM` | `onboarding@resend.dev` |
| `EMAIL_FROM_NAME` | `ChatHive` |
| `CLOUDINARY_CLOUD_NAME`| `your_cloudinary_cloud_name` |
| `CLOUDINARY_API_KEY` | `your_cloudinary_api_key` |
| `CLOUDINARY_API_SECRET`| `your_cloudinary_api_secret` |
| `ARCJET_KEY` | `your_arcjet_key` |
| `ARCJET_ENV` | `production` |

---

## 2. Frontend Deployment (Vercel)

The frontend can be deployed directly to Vercel as a static SPA.

### Steps to Deploy on Vercel
1. Log in to your [Vercel Dashboard](https://vercel.com).
2. Click **Add New** > **Project** and import your ChatHive repository.
3. In the project settings, configure the following:
   - **Framework Preset**: `Vite` (Vercel auto-detects this)
   - **Root Directory**: Click "Edit" and select the `frontend` folder.
4. Expand the **Environment Variables** section and add:
   - `VITE_API_URL`: The production URL of your backend API (e.g., `https://chathive-backend.onrender.com/api`).
   - `VITE_BACKEND_URL`: The production base URL of your backend (e.g., `https://chathive-backend.onrender.com`).
5. Click **Deploy**.

*Note: The configured `vercel.json` file inside the `frontend` folder handles all URL rewrite routing, ensuring React Router routes (like `/login`, `/profile`) reload properly without returning 404 errors.*
