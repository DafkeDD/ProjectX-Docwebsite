---
title: Backend
description: A NestJS backend next to your frontend, ready to start.
---

## The question

After the frontend questions the CLI asks which backend you want: **NestJS** or **no backend**. The backend goes in the
`backend` folder, next to `frontend`. An existing `backend` folder is never overwritten.

## NestJS

The CLI always installs the latest version of NestJS, in TypeScript, and adds:

- **Port 3001**, because Next.js uses 3000. Pick another port with `PORT`.
- **CORS** for your frontend on `http://localhost:3000`. Put other addresses in `FRONTEND_URL` (several with commas).
- **`GET /api/health`**, which answers `{ "status": "ok" }`, with a unit test and an e2e test
- **Prettier** with the same settings as the frontend

At the end the CLI checks the backend: build, lint, the tests and `npm run start:dev` with an answer on `/api/health`.

## Run it

Start the backend in a second terminal, next to your frontend:

```bash
cd backend
npm run start:dev
```

Open [http://localhost:3001/api/health](http://localhost:3001/api/health) to see whether it runs.

## Testing

```bash
npm test             # unit tests
npm run test:e2e     # e2e tests
```
