---
title: Backend
description: Een NestJS-backend naast je frontend, klaar om te starten.
---

## De vraag

Na de vragen over de frontend vraagt de CLI welke backend je wilt: **NestJS** of **geen backend**. De backend komt in de
map `backend`, naast `frontend`. Een bestaande map `backend` wordt nooit overschreven.

## NestJS

De CLI installeert altijd de nieuwste versie van NestJS, in TypeScript, en zet er dit bij:

- **Poort 3001**, want Next.js gebruikt 3000. Een andere poort kies je met `PORT`.
- **CORS** voor je frontend op `http://localhost:3000`. Andere adressen zet je in `FRONTEND_URL` (meerdere met komma's).
- **`GET /api/health`**, dat `{ "status": "ok" }` antwoordt, met een unit- en een e2e-test
- **Prettier** met dezelfde instellingen als de frontend

Op het einde controleert de CLI de backend: build, lint, de tests en `npm run start:dev` met een antwoord op
`/api/health`.

## Starten

Start de backend in een tweede terminal, naast je frontend:

```bash
cd backend
npm run start:dev
```

Open [http://localhost:3001/api/health](http://localhost:3001/api/health) om te zien of hij draait.

## Testen

```bash
npm test             # unit-tests
npm run test:e2e     # e2e-tests
```
