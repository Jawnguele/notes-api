# Notes API

The server for the Notes App. Express and MongoDB, so notes and users survive a restart.

| Method | Path           | What it does                                      | Answers                 |
| ------ | -------------- | ------------------------------------------------- | ----------------------- |
| POST   | /auth/register | Public. Create an account                         | 201, 400, 409           |
| POST   | /auth/login    | Public. Get a token                               | 200, 401                |
| GET    | /auth/me       | Protected. Who am I                               | 200, 401                |
| GET    | /notes         | All notes. `?pinned=true` for pinned only         | 200                     |
| GET    | /notes/:id     | One note                                          | 200, 404                |
| POST   | /notes         | Protected. Add a note. `title` needs 3 characters | 201, 400, 401           |
| PATCH  | /notes/:id     | Protected. Change title, body, pinned or category | 200, 400, 401, 403, 404 |
| PATCH  | /notes/:id/pin | Protected. Flip pinned                            | 200, 400, 401, 403, 404 |
| DELETE | /notes/:id     | Protected. Remove a note                          | 204, 400, 401, 403, 404 |
| GET    | /stats         | Requests counted so far, in total and by method   | 200                     |

## How a request travels

`logger` → `countRequests` → router → `requireAuth` → `findNote` → `checkOwner` (or `validateNote`) → controller → `notFound` → `errorHandler`

```
server.js        sets up and mounts, nothing else
routes/          which path runs which functions
controllers/     what each route does
middleware/      steps shared by routes
models/          the shape of a note and a user
data/            the database connection
```

Run it: `npm install`, copy `.env.example` to `.env` and fill in `JWT_SECRET` and `MONGO_URI` (a free Atlas cluster or a local MongoDB), `npm run dev`, then `npm run smoke` in a second terminal.

## Deployment

Live API: https://notes-api-kzur.onrender.com (free plan: the first request after 15 quiet minutes takes about a minute)

Render web service settings:

| Setting           | Value                                                 |
| ----------------- | ----------------------------------------------------- |
| Root Directory    | leave empty, the API is at the top of this repository |
| Build command     | `npm ci`                                              |
| Start command     | `npm start`                                           |
| Health check path | `/health`                                             |

| Variable     | What to put in it                                                                     |
| ------------ | ------------------------------------------------------------------------------------- |
| `MONGO_URI`  | The Atlas connection string, ending in `/notes-prod`. Never the development database  |
| `JWT_SECRET` | A new one, made with `openssl rand -hex 32`. Not the one from your own computer       |
| `CLIENT_URL` | The Vercel address of the app, with no slash at the end. Separate several with commas |

Render sets `PORT` itself. The code reads it.

Checklist before and after a deploy:

- [ ] `npm start` works locally
- [ ] `git ls-files | grep .env` shows only `.env.example`
- [ ] All three variables are set on Render
- [ ] Atlas Network Access lets Render in
- [ ] `/health` answers `"database": "connected"`
- [ ] `API_URL=<live address> npm run smoke` passes
- [ ] `SEED_EMAIL=... SEED_PASSWORD=... npm run seed`, run once with the production `MONGO_URI`, added the sample data

## Tests

1. Set `MONGO_URI_TEST` in `.env` to a database whose name ends in `-test`, for example `/notes-test`. The tests empty it, and refuse to run on any other name.
2. `npm test`

They cover: Logging in, adding, pinning, listing and deleting notes, every kind of bad input, and that nobody can touch another person's note.

## Code style

`npm run format` tidies the code with Prettier. `npm run lint` looks for mistakes with ESLint. Run both before a commit.
