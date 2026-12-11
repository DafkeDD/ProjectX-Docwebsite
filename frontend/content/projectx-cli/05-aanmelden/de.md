---
title: Anmeldung (OIDC)
description: Anmeldung bei Ihrer App über Pasport. Ein neues Pasport, Anschluss an ein laufendes Pasport oder nichts.
---

## Die Frage

Nach dem Backend und der Datenbank fragt die CLI: **Wil je aanmelden via een OIDC-server (Pasport)?**

| Auswahl                           | Was die CLI tut                                                                                      |
| --------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Nieuwe OIDC-server (Pasport)**  | legt Pasport in `./pasport` an, mit eigener Datenbank, und registriert Ihre App sofort               |
| **Aansluiten op een OIDC-server** | fragt Adresse, `client_id` und Geheimnis eines bereits laufenden Pasport (oder anderen OIDC-Servers) |
| **Niets**                         | keine Anmeldung                                                                                      |

Anschließen geht nur mit einem Backend: Es übernimmt die Anmeldung. Registriert wird immer bei Pasport; Ihre App meldet
nur an.

## Neuer OIDC-Server (Pasport)

Die CLI:

1. holt Pasport (mit `gh`, aus `DafkeDD/ProjectX-Pasport`) nach `./pasport`, als normalen Ordner in Ihrem Projekt;
2. startet für Pasport ein eigenes PostgreSQL in Docker (ab Port 5433, der nächste freie), mit eigenem Benutzer;
3. installiert Backend und Frontend von Pasport, erstellt die Geheimnisse (`npm run setup`), führt die Migrationen aus
   und legt den Playwright-Testbenutzer an;
4. registriert Ihre App bei Pasport, mit dem Namen Ihres Projektordners als `client_id`. Das Geheimnis steht in
   `backend/.env` Ihrer App, nie auf dem Bildschirm.

Starten Sie Pasport danach in zwei zusätzlichen Terminals:

```bash
cd pasport/backend && npm run dev
cd pasport/frontend && npm run dev     # http://localhost:4000
```

Sie brauchen `gh` (angemeldet, mit Zugriff auf das Repo) und Docker Desktop.

## Anschluss an einen OIDC-Server

Die CLI fragt:

1. **Adres van de OIDC-server (issuer)?** Standard `http://localhost:4000`. Die CLI prüft, ob der Server antwortet,
   macht aber auch weiter, wenn er gerade nicht läuft.
2. **Koppelcode van Pasport?** (der Verknüpfungscode) Erstellen Sie ihn in Pasport: Melden Sie sich als Superadmin an,
   klicken Sie im Dashboard auf **Verknüpfungscodes** und dann auf **Verknüpfungscode erstellen**. Fügen Sie den Code
   ein (z. B. `PSP-ABCD-EFGH-JKMN-PQRS`), und die CLI verknüpft Ihre App: Pasport vergibt die `client_id` und das
   Geheimnis, und die CLI schreibt sie in `backend/.env`. Danach funktioniert der Code nicht mehr. Ein falscher,
   benutzter oder abgelaufener Code: Die CLI fragt erneut.
3. Lassen Sie den Code leer (oder kennt der Server keine Verknüpfungscodes), fragt die CLI wie bisher nach der
   **client_id** und dem **client_secret**. Das Geheimnis darf leer bleiben: Tragen Sie es später selbst in
   `backend/.env` ein. Registrieren Sie Ihre App dann selbst bei Pasport (in `pasport/backend`):

```bash
npm run oidc:client -- add --id meine-app --name meine-app \
    --redirect http://localhost:3001/api/auth/callback --logout http://localhost:3000/
```

## Was Ihr Backend bekommt

| Route                    | Was                                                                            |
| ------------------------ | ------------------------------------------------------------------------------ |
| `GET /api/auth/login`    | zu Pasport, um sich anzumelden                                                 |
| `GET /api/auth/register` | zum Registrierungsbildschirm von Pasport                                       |
| `GET /api/auth/callback` | Pasport kehrt hierher zurück; das Backend prüft alles und startet eine Sitzung |
| `GET /api/auth/logout`   | abmelden, auch bei Pasport                                                     |
| `GET /api/auth/me`       | wer bin ich: Name, E-Mail und Praxen mit Rolle (oder 401)                      |

Alles steht in `src/auth/oidc.ts`, ohne zusätzliche Pakete: Authorization Code mit PKCE, und das ID-Token wird mit dem
Schlüssel von Pasport geprüft. CORS erlaubt Cookies, damit das Frontend `/api/auth/me` abfragen kann (mit
`credentials: 'include'`). Die Einstellungen stehen in `backend/.env`:

```bash
OIDC_ISSUER=http://localhost:4000
OIDC_CLIENT_ID=meine-app
OIDC_CLIENT_SECRET=...
OIDC_REDIRECT_URI=http://localhost:3001/api/auth/callback
OIDC_AFTER_LOGIN=http://localhost:3000/
```

Die Sitzungen liegen im Speicher des Backends: Nach einem Neustart melden Sie sich erneut an, und das geht sofort, denn
Pasport merkt sich Sie 8 Stunden lang. Jede Route hat einen Test, mit einem nachgebildeten OIDC-Server: login und
register leiten mit PKCE weiter, callback lehnt eine unbekannte Anmeldung ab, logout löscht die Sitzung und
`/api/auth/me` liefert ohne Anmeldung 401.

## Eine Datenbank pro Praxis

Wählen Sie eine Datenbank und die Anmeldung, dann erhält jede Praxis (Tenant) eine eigene Datenbank. Bei der Anmeldung
übergibt Pasport die Praxen, in denen Sie die App nutzen dürfen, jeweils mit dem Namen ihrer Datenbank
(z. B. `kidicare_janssens`).

- Wenn jemand aus einer Praxis die App zum ersten Mal nutzt, erstellt das Backend deren Datenbank und führt die
  Migrationen aus. Dafür darf der Benutzer der App (`<name>_app`) Datenbanken anlegen, wird aber nie Administrator.
- Während einer Anfrage arbeitet `db` automatisch mit der Datenbank der Praxis des angemeldeten Benutzers. Ihr Code
  bleibt also einfach `db.query(...)`.
- Gehören Sie zu mehreren Praxen, arbeiten Sie in der ersten. Wechseln Sie mit `POST /api/auth/tenant/:id`;
  `/api/auth/me` zeigt die aktuelle Praxis.
- Ohne Anmeldung (und in den Tests) ist es die normale Datenbank aus `DATABASE_URL`, der Name aus dem Assistenten.
- Pasport übergibt nur Praxen mit einer Lizenz (oder einer laufenden Demo). Ohne Lizenz lässt Pasport Sie nicht in die
  App, oder zeigt zuerst den Bildschirm, um eine Demo anzufordern. Sind Sie trotzdem ohne Praxis angemeldet (z. B. als
  Superadmin), antwortet das Backend mit `403 no-license`, außer für `/api/auth` und `/api/health`.
- `npm run db:migrate` aktualisiert die normale Datenbank und die aller Praxen.
- **Eine Demo** (von Pasport): Die Next.js-App zeigt oben, wie viele Tage die Demo noch läuft, mit einer Schaltfläche
  **Lizenz kaufen** zum Shop von Pasport. Nach der Demo können Sie sich noch anmelden und alles ansehen, aber das
  Backend antwortet mit `403 demo-ended` auf alles, was etwas hinzufügt oder ändert, und die App bittet Sie, eine Lizenz
  zu kaufen.
