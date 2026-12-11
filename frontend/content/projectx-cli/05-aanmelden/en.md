---
title: Sign-in (OIDC)
description:
    Sign in to your app through Pasport. Add a new Pasport, connect to a Pasport that is already running, or nothing.
---

## The question

After the backend and the database, the CLI asks: **Wil je aanmelden via een OIDC-server (Pasport)?**

| Choice                            | What the CLI does                                                                              |
| --------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Nieuwe OIDC-server (Pasport)**  | puts Pasport in `./pasport`, with its own database, and registers your app right away          |
| **Aansluiten op een OIDC-server** | asks the address, `client_id` and secret of a Pasport (or other OIDC server) that already runs |
| **Niets**                         | no sign-in                                                                                     |

Connecting is only possible with a backend: it does the sign-in. Registering always happens at Pasport; your app only
signs in.

## New OIDC server (Pasport)

The CLI:

1. fetches Pasport (with `gh`, from `DafkeDD/ProjectX-Pasport`) into `./pasport`, as a plain folder in your project;
2. starts its own PostgreSQL in Docker for Pasport (from port 5433, the next free one), with its own user;
3. installs Pasport's backend and frontend, creates the secrets (`npm run setup`), runs the migrations and prepares the
   Playwright test user;
4. registers your app at Pasport, with your project folder's name as `client_id`. The secret is in your app's
   `backend/.env`, never on screen.

Then start Pasport in two extra terminals:

```bash
cd pasport/backend && npm run dev
cd pasport/frontend && npm run dev     # http://localhost:4000
```

You need `gh` (signed in, with access to the repo) and Docker Desktop.

## Connecting to an OIDC server

The CLI asks:

1. **Adres van de OIDC-server (issuer)?** Default `http://localhost:4000`. The CLI checks whether the server answers,
   but carries on if it is not running right now.
2. **Koppelcode van Pasport?** (the link code) Create it in Pasport: sign in as a superadmin, click **Link codes** in
   the dashboard and then **Create link code**. Paste the code (e.g. `PSP-ABCD-EFGH-JKMN-PQRS`) and the CLI links your
   app: Pasport hands out the `client_id` and the secret, and the CLI writes them to `backend/.env`. After that the code
   no longer works. A wrong, used or expired code: the CLI asks again.
3. If you leave the link code empty (or the server does not know link codes), the CLI asks for the **client_id** and the
   **client_secret** as before. The secret may stay empty: fill it in `backend/.env` yourself later. Then register your
   app with Pasport yourself (in `pasport/backend`):

```bash
npm run oidc:client -- add --id my-app --name my-app \
    --redirect http://localhost:3001/api/auth/callback --logout http://localhost:3000/
```

## What your backend gets

| Route                    | What                                                                    |
| ------------------------ | ----------------------------------------------------------------------- |
| `GET /api/auth/login`    | to Pasport to sign in                                                   |
| `GET /api/auth/register` | to Pasport's registration screen                                        |
| `GET /api/auth/callback` | Pasport returns here; the backend checks everything and opens a session |
| `GET /api/auth/logout`   | sign out, also at Pasport                                               |
| `GET /api/auth/me`       | who am I: name, email and practices with role (or 401)                  |

Everything is in `src/auth/oidc.ts`, without extra packages: Authorization Code with PKCE, and the ID token checked with
Pasport's key. CORS allows cookies, so the frontend can call `/api/auth/me` (with `credentials: 'include'`). The
settings are in `backend/.env`:

```bash
OIDC_ISSUER=http://localhost:4000
OIDC_CLIENT_ID=my-app
OIDC_CLIENT_SECRET=...
OIDC_REDIRECT_URI=http://localhost:3001/api/auth/callback
OIDC_AFTER_LOGIN=http://localhost:3000/
```

Sessions live in the backend's memory: after a restart you sign in again, which is instant because Pasport remembers you
for 8 hours. Every route has a test, with a simulated OIDC server: login and register redirect with PKCE, callback
refuses an unknown sign-in, logout clears the session and `/api/auth/me` returns 401 without sign-in.

## One database per practice

If you choose a database and sign-in, every practice (tenant) gets its own database. When you sign in, Pasport passes
along the practices in which you may use the app, each with the name of its database (e.g. `kidicare_janssens`).

- The first time someone from a practice uses the app, the backend creates its database and runs the migrations. For
  that, the app's user (`<name>_app`) may create databases, but never becomes an administrator.
- During a request, `db` automatically uses the database of the signed-in user's practice. Your code simply stays
  `db.query(...)`.
- If you belong to several practices, you work in the first one. Switch with `POST /api/auth/tenant/:id`;
  `/api/auth/me` shows the current practice.
- Without sign-in (and in the tests) it is the regular database from `DATABASE_URL`, the name you chose in the wizard.
- Pasport only passes practices with a licence (or a running demo). Without a licence Pasport does not let you into
  the app, or first shows the screen to request a demo. If you are signed in without a practice anyway (e.g. as
  superadmin), the backend answers `403 no-license`, except for `/api/auth` and `/api/health`.
- `npm run db:migrate` updates the regular database and those of all practices.
- **A demo** (from Pasport): the Next.js app shows at the top how many days of demo are left, with a **Buy a licence**
  button to the Pasport store. After the demo you can still sign in and view everything, but the backend answers
  `403 demo-ended` to anything that adds or changes data, and the app says to buy a licence.
