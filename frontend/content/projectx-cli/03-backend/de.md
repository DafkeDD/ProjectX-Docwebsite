---
title: Backend
description: Ein NestJS-Backend neben deinem Frontend, startbereit.
---

## Die Frage

Nach den Fragen zum Frontend fragt die CLI, welches Backend du willst: **NestJS** oder **kein Backend**. Das Backend
kommt in den Ordner `backend`, neben `frontend`. Ein bestehender Ordner `backend` wird nie überschrieben.

## NestJS

Die CLI installiert immer die neueste Version von NestJS, in TypeScript, und fügt hinzu:

- **Port 3001**, weil Next.js 3000 nutzt. Einen anderen Port wählst du mit `PORT`.
- **CORS** für dein Frontend auf `http://localhost:3000`. Andere Adressen gehören in `FRONTEND_URL` (mehrere mit
  Kommas).
- **`GET /api/health`**, das `{ "status": "ok" }` antwortet, mit einem Unit- und einem E2E-Test
- **Prettier** mit denselben Einstellungen wie das Frontend

Am Ende prüft die CLI das Backend: Build, Lint, die Tests und `npm run start:dev` mit einer Antwort auf `/api/health`.

## Starten

Starte das Backend in einem zweiten Terminal, neben deinem Frontend:

```bash
cd backend
npm run start:dev
```

Öffne [http://localhost:3001/api/health](http://localhost:3001/api/health), um zu sehen, ob es läuft.

## Testen

```bash
npm test             # Unit-Tests
npm run test:e2e     # E2E-Tests
```
