---
title: Overview
description:
    Pasport is the central sign-in of ProjectX. One account, confirmed with your eID, for all your ProjectX apps.
---

## What is Pasport?

Pasport is where you sign in to every ProjectX app. You create one account, confirmed with your Belgian eID, and from
then on you sign in everywhere with that account.

- **Register with your eID**: you confirm who you are with your eID and PIN, before you even choose a password.
- **Always a second step**: signing in with a password always asks for a code from an authenticator app (2FA) too.
- **Or straight in with your eID**: eID + PIN is strong enough on its own, so no code is needed.
- **Practices**: when you register you create your practice, and you become its administrator.
- **In four languages**: Dutch, English, French and German.

![The Pasport home page.](/screenshots/pasport/start-en.jpg 'The Pasport home page')

## What is it built with?

Pasport was made with the [ProjectX CLI](/projectx-cli/installeren):

| Part     | What                                                                       |
| -------- | -------------------------------------------------------------------------- |
| Frontend | Next.js with Tailwind, next-intl (4 languages) and ProjectX UI (port 4000) |
| Backend  | NestJS with plain SQL through `pg`, no ORM (port 4001)                     |
| Database | PostgreSQL 18 in Docker, with its own user `pasport_app`                   |
| eID      | `@dafkedd/eid`: the dafke-eid program on the computer reads the card       |
| Mail     | nodemailer, always over TLS                                                |
| Tests    | Playwright: every button and every feature, also visible on your screen    |

The browser only talks to the frontend: `/api/...` is passed on to the backend. That way the session cookie belongs to
Pasport itself, and the address dafke-eid sees is always Pasport's.

## Stored safely

- **Passwords** with argon2id (built into Node.js 24.7 and later), never readable.
- **The national register number** is never stored, only an HMAC of it (so the same eID cannot make two accounts).
- **The 2FA key** encrypted with AES-256-GCM.
- **Recovery codes** and **sessions** only as a hash.
- **Too many attempts** (password, code, eID) block for a quarter of an hour.
- **Your PIN** only goes to your card reader, never to Pasport.
