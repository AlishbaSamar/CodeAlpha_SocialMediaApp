# Social Media Backend

## Setup

1. `cd backend`
2. `npm install`
3. copy `.env.example` to `.env` and fill values
4. start MongoDB locally (`mongod` or Docker)
5. `npm run dev`

## API Endpoints

- `POST /api/auth/register` {name,email,password}
- `POST /api/auth/login` {email,password}
- `GET /api/auth/me` (Bearer token)

- `GET /api/users/:id`
- `PUT /api/users/follow/:id`
- `PUT /api/users/unfollow/:id`
- `GET /api/users/search/:query`

- `POST /api/posts` (text, image form-data)
- `GET /api/posts`
- `GET /api/posts/user/:id`
- `PUT /api/posts/like/:id`
- `PUT /api/posts/unlike/:id`
- `POST /api/posts/comment/:id` {text}
- `DELETE /api/posts/:id`

All protected routes require `Authorization: Bearer <token>`.
