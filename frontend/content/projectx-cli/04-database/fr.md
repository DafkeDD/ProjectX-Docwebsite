---
title: Base de données
description:
    PostgreSQL pour votre backend, dans Docker ou en local, avec un utilisateur propre par base de données et du SQL
    simple sans ORM.
---

## Les questions

Si vous avez choisi un backend, le CLI demande ensuite :

1. **Quelle base de données voulez-vous utiliser ?** Pour l'instant **PostgreSQL** (ou aucune base de données). D'autres
   bases de données viendront s'ajouter ici plus tard, sans que la question change.
2. **Où tourne la base de données ?**
    - **Docker** : le CLI prépare PostgreSQL 18 dans un conteneur, avec un volume pour que vos données restent. Si
      quelque chose tourne déjà sur le port 5432 (par exemple un PostgreSQL local), il prend le port libre suivant.
      Docker Desktop doit tourner.
    - **Local** : PostgreSQL est déjà sur votre PC ou serveur. Le CLI demande l'adresse, le port, l'administrateur et
      son mot de passe, et teste tout de suite la connexion. Si elle échoue, il dit pourquoi (« le port 5432 ne répond
      pas : PostgreSQL tourne-t-il ? ») et redemande.
3. **Comment s'appelle la base de données ?** Le nom de votre dossier de projet est déjà rempli. Lettres minuscules,
   chiffres et underscore.

Le mot de passe de l'administrateur sert uniquement à créer la base de données et n'est enregistré nulle part.

## Un utilisateur propre par base de données

Le CLI crée la base de données avec un utilisateur propre pour votre application : le **rôle applicatif** `<nom>_app`,
avec un mot de passe fort que le CLI génère. Cet utilisateur :

- est propriétaire de cette base de données uniquement
- n'est pas administrateur et ne peut pas créer de bases de données ni d'utilisateurs
- est le seul (avec les administrateurs) autorisé à se connecter à cette base de données

Votre application se connecte uniquement avec cet utilisateur. La connexion se trouve dans `backend/.env` sous
`DATABASE_URL`. Ce fichier est dans `.gitignore` et n'arrive donc jamais dans git ; `.env.example` montre à quoi il
ressemble, sans mots de passe.

## Du SQL simple, pas d'ORM

Il n'y a pas d'ORM. Seul le driver `pg` établit la connexion, et une petite couche dans `backend/src/database/db.ts`
rend le tout simple :

```ts
import { db } from './database/db.js'

const notes = await db.query('SELECT id, title FROM notes ORDER BY created_at DESC')
const note = await db.one('SELECT id, title FROM notes WHERE id = $1', [id])
```

Vous écrivez du SQL simple avec des paramètres (`$1`, `$2` ...), l'injection SQL n'est donc pas possible. Il y a aussi
`db.execute` (renvoie le nombre de lignes), `db.transaction` (tout ou rien) et `db.ping` (la base de données est-elle
joignable ?).

## Migrations

Vous créez les tables avec de simples fichiers SQL dans `backend/migrations/postgres`, dans l'ordre de leur nom :

```
migrations/postgres/001_notes.sql
migrations/postgres/002_votre_table.sql
```

`npm run db:migrate` exécute chaque nouveau fichier une seule fois et le retient dans la table `schema_migrations`. Vous
n'avez pas à le faire vous-même : `npm run dev` migre d'abord (et avec Docker démarre d'abord la base de données), puis
démarre le serveur.

| Script               | Ce qu'il fait                                                        |
| -------------------- | -------------------------------------------------------------------- |
| `npm run dev`        | (démarrer la base de données,) migrer, puis le serveur               |
| `npm run db:migrate` | exécuter les nouvelles migrations                                    |
| `npm run db:up`      | Docker uniquement : démarrer la base de données                      |
| `npm run db:down`    | Docker uniquement : arrêter la base de données (les données restent) |

## Les routes de l'API

Comme exemple, votre backend reçoit la table `notes` avec ces routes. Elles sont identiques dans NestJS et Express, et
le CLI les teste sur la vraie base de données.

| Méthode | Route            | Ce qu'elle fait                                      | Réponse                                           |
| ------- | ---------------- | ---------------------------------------------------- | ------------------------------------------------- |
| GET     | `/api/health`    | le backend tourne-t-il, la base est-elle joignable ? | `{ "status": "ok", "database": "ok" }`, sinon 503 |
| GET     | `/api/notes`     | toutes les notes, les plus récentes d'abord          | une liste de notes                                |
| GET     | `/api/notes/:id` | une note                                             | la note, ou 404                                   |
| POST    | `/api/notes`     | créer une note avec `title` et `body`                | 201 avec la note, 400 pour un titre vide          |
| PUT     | `/api/notes/:id` | modifier une note                                    | la note, 400 pour un titre vide, ou 404           |
| DELETE  | `/api/notes/:id` | supprimer une note                                   | 204, ou 404                                       |

Une note ressemble à ceci :

```json
{
    "id": "912e8064-3844-4e6d-b2f4-1c97d3eaf8c1",
    "title": "Bonjour",
    "body": "",
    "created_at": "2026-12-06T21:58:38.185Z",
    "updated_at": "2026-12-06T21:58:38.185Z"
}
```

La page d'accueil de votre frontend affiche alors **Backend et base de données connectés**, ou **Base de données
injoignable** quand le backend tourne mais pas la base de données.
