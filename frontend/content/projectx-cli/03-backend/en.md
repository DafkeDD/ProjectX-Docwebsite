---
title: Backend
description: A backend next to your frontend, with NestJS or Node.js with Express, ready to start.
---

## The question

After the frontend questions the CLI asks which backend you want:

- **NestJS**: a full framework with modules, controllers and tests
- **Node.js with Express**: small and without a fixed structure
- **No backend**

The backend goes in the `backend` folder, next to `frontend`. An existing `backend` folder is never overwritten.

## What every backend gets

Always the latest version, in TypeScript, with:

- **Port 3001**, because Next.js uses 3000. Pick another port with `PORT`.
- **CORS** for your frontend on `http://localhost:3000`. Put other addresses in `FRONTEND_URL` (several with commas).
- **`GET /api/health`**, which answers `{ "status": "ok" }`, with tests
- **Prettier** with the same settings as the frontend

At the end the CLI checks the backend: build, lint, the tests and `npm run start:dev` with an answer on `/api/health`.

## NestJS

Made with the official `@nestjs/cli`: ESM, Vitest for the tests and oxlint. The health check lives in
`src/health/health.controller.ts`.

## Node.js with Express

Express with `cors`, in TypeScript. While developing, `tsx watch` runs your code directly; `npm run build` turns it into
JavaScript in `dist`. The app is in `src/app.ts`, the routes in `src/routes/`. Tests with Vitest and supertest.

## Run it

Start the backend in a second terminal, next to your frontend:

```bash
cd backend
npm run start:dev
```

Open [http://localhost:3001/api/health](http://localhost:3001/api/health) to see whether it runs.

## Testing

```bash
npm test             # the tests
npm run test:e2e     # NestJS only: the e2e tests
```
