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
- **CORS** for every port on `localhost`, so your frontend can call the API right away. Online, put your site's
  addresses in `FRONTEND_URL` (several with commas).
- **`GET /api/health`**, which answers `{ "status": "ok" }`, with tests
- **Prettier** with the same settings as the frontend
- **A test for every endpoint**, required: `npm run check:api` (see [Testing](#testing))

At the end the CLI checks the backend: `check:api`, build, lint, the tests and `npm run dev` with an answer on
`/api/health`.

## Connected to the frontend

When you pick a backend, your frontend's start page calls it right away. Below the controls is a line with a dot: green
with **Backend connected** when `/api/health` answers, red with **Backend not reachable** when it isn't running. The
text is in all four languages.

- **Next.js**: call the API with `api()` from `src/lib/api.ts`. The address is in `NEXT_PUBLIC_API_URL` (default
  `http://localhost:3001`).
- **HTML**: call the API with `api()` in `js/main.js`. Open the site with `npm start` (on `http://localhost:3000`), not
  as a file, or the browser can't reach the API.

The Playwright tests start the backend themselves, on a port of their own (3300), so they never get in the way of your
own `npm run dev` on 3001. They wait for "Backend connected" before taking screenshots.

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
npm run dev
```

Open [http://localhost:3001/api/health](http://localhost:3001/api/health) to see whether it runs.

## Testing

Every endpoint has a test. That is not a choice but a rule, in every backend of the CLI (Express and NestJS). In
`./backend` you get:

- `TESTS.md`: the rules. Every route (method and path) is called in a test with Supertest, and the test checks the
  status, the body and the database, including the error cases (401, 403, 400, 404);
- the skill `projectx-api-tests`: Claude reads the rules before every change to the API;
- `npm run check:api`: finds all routes (NestJS controllers, Express routers) and fails if one is not called in any
  test. Each error shows the file, the line and the route;
- a Stop hook for Claude Code in `.claude/settings.json`: as long as `check:api` fails, Claude does not stop but writes
  the test first.

A new backend passes right away: the CLI runs `check:api` during the installation. If a route really cannot be tested,
put `test-ok: <why>` in a comment on the line of the route.

```bash
npm run check:api    # does every endpoint have a test?
npm test             # the tests
npm run test:e2e     # NestJS only: the e2e tests
```
