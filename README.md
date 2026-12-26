# 3W Social App

A modern, full-stack, responsive social media web application built with **React**, **Vite**, **Material UI**, **Node.js**, **Express.js**, **MongoDB**, **JWT Authentication**, and **Cloudinary**.

> **Strictly no Tailwind CSS or Bootstrap.** All UI components are crafted with Material UI (MUI) in a sleek dark-navy theme.

---

## Features

- **User Authentication:** Register, log in (via email or username), persistent JWT sessions, protected frontend and backend routes, and secure `bcryptjs` password hashing.
- **Create Posts:** Publish text-only posts, image posts, or both with live preview, file validation, and upload progress tracking.
- **Image Uploads:** `Multer` multipart handling with `Cloudinary` permanent cloud storage (includes a safe size-capped local data-URL fallback when Cloudinary credentials are omitted during local testing).
- **Public Home Feed & Explore:** View posts from all users sorted newest first (or most liked in Explore), search by caption or `@username`, and paginate smoothly with **Load More**.
- **Likes & Comments:** Like/unlike posts with atomic duplicate prevention (`$addToSet`/`$pull`), clickable **Liked by** usernames list, and embedded comments with author usernames and timestamps.
- **Profiles:** View your own or other users' profiles, post counts, likes received, and edit your own name, bio, and profile picture.
- **Post Authorization:** Users can only delete their own posts (with Cloudinary asset cleanup).
- **Responsive Design:** Left sidebar + feed + community panel on desktop, compact navbar on tablet, and bottom navigation bar on mobile.
- **Database Constraint:** Uses **only two MongoDB collections** (`users` and `posts`). Likes and comments are embedded directly inside `posts`.

---

## Tech Stack

### Frontend
- React.js 19 + Vite
- Material UI (MUI) v6 + MUI Icons + Emotion
- React Router DOM v7
- Axios
- React Context API (Auth & Snackbar notifications)

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JSON Web Tokens (`jsonwebtoken`) + `bcryptjs`
- `multer` + `cloudinary`
- `helmet`, `cors`, `cookie-parser`, `morgan`, `dotenv`

---

## Screenshots

> _Add your screenshots after running or deploying the app:_
- **Landing Page:** `docs/screenshots/landing.png`
- **Home Feed (Desktop):** `docs/screenshots/feed-desktop.png`
- **Create Post:** `docs/screenshots/create-post.png`
- **Profile Page:** `docs/screenshots/profile.png`
- **Mobile View:** `docs/screenshots/feed-mobile.png`

---

## Folder Structure

```text
3W-Social-App/
├── .gitignore
├── README.md
├── frontend/
│   ├── .env.example
│   ├── vercel.json
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── components/
│       │   ├── common/          # AppLogo, UserAvatar, LoadingSpinner, ErrorMessage, EmptyState, PostSkeleton
│       │   ├── BottomNavigation.jsx
│       │   ├── CommentSection.jsx
│       │   ├── CreatePost.jsx
│       │   ├── LikeButton.jsx
│       │   ├── Navbar.jsx
│       │   ├── PostCard.jsx
│       │   ├── PostFeed.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── RightPanel.jsx
│       │   └── Sidebar.jsx
│       ├── context/             # AuthContext, SnackbarContext
│       ├── hooks/               # usePosts
│       ├── layouts/             # MainLayout
│       ├── pages/               # Landing, Register, Login, HomeFeed, Explore, CreatePost, Profile
│       ├── routes/              # AppRoutes
│       ├── services/            # api, authService, postService, userService
│       ├── theme/               # theme.js (dark navy palette)
│       └── utils/               # formatTime.js
└── backend/
    ├── .env.example
    ├── package.json
    └── src/
        ├── app.js
        ├── server.js
        ├── config/              # env.js, db.js, cloudinary.js
        ├── controllers/         # authController, postController, userController, healthController
        ├── middleware/          # authMiddleware, uploadMiddleware, errorHandler, notFound
        ├── models/              # User.js (users), Post.js (posts)
        ├── routes/              # index, authRoutes, postRoutes, userRoutes, healthRoutes
        ├── services/            # imageService, postService
        └── utils/               # ApiError, asyncHandler, token, validators
```

---

## Local Installation & Setup

### Prerequisites
- Node.js 18+ (tested on Node 24)
- MongoDB (local instance or MongoDB Atlas cluster)
- Cloudinary account (optional for local testing, recommended for production)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Update `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/3w_social_app
JWT_SECRET=your_super_secret_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Health check: `GET http://localhost:5000/api/health`

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Update `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Open `http://localhost:5173` in your browser.

---

## API Documentation

### Authentication (`/api/auth`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user (`fullName`, `username`, `email`, `password`, `confirmPassword`) |
| `POST` | `/api/auth/login` | Public | Login with `identifier` (email or username) and `password` |
| `POST` | `/api/auth/logout` | Public | Clear authentication cookie |
| `GET` | `/api/auth/me` | Protected | Get the currently authenticated user |

### Posts (`/api/posts`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/posts` | Public | Paginated public feed (`?page=1&limit=6&search=&sort=newest\|popular`) |
| `GET` | `/api/posts/:id` | Public | Get a single post by ID |
| `GET` | `/api/posts/user/:userId` | Public | Get posts by a user ID or username |
| `POST` | `/api/posts` | Protected | Create post (`multipart/form-data`: `caption?`, `image?`) |
| `DELETE` | `/api/posts/:id` | Protected | Delete own post (author only) |

### Likes & Comments (`/api/posts/:id`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/posts/:id/like` | Protected | Like a post (duplicate-safe via `$addToSet`) |
| `DELETE` | `/api/posts/:id/like` | Protected | Unlike a post |
| `GET` | `/api/posts/:id/comments` | Public | List comments for a post |
| `POST` | `/api/posts/:id/comments` | Protected | Add a comment (`{ text }`) |

### Users (`/api/users`)
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/users` | Public | List/search community members |
| `GET` | `/api/users/:idOrUsername` | Public | Get public profile & post statistics |
| `PATCH` | `/api/users/me` | Protected | Update own `fullName`, `bio`, or profile picture |

---

## Deployment Guide

### 1. Database — MongoDB Atlas
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow network access (`0.0.0.0/0` for Render).
3. Copy your connection string (`mongodb+srv://...`) for `MONGODB_URI`.

### 2. Image Storage — Cloudinary
1. Sign up at [Cloudinary](https://cloudinary.com).
2. Copy your **Cloud Name**, **API Key**, and **API Secret** from the Dashboard.

### 3. Backend — Render
1. Create a new **Web Service** on [Render](https://render.com) connected to your GitHub repo.
2. Set **Root Directory** to `backend`.
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Add environment variables:
   - `NODE_ENV=production`
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN=7d`
   - `CLIENT_URL=https://your-vercel-app.vercel.app`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

### 4. Frontend — Vercel
1. Import the repo in [Vercel](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. Framework preset: **Vite** (`npm run build`, output `dist`).
4. Add environment variable:
   - `VITE_API_URL=https://your-render-service.onrender.com/api`
5. [frontend/vercel.json](frontend/vercel.json) is already included for SPA route rewrites.
