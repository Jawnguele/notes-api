# Notes API

The server for the Notes App. Express and MongoDB, so notes and users survive a restart.

| Method | Path | What it does | Answers |
|---|---|---|---|
| POST | /auth/register | Public. Create an account | 201, 400, 409 |
| POST | /auth/login | Public. Get a token | 200, 401 |
| GET | /auth/me | Protected. Who am I | 200, 401 |
| GET | /notes | All notes. `?pinned=true` for pinned only | 200 |
| GET | /notes/:id | One note | 200, 404 |
| POST | /notes | Protected. Add a note. `title` needs 3 characters | 201, 400, 401 |
| PATCH | /notes/:id | Protected. Change title, body, pinned or category | 200, 400, 401, 403, 404 |
| PATCH | /notes/:id/pin | Protected. Flip pinned | 200, 400, 401, 403, 404 |
| DELETE | /notes/:id | Protected. Remove a note | 204, 400, 401, 403, 404 |
| GET | /stats | Requests counted so far, in total and by method | 200 |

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
