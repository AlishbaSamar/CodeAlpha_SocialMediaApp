# Social Media Platform (Full Stack)

## Project Structure

- `backend/` - Express API with MongoDB (Mongoose)
- `frontend/` - React + Vite + Tailwind UI

## Quick Start

### Backend
1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill in values.
4. Start Mongo: `mongod` or use Docker.
5. `npm run dev` (server on `http://localhost:5000`)

### Frontend
1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env` with `VITE_API_URL=http://localhost:5000/api`
4. `npm run dev` (app on `http://localhost:5173`)

## Features

- Register / Login JWT auth
- Protected feed and profile routes
- Create text/image posts
- Like/unlike posts
- Add comments on posts
- Follow/unfollow users
- Search users
- Profile page with posts
- Responsive Tailwind UI

## Notes

- Backend serves uploaded images under `/uploads`.
- Implemented minimal local image uploads (can be extended to Cloudinary using env vars).
