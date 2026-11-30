# Movie Database (NestJS + React)

A full-stack movie and TV database in the style of IMDb: browse movies and shows, open actor and genre pages, search, and rate titles. Movie data is pulled from TMDB.

## Stack

| Part | Tech |
|---|---|
| `backend/` | NestJS, TypeORM, PostgreSQL, JWT auth with user roles |
| `frontend/` | React, TypeScript, Vite, Material UI, React Router |

The backend has modules for movies, shows, seasons, episodes, people, genres, ratings, users and auth, plus a TMDB service for importing data.

## Run it locally

You need Node.js and a PostgreSQL database.

**Backend** (http://localhost:3000)

```sh
cd backend
cp .env.example .env   # fill in your database details, a JWT secret and a TMDB API key
npm install
npm run start:dev
```

**Frontend** (http://localhost:5173)

```sh
cd frontend
npm install
npm run dev
```

The frontend calls the backend at `http://localhost:3000` (set in `frontend/src/services/api.js`).

## License

MIT
