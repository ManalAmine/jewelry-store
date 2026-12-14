# Jewelry Store

A full-stack jewelry catalog and product-management app. The frontend is built with React and Vite; the backend is an Express API with local image uploads.

## Project structure

```text
front/project/       React frontend
back/backend/        Express backend
```

## Requirements

- Node.js 20 or newer
- npm

## Local setup

1. Install and start the backend:

   ```bash
   cd back/backend
   npm install
   npm run dev
   ```

2. In a second terminal, install and start the frontend:

   ```bash
   cd front/project
   npm install
   npm run dev
   ```

3. Open the URL printed by Vite (normally `http://localhost:5173`).

The frontend uses `http://localhost:5000` by default. For a deployed API, copy `front/project/.env.example` to `.env` and set `VITE_API_URL`.

## Available commands

Frontend (`front/project`):

- `npm run dev` - start the Vite development server
- `npm run build` - create a production build
- `npm run lint` - run ESLint
- `npm run preview` - preview the production build

Backend (`back/backend`):

- `npm start` - start the API
- `npm run dev` - start the API with automatic restart

## API

The backend exposes CRUD endpoints at `/api/products`. Product data is currently stored in memory, so additions and edits reset whenever the server restarts. Uploaded files are stored locally in `back/backend/uploads` and are intentionally excluded from Git.

## Deployment notes

- Set `PORT` on the backend if your hosting provider does not inject it automatically.
- Set `VITE_API_URL` before building the frontend, using the public backend URL without a trailing slash.
- Persistent production data requires a database and persistent file/object storage.

