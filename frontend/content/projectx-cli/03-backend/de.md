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
- **CORS** für jeden Port auf `localhost`, dein Frontend kann die API also sofort aufrufen. Online gehören die Adressen
  deiner Seite in `FRONTEND_URL` (mehrere mit Kommas).
- **`GET /api/health`**, das `{ "status": "ok" }` antwortet, mit Tests
- **Prettier** mit denselben Einstellungen wie das Frontend
- **Ein Test für jeden Endpoint**, Pflicht: `npm run check:api` (siehe [Testen](#testen))

Am Ende prüft die CLI das Backend: `check:api`, Build, Lint, die Tests und `npm run dev` mit einer Antwort auf
`/api/health`.

## Mit dem Frontend verbunden

Wählst du ein Backend, ruft die Startseite deines Frontends es sofort auf. Unter den Auswahlfeldern steht eine Zeile mit
einem Punkt: grün mit **Backend verbunden**, wenn `/api/health` antwortet, rot mit **Backend nicht erreichbar**, wenn es
nicht läuft. Der Text ist in allen vier Sprachen da.

- **Next.js**: Die API rufst du mit `api()` aus `src/lib/api.ts` auf. Die Adresse steht in `NEXT_PUBLIC_API_URL`
  (Standard `http://localhost:3001`).
- **HTML**: Die API rufst du mit `api()` in `js/main.js` auf. Öffne die Seite mit `npm start` (auf
  `http://localhost:3000`), nicht als Datei, sonst erreicht der Browser die API nicht.

Die Playwright-Tests starten das Backend selbst, auf einem eigenen Port (3300), damit sie nie deinem eigenen
`npm run dev` auf 3001 in die Quere kommen. Sie warten auf „Backend verbunden“, bevor sie Screenshots machen.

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
npm run dev
```

Öffne [http://localhost:3001/api/health](http://localhost:3001/api/health), um zu sehen, ob es läuft.

## Testen

Jeder Endpoint hat einen Test. Das ist keine Wahl, sondern eine Regel, in jedem Backend der CLI (Express und NestJS). In
`./backend` bekommst du:

- `TESTS.md`: die Regeln. Jede Route (Methode und Pfad) wird in einem Test mit Supertest aufgerufen, und der Test prüft
  den Status, den Inhalt und die Datenbank, auch die Fehlerfälle (401, 403, 400, 404);
- den Skill `projectx-api-tests`: Claude liest die Regeln vor jeder Änderung an der API;
- `npm run check:api`: findet alle Routen (NestJS-Controller, Express-Router) und schlägt fehl, wenn eine in keinem Test
  aufgerufen wird. Bei jedem Fehler stehen die Datei, die Zeile und die Route;
- einen Stop-Hook für Claude Code in `.claude/settings.json`: Solange `check:api` fehlschlägt, hört Claude nicht auf,
  sondern schreibt zuerst den Test.

Ein neues Backend besteht sofort: Die CLI führt `check:api` während der Installation aus. Lässt sich eine Route wirklich
nicht testen, schreib `test-ok: <warum>` in einen Kommentar auf der Zeile der Route.

```bash
npm run check:api    # hat jeder Endpoint einen Test?
npm test             # die Tests
npm run test:e2e     # nur bei NestJS: die E2E-Tests
```
