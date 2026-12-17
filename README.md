# Notes API

The server for the Notes App. Express, no database yet: notes live in an array and reset on restart.

| Method | Path | What it does | Answers |
|---|---|---|---|
| GET | /notes | All notes. `?pinned=true` for pinned only | 200 |
| GET | /notes/:id | One note | 200, 404 |
| POST | /notes | Add a note. `title` needs 3 characters | 201, 400 |
| PATCH | /notes/:id | Change title, body or pinned | 200, 404 |
| DELETE | /notes/:id | Remove a note | 204, 404 |

Run it: `npm install`, `npm run dev`, then `npm run smoke` in a second terminal.
