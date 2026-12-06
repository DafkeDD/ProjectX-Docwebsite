---
title: Überblick
description:
    Pasport ist die zentrale Anmeldung von ProjectX. Ein Konto, bestätigt mit deiner eID, für alle deine ProjectX-Apps.
---

## Was ist Pasport?

Pasport ist der Ort, an dem du dich bei allen ProjectX-Apps anmeldest. Du erstellst ein einziges Konto, bestätigt mit
deiner belgischen eID, und meldest dich danach überall mit diesem Konto an.

- **Registrierung mit deiner eID**: Du bestätigst mit eID und PIN, wer du bist, noch bevor du ein Passwort wählst.
- **Immer ein zweiter Schritt**: Die Anmeldung mit Passwort fragt immer auch nach einem Code aus einer Authenticator-App
  (2FA).
- **Oder direkt mit deiner eID**: eID + PIN ist allein schon stark genug, also ist kein Code nötig.
- **Praxen**: Bei der Registrierung legst du deine Praxis an und wirst deren Administrator.
- **In vier Sprachen**: Niederländisch, Englisch, Französisch und Deutsch.

![Die Startseite von Pasport.](/screenshots/pasport/start-de.jpg 'Die Startseite von Pasport')

## Womit ist es gebaut?

Pasport wurde mit der [ProjectX CLI](/projectx-cli/installeren) erstellt:

| Teil      | Was                                                                         |
| --------- | --------------------------------------------------------------------------- |
| Frontend  | Next.js mit Tailwind, next-intl (4 Sprachen) und ProjectX UI (Port 4000)    |
| Backend   | NestJS mit einfachem SQL über `pg`, ohne ORM (Port 4001)                    |
| Datenbank | PostgreSQL 18 in Docker, mit eigenem Benutzer `pasport_app`                 |
| eID       | `@dafkedd/eid`: das Programm dafke-eid auf dem PC liest die Karte           |
| Mail      | nodemailer, immer über TLS                                                  |
| Tests     | Playwright: jeder Knopf und jede Funktion, auch sichtbar auf dem Bildschirm |

Der Browser spricht nur mit dem Frontend: `/api/...` wird an das Backend weitergeleitet. So gehört das Sitzungscookie
Pasport selbst, und die Adresse, die dafke-eid sieht, ist immer die von Pasport.

## Sicher gespeichert

- **Passwörter** mit argon2id (eingebaut in Node.js 24.7 und neuer), nie lesbar.
- **Die Nationalregisternummer** wird nie gespeichert, nur ein HMAC davon (so kann dieselbe eID keine zwei Konten
  anlegen).
- **Der 2FA-Schlüssel** verschlüsselt mit AES-256-GCM.
- **Wiederherstellungscodes** und **Sitzungen** nur als Hash.
- **Zu viele Versuche** (Passwort, Code, eID) sperren eine Viertelstunde.
- **Deine PIN** geht nur an deinen Kartenleser, nie an Pasport.
