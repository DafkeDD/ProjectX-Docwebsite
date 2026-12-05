---
title: Backend
description: Ein Backend neben deinem Frontend, mit NestJS oder Node.js mit Express, startbereit.
---

## Die Frage

Nach den Fragen zum Frontend fragt die CLI, welches Backend du willst:

- **NestJS**: ein vollständiges Framework mit Modulen, Controllern und Tests
- **Node.js mit Express**: klein und ohne feste Struktur
- **Kein Backend**

Das Backend kommt in den Ordner `backend`, neben `frontend`. Ein bestehender Ordner `backend` wird nie überschrieben.

## Was jedes Backend bekommt

Immer die neueste Version, in TypeScript, mit:

- **Port 3001**, weil Next.js 3000 nutzt. Einen anderen Port wählst du mit `PORT`.
- **CORS** für dein Frontend auf `http://localhost:3000`. Andere Adressen gehören in `FRONTEND_URL` (mehrere mit
  Kommas).
- **`GET /api/health`**, das `{ "status": "ok" }` antwortet, mit Tests
- **Prettier** mit denselben Einstellungen wie das Frontend

Am Ende prüft die CLI das Backend: Build, Lint, die Tests und `npm run start:dev` mit einer Antwort auf `/api/health`.

## NestJS

Erstellt mit der offiziellen `@nestjs/cli`: ESM, Vitest für die Tests und oxlint. Der Health-Check liegt in
`src/health/health.controller.ts`.

## Node.js mit Express

Express mit `cors`, in TypeScript. Beim Entwickeln führt `tsx watch` deinen Code direkt aus; `npm run build` macht
daraus JavaScript in `dist`. Die App liegt in `src/app.ts`, die Routen in `src/routes/`. Tests mit Vitest und supertest.

## Starten

Starte das Backend in einem zweiten Terminal, neben deinem Frontend:

```bash
cd backend
npm run start:dev
```

Öffne [http://localhost:3001/api/health](http://localhost:3001/api/health), um zu sehen, ob es läuft.

## Testen

```bash
npm test             # die Tests
npm run test:e2e     # nur bei NestJS: die E2E-Tests
```
