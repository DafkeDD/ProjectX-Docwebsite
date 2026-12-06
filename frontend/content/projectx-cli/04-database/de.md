---
title: Datenbank
description:
    PostgreSQL für dein Backend, in Docker oder lokal, mit einem eigenen Benutzer pro Datenbank und einfachem SQL ohne
    ORM.
---

## Die Fragen

Hast du ein Backend gewählt, fragt die CLI danach:

1. **Welche Datenbank möchtest du verwenden?** Vorerst **PostgreSQL** (oder keine Datenbank). Andere Datenbanken kommen
   hier später dazu, ohne dass sich die Frage ändert.
2. **Wo läuft die Datenbank?**
    - **Docker**: Die CLI richtet PostgreSQL 18 in einem Container ein, mit einem Volume, damit deine Daten bleiben.
      Läuft auf Port 5432 schon etwas (zum Beispiel ein lokales PostgreSQL), nimmt sie den nächsten freien Port. Docker
      Desktop muss laufen.
    - **Lokal**: PostgreSQL ist schon auf deinem PC oder Server. Die CLI fragt nach Adresse, Port, Administrator und
      dessen Passwort und testet sofort die Verbindung. Klappt sie nicht, sagt sie warum („Port 5432 antwortet nicht:
      läuft PostgreSQL?“) und fragt erneut.
3. **Wie heißt die Datenbank?** Der Name deines Projektordners ist schon eingetragen. Kleinbuchstaben, Ziffern und
   Unterstrich.

Das Passwort des Administrators wird nur zum Anlegen der Datenbank verwendet und nirgends gespeichert.

## Ein eigener Benutzer pro Datenbank

Die CLI legt die Datenbank zusammen mit einem eigenen Benutzer für deine App an: der **App-Rolle** `<name>_app`, mit
einem starken Passwort, das die CLI selbst erzeugt. Dieser Benutzer:

- besitzt nur diese Datenbank
- ist kein Administrator und darf keine Datenbanken oder Benutzer anlegen
- ist der Einzige (neben den Administratoren), der sich mit dieser Datenbank verbinden darf

Deine App verbindet sich nur mit diesem Benutzer. Die Verbindung steht in `backend/.env` als `DATABASE_URL`. Diese Datei
steht in `.gitignore` und landet daher nie in git; `.env.example` zeigt, wie sie aussieht, ohne Passwörter.

## Einfaches SQL, kein ORM

Es gibt kein ORM. Nur der Treiber `pg` stellt die Verbindung her, und eine kleine Schicht in
`backend/src/database/db.ts` macht es einfach:

```ts
import { db } from './database/db.js'

const notes = await db.query('SELECT id, title FROM notes ORDER BY created_at DESC')
const note = await db.one('SELECT id, title FROM notes WHERE id = $1', [id])
```

Du schreibst einfaches SQL mit Parametern (`$1`, `$2` ...), SQL-Injection ist also nicht möglich. Außerdem gibt es
`db.execute` (gibt die Anzahl Zeilen zurück), `db.transaction` (alles oder nichts) und `db.ping` (ist die Datenbank
erreichbar?).

## Migrationen

Tabellen legst du mit einfachen SQL-Dateien in `backend/migrations/postgres` an, in der Reihenfolge ihres Namens:

```
migrations/postgres/001_notes.sql
migrations/postgres/002_deine_tabelle.sql
```

`npm run db:migrate` führt jede neue Datei einmal aus und merkt sie sich in der Tabelle `schema_migrations`. Das musst
du nicht selbst tun: `npm run dev` migriert zuerst (und startet bei Docker zuerst die Datenbank) und startet dann den
Server.

| Skript               | Was es tut                                            |
| -------------------- | ----------------------------------------------------- |
| `npm run dev`        | (Datenbank starten,) migrieren, dann der Server       |
| `npm run db:migrate` | die neuen Migrationen ausführen                       |
| `npm run db:up`      | nur bei Docker: die Datenbank starten                 |
| `npm run db:down`    | nur bei Docker: die Datenbank stoppen (Daten bleiben) |

## Die API-Routen

Als Beispiel bekommt dein Backend die Tabelle `notes` mit diesen Routen. Sie sind in NestJS und Express gleich, und die
CLI testet sie gegen die echte Datenbank.

| Methode | Route            | Was sie tut                                      | Antwort                                           |
| ------- | ---------------- | ------------------------------------------------ | ------------------------------------------------- |
| GET     | `/api/health`    | läuft das Backend, ist die Datenbank erreichbar? | `{ "status": "ok", "database": "ok" }`, sonst 503 |
| GET     | `/api/notes`     | alle Notizen, die neuesten zuerst                | eine Liste von Notizen                            |
| GET     | `/api/notes/:id` | eine Notiz                                       | die Notiz, oder 404                               |
| POST    | `/api/notes`     | eine Notiz mit `title` und `body` anlegen        | 201 mit der Notiz, 400 bei leerem Titel           |
| PUT     | `/api/notes/:id` | eine Notiz ändern                                | die Notiz, 400 bei leerem Titel, oder 404         |
| DELETE  | `/api/notes/:id` | eine Notiz löschen                               | 204, oder 404                                     |

Eine Notiz sieht so aus:

```json
{
    "id": "912e8064-3844-4e6d-b2f4-1c97d3eaf8c1",
    "title": "Hallo",
    "body": "",
    "created_at": "2026-12-06T21:58:38.185Z",
    "updated_at": "2026-12-06T21:58:38.185Z"
}
```

Die Startseite deines Frontends zeigt dann **Backend und Datenbank verbunden**, oder **Datenbank nicht erreichbar**,
wenn das Backend läuft, die Datenbank aber nicht.
