---
title: Backend
description: Un backend NestJS à côté de votre frontend, prêt à démarrer.
---

## La question

Après les questions sur le frontend, le CLI demande quel backend vous voulez : **NestJS** ou **pas de backend**. Le
backend se trouve dans le dossier `backend`, à côté de `frontend`. Un dossier `backend` existant n'est jamais écrasé.

## NestJS

Le CLI installe toujours la dernière version de NestJS, en TypeScript, et ajoute :

- **Le port 3001**, car Next.js utilise 3000. Choisissez un autre port avec `PORT`.
- **CORS** pour votre frontend sur `http://localhost:3000`. Mettez d'autres adresses dans `FRONTEND_URL` (plusieurs,
  séparées par des virgules).
- **`GET /api/health`**, qui répond `{ "status": "ok" }`, avec un test unitaire et un test e2e
- **Prettier** avec les mêmes réglages que le frontend

À la fin, le CLI vérifie le backend : build, lint, les tests et `npm run start:dev` avec une réponse sur `/api/health`.

## Démarrer

Démarrez le backend dans un deuxième terminal, à côté de votre frontend :

```bash
cd backend
npm run start:dev
```

Ouvrez [http://localhost:3001/api/health](http://localhost:3001/api/health) pour voir s'il tourne.

## Tester

```bash
npm test             # tests unitaires
npm run test:e2e     # tests e2e
```
