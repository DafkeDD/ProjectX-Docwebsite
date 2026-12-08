---
title: Backend
description: Un backend à côté de votre frontend, avec NestJS ou Node.js avec Express, prêt à démarrer.
---

## La question

Après les questions sur le frontend, le CLI demande quel backend vous voulez :

- **NestJS** : un framework complet avec modules, contrôleurs et tests
- **Node.js avec Express** : léger et sans structure imposée
- **Pas de backend**

Le backend se trouve dans le dossier `backend`, à côté de `frontend`. Un dossier `backend` existant n'est jamais écrasé.

## Ce que chaque backend reçoit

Toujours la dernière version, en TypeScript, avec :

- **Le port 3001**, car Next.js utilise 3000. Choisissez un autre port avec `PORT`.
- **CORS** pour chaque port sur `localhost`, votre frontend peut donc appeler l'API tout de suite. En ligne, mettez les
  adresses de votre site dans `FRONTEND_URL` (plusieurs, séparées par des virgules).
- **`GET /api/health`**, qui répond `{ "status": "ok" }`, avec des tests
- **Prettier** avec les mêmes réglages que le frontend
- **Un test pour chaque endpoint**, obligatoire : `npm run check:api` (voir [Tester](#tester))

À la fin, le CLI vérifie le backend : `check:api`, build, lint, les tests et `npm run dev` avec une réponse sur
`/api/health`.

## Relié au frontend

Si vous choisissez un backend, la page d'accueil de votre frontend l'appelle tout de suite. Sous les choix, une ligne
avec un point : vert avec **Backend connecté** quand `/api/health` répond, rouge avec **Backend injoignable** quand il
ne tourne pas. Le texte existe dans les quatre langues.

- **Next.js** : appelez l'API avec `api()` de `src/lib/api.ts`. L'adresse est dans `NEXT_PUBLIC_API_URL` (par défaut
  `http://localhost:3001`).
- **HTML** : appelez l'API avec `api()` dans `js/main.js`. Ouvrez le site avec `npm start` (sur
  `http://localhost:3000`), pas comme fichier, sinon le navigateur ne peut pas joindre l'API.

Les tests Playwright démarrent le backend eux-mêmes, sur leur propre port (3300), pour ne jamais gêner votre
`npm run dev` sur 3001. Ils attendent « Backend connecté » avant les captures d'écran.

## NestJS

Créé avec le `@nestjs/cli` officiel : ESM, Vitest pour les tests et oxlint. Le contrôle de santé se trouve dans
`src/health/health.controller.ts`.

## Node.js avec Express

Express avec `cors`, en TypeScript. Pendant le développement, `tsx watch` exécute votre code directement ;
`npm run build` le transforme en JavaScript dans `dist`. L'application est dans `src/app.ts`, les routes dans
`src/routes/`. Tests avec Vitest et supertest.

## Démarrer

Démarrez le backend dans un deuxième terminal, à côté de votre frontend :

```bash
cd backend
npm run dev
```

Ouvrez [http://localhost:3001/api/health](http://localhost:3001/api/health) pour voir s'il tourne.

## Tester

Chaque endpoint a un test. Ce n'est pas un choix mais une règle, dans chaque backend du CLI (Express et NestJS). Dans
`./backend`, vous recevez :

- `TESTS.md` : les règles. Chaque route (méthode et chemin) est appelée dans un test avec Supertest, et le test vérifie
  le statut, le contenu et la base de données, y compris les cas d'erreur (401, 403, 400, 404) ;
- le skill `projectx-api-tests` : Claude lit les règles avant chaque modification de l'API ;
- `npm run check:api` : trouve toutes les routes (contrôleurs NestJS, routeurs Express) et échoue si l'une d'elles n'est
  appelée dans aucun test. Chaque erreur indique le fichier, la ligne et la route ;
- un Stop hook pour Claude Code dans `.claude/settings.json` : tant que `check:api` échoue, Claude ne s'arrête pas et
  écrit d'abord le test.

Un nouveau backend réussit tout de suite : le CLI exécute `check:api` pendant l'installation. Si une route ne peut
vraiment pas être testée, mettez `test-ok: <pourquoi>` dans un commentaire sur la ligne de la route.

```bash
npm run check:api    # chaque endpoint a-t-il un test ?
npm test             # les tests
npm run test:e2e     # NestJS uniquement : les tests e2e
```
