---
title: Database
description:
    PostgreSQL voor je backend, in Docker of lokaal, met een eigen gebruiker per database en gewone SQL zonder ORM.
---

## De vragen

Koos je een backend, dan vraagt de CLI daarna:

1. **Welke database wil je gebruiken?** Voorlopig **PostgreSQL** (of geen database). Later komen hier andere databases
   bij, zonder dat er iets aan de vraag verandert.
2. **Waar draait de database?**
    - **Docker**: de CLI zet PostgreSQL 18 voor je klaar in een container, met een volume zodat je data blijft. Draait
      er al iets op poort 5432 (bijvoorbeeld een lokale PostgreSQL), dan neemt hij de volgende vrije poort. Docker
      Desktop moet draaien.
    - **Lokaal**: PostgreSQL staat al op je pc of server. De CLI vraagt het adres, de poort, de beheerder en zijn
      wachtwoord, en test meteen de verbinding. Lukt die niet, dan zegt hij waarom ("poort 5432 antwoordt niet: draait
      PostgreSQL?") en vraagt hij opnieuw.
3. **Hoe heet de database?** De naam van je projectmap staat al ingevuld. Kleine letters, cijfers en underscore.

Het wachtwoord van de beheerder wordt alleen gebruikt om de database aan te maken en wordt nergens bewaard.

## Een eigen gebruiker per database

De CLI maakt de database aan, samen met een eigen gebruiker voor je app: de **approle** `<naam>_app`, met een sterk
wachtwoord dat de CLI zelf maakt. Die gebruiker:

- is eigenaar van alleen deze database
- is geen beheerder en mag geen databases of gebruikers aanmaken
- is de enige (naast de beheerders) die met deze database mag verbinden

Je app verbindt alleen met deze gebruiker. De verbinding staat in `backend/.env` als `DATABASE_URL`. Dat bestand staat
in `.gitignore` en komt dus nooit in git; `.env.example` toont hoe het eruitziet, zonder wachtwoorden.

## Gewone SQL, geen ORM

Er is geen ORM. Alleen de driver `pg` maakt de verbinding, en een kleine laag in `backend/src/database/db.ts` maakt het
eenvoudig:

```ts
import { db } from './database/db.js'

const notes = await db.query('SELECT id, title FROM notes ORDER BY created_at DESC')
const note = await db.one('SELECT id, title FROM notes WHERE id = $1', [id])
```

Je schrijft gewone SQL met parameters (`$1`, `$2` ...), dus SQL-injectie is niet mogelijk. Verder: `db.execute` (geeft
het aantal rijen terug), `db.transaction` (alles of niets) en `db.ping` (is de database bereikbaar?).

## Migraties

De tabellen maak je met gewone SQL-bestanden in `backend/migrations/postgres`, op volgorde van hun naam:

```
migrations/postgres/001_notes.sql
migrations/postgres/002_jouw_tabel.sql
```

`npm run db:migrate` voert elk nieuw bestand één keer uit, en onthoudt het in de tabel `schema_migrations`. Je hoeft dat
niet zelf te doen: `npm run dev` migreert eerst (en start bij Docker eerst de database), en start dan de server.

| Script               | Wat het doet                                         |
| -------------------- | ---------------------------------------------------- |
| `npm run dev`        | (database starten,) migreren, dan de server          |
| `npm run db:migrate` | de nieuwe migraties uitvoeren                        |
| `npm run db:up`      | alleen bij Docker: de database starten               |
| `npm run db:down`    | alleen bij Docker: de database stoppen (data blijft) |

## De API-routes

Als voorbeeld krijgt je backend de tabel `notes` met deze routes. Ze zijn in NestJS en Express dezelfde, en de CLI test
ze tegen de echte database.

| Methode | Route            | Wat het doet                                  | Antwoord                                           |
| ------- | ---------------- | --------------------------------------------- | -------------------------------------------------- |
| GET     | `/api/health`    | draait de backend, is de database bereikbaar? | `{ "status": "ok", "database": "ok" }`, anders 503 |
| GET     | `/api/notes`     | alle notities, nieuwste eerst                 | een lijst van notities                             |
| GET     | `/api/notes/:id` | één notitie                                   | de notitie, of 404                                 |
| POST    | `/api/notes`     | een notitie maken met `title` en `body`       | 201 met de notitie, 400 bij een lege titel         |
| PUT     | `/api/notes/:id` | een notitie wijzigen                          | de notitie, 400 bij een lege titel, of 404         |
| DELETE  | `/api/notes/:id` | een notitie verwijderen                       | 204, of 404                                        |

Een notitie ziet er zo uit:

```json
{
    "id": "912e8064-3844-4e6d-b2f4-1c97d3eaf8c1",
    "title": "Hallo",
    "body": "",
    "created_at": "2026-12-06T21:58:38.185Z",
    "updated_at": "2026-12-06T21:58:38.185Z"
}
```

De startpagina van je frontend toont dan **Backend en database verbonden**, of **Database niet bereikbaar** als de
backend draait maar de database niet.
