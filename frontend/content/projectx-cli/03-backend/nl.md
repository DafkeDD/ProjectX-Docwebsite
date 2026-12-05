---
title: Backend
description: Een backend naast je frontend, met NestJS of Node.js met Express, klaar om te starten.
---

## De vraag

Na de vragen over de frontend vraagt de CLI welke backend je wilt:

- **NestJS**: een volledig framework met modules, controllers en tests
- **Node.js met Express**: klein en zonder vaste structuur
- **Geen backend**

De backend komt in de map `backend`, naast `frontend`. Een bestaande map `backend` wordt nooit overschreven.

## Wat elke backend krijgt

Altijd de nieuwste versie, in TypeScript, met:

- **Poort 3001**, want Next.js gebruikt 3000. Een andere poort kies je met `PORT`.
- **CORS** voor elke poort op `localhost`, dus je frontend kan de API meteen aanspreken. Online zet je de adressen van
  je site in `FRONTEND_URL` (meerdere met komma's).
- **`GET /api/health`**, dat `{ "status": "ok" }` antwoordt, met tests
- **Prettier** met dezelfde instellingen als de frontend

Op het einde controleert de CLI de backend: build, lint, de tests en `npm run dev` met een antwoord op `/api/health`.

## Gekoppeld aan de frontend

Kies je een backend, dan spreekt de startpagina van je frontend hem meteen aan. Onder de keuzes staat een regel met een
bolletje: groen met **Backend verbonden** als `/api/health` antwoordt, rood met **Backend niet bereikbaar** als hij niet
draait. De tekst staat in de vier talen.

- **Next.js**: de API roep je aan met `api()` uit `src/lib/api.ts`. Het adres staat in `NEXT_PUBLIC_API_URL` (standaard
  `http://localhost:3001`).
- **HTML**: de API roep je aan met `api()` in `js/main.js`. Open de site via `npm start` (op `http://localhost:3000`),
  niet als bestand, anders kan de browser de API niet bereiken.

De Playwright-tests starten de backend zelf mee, op een eigen poort (3300), zodat ze nooit in de weg zitten van je eigen
`npm run dev` op 3001. Ze wachten op "Backend verbonden" voor ze screenshots nemen.

## NestJS

Gemaakt met de officiële `@nestjs/cli`: ESM, Vitest voor de tests en oxlint. De health-check staat in
`src/health/health.controller.ts`.

## Node.js met Express

Express met `cors`, in TypeScript. Tijdens het ontwikkelen draait `tsx watch` je code rechtstreeks, `npm run build`
maakt er JavaScript van in `dist`. De app staat in `src/app.ts`, de routes in `src/routes/`. Tests met Vitest en
supertest.

## Starten

Start de backend in een tweede terminal, naast je frontend:

```bash
cd backend
npm run dev
```

Open [http://localhost:3001/api/health](http://localhost:3001/api/health) om te zien of hij draait.

## Testen

```bash
npm test             # de tests
npm run test:e2e     # alleen bij NestJS: de e2e-tests
```
