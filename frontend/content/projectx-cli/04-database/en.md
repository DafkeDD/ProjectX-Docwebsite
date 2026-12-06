---
title: Database
description:
    PostgreSQL for your backend, in Docker or local, with its own user per database and plain SQL without an ORM.
---

## The questions

If you chose a backend, the CLI then asks:

1. **Which database do you want to use?** For now **PostgreSQL** (or no database). Other databases will be added here
   later, without the question changing.
2. **Where does the database run?**
    - **Docker**: the CLI sets up PostgreSQL 18 in a container, with a volume so your data stays. If something already
      runs on port 5432 (for example a local PostgreSQL), it takes the next free port. Docker Desktop must be running.
    - **Local**: PostgreSQL is already on your PC or server. The CLI asks for the address, the port, the admin user and
      their password, and tests the connection right away. If it fails, it tells you why ("port 5432 does not answer: is
      PostgreSQL running?") and asks again.
3. **What is the database called?** The name of your project folder is filled in. Lowercase letters, digits and
   underscore.

The admin password is only used to create the database and is never stored.

## Its own user per database

The CLI creates the database together with a user of its own for your app: the **app role** `<name>_app`, with a strong
password the CLI generates. That user:

- owns only this database
- is not an admin and cannot create databases or users
- is the only one (besides admins) allowed to connect to this database

Your app only connects as this user. The connection is in `backend/.env` as `DATABASE_URL`. That file is in
`.gitignore`, so it never ends up in git; `.env.example` shows what it looks like, without passwords.

## Plain SQL, no ORM

There is no ORM. Only the `pg` driver makes the connection, and a small layer in `backend/src/database/db.ts` keeps it
simple:

```ts
import { db } from './database/db.js'

const notes = await db.query('SELECT id, title FROM notes ORDER BY created_at DESC')
const note = await db.one('SELECT id, title FROM notes WHERE id = $1', [id])
```

You write plain SQL with parameters (`$1`, `$2` ...), so SQL injection is not possible. There is also `db.execute`
(returns the number of rows), `db.transaction` (all or nothing) and `db.ping` (is the database reachable?).

## Migrations

You create tables with plain SQL files in `backend/migrations/postgres`, in order of their name:

```
migrations/postgres/001_notes.sql
migrations/postgres/002_your_table.sql
```

`npm run db:migrate` runs each new file once and remembers it in the `schema_migrations` table. You don't have to do
that yourself: `npm run dev` migrates first (and with Docker starts the database first), then starts the server.

| Script               | What it does                                   |
| -------------------- | ---------------------------------------------- |
| `npm run dev`        | (start the database,) migrate, then the server |
| `npm run db:migrate` | run the new migrations                         |
| `npm run db:up`      | Docker only: start the database                |
| `npm run db:down`    | Docker only: stop the database (data stays)    |

## The API routes

As an example your backend gets the `notes` table with these routes. They are the same in NestJS and Express, and the
CLI tests them against the real database.

| Method | Route            | What it does                                | Response                                              |
| ------ | ---------------- | ------------------------------------------- | ----------------------------------------------------- |
| GET    | `/api/health`    | is the backend running, is the database up? | `{ "status": "ok", "database": "ok" }`, otherwise 503 |
| GET    | `/api/notes`     | all notes, newest first                     | a list of notes                                       |
| GET    | `/api/notes/:id` | one note                                    | the note, or 404                                      |
| POST   | `/api/notes`     | create a note with `title` and `body`       | 201 with the note, 400 for an empty title             |
| PUT    | `/api/notes/:id` | change a note                               | the note, 400 for an empty title, or 404              |
| DELETE | `/api/notes/:id` | delete a note                               | 204, or 404                                           |

A note looks like this:

```json
{
    "id": "912e8064-3844-4e6d-b2f4-1c97d3eaf8c1",
    "title": "Hello",
    "body": "",
    "created_at": "2026-12-06T21:58:38.185Z",
    "updated_at": "2026-12-06T21:58:38.185Z"
}
```

The start page of your frontend then shows **Backend and database connected**, or **Database not reachable** when the
backend runs but the database does not.
