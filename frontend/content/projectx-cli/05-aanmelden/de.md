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
2. **client_id van deze app?** Standard: der Name Ihres Projektordners.
3. **client_secret?** Sie dürfen es leer lassen und später in `backend/.env` eintragen.

Registrieren Sie Ihre App danach bei Pasport (in `pasport/backend`); die CLI zeigt den Befehl, z. B.:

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
Pasport merkt sich Sie 8 Stunden lang. Ein Test prüft, dass `/api/auth/me` ohne Anmeldung 401 liefert.
