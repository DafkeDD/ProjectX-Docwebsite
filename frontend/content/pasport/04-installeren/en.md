---
title: Install and start
description: Run Pasport on your own computer. Database, secrets, backend, frontend and a virtual eID card.
---

## What you need

- Node.js 24.7 or later (for argon2 in `node:crypto`)
- Docker Desktop (for PostgreSQL)
- For a real eID: a card reader and the **dafke-eid** program (see ProjectX-eID). Without a card reader you can use a
  virtual card.

## The first time

```bash
cd backend
npm install
npm run setup          # creates the secrets in backend/.env
npm run db:seed:test   # the test user for Playwright
cd ../frontend
npm install
```

`npm run setup` adds whatever is missing to `backend/.env` and overwrites nothing:

| Key                                                         | What                                                    |
| ----------------------------------------------------------- | ------------------------------------------------------- |
| `TOTP_KEY`                                                  | encrypts the 2FA keys (32 bytes)                        |
| `EID_HMAC_KEY`                                              | for the HMAC of the national register number (32 bytes) |
| `E2E_USER_EMAIL`, `E2E_USER_PASSWORD`, `E2E_TOTP_SECRET`    | the test user (32-character password)                   |
| `EID_TEST_ROOTS=true`                                       | trusts the virtual test card (never in production)      |
| `PASPORT_SMTP_HOST`, `_PORT`, `_USER`, `_PASSWORD`, `_FROM` | empty: fill them in yourself                            |

Secrets are never in the code, only in `backend/.env` (and that file is in `.gitignore`).

## Start

In three terminals:

```bash
cd backend && npm run dev        # database, migrations and the backend on 4001
cd backend && npm run eid:mock   # only without a card reader: virtual card on 47821
cd frontend && npm run dev       # the frontend on http://localhost:4000
```

With the virtual card, start the frontend with `NEXT_PUBLIC_EID_BRIDGE_URL=http://127.0.0.1:47821`. The virtual card
belongs to Jan Pieter Specimen, with PIN 1234.

## Signing in without eID

Already have an account but no card reader at hand? Create a password in the `backend` folder:

```bash
npm run user:password -- you@example.com
```

You get a new, random password of 20 characters. You only see it now: keep it in your password manager. Pasport only
stores the hash. Then you sign in with your email and that password. Pasport always also asks for a code from your
authenticator app, or has you set up 2FA the first time.

No account yet, and you cannot register with an eID (an eID belongs to one account only)? Create an account without eID:

```bash
npm run user:create -- you@example.com --first Jan --last Janssens --practice "My practice"
```

The address is confirmed right away and you are the admin of the practice (without `--practice` it is named after the
domain of your address). Here too you see the password only once, and the first time you set up 2FA. You sign in with
email and password, because no eID is linked to the account.

## Mail

Without `PASPORT_SMTP_HOST` Pasport (outside production only) sends no emails but stores them in the database. You read
them at [http://localhost:4000/dev/mail](http://localhost:4000/dev/mail), with clickable links.

For real emails: a mailbox of its own (e.g. `noreply@...`), always TLS (port 465, or 587 with STARTTLS), and SPF, DKIM
and DMARC set up for your domain. In production Pasport refuses to start without `PASPORT_SMTP_HOST`. The name starts
with `PASPORT_` so that an `SMTP_HOST` of another project on your computer can never make Pasport send mail.

![The test mailbox at /dev/mail, with clickable links.](/screenshots/pasport/testmailbox-en.jpg 'The test mailbox at /dev/mail, with clickable links')

![After clicking the link your email address is confirmed.](/screenshots/pasport/bevestigd-en.jpg 'After clicking the link your email address is confirmed')

## Wiping the database

```bash
cd backend
npm run db:reset
```

Wipes all of Pasport's data: users, practices, sessions, mails, the apps (OIDC) and the token signing key. It then puts
the Playwright test user back, so the tests work again right away. It first asks you to type `WISSEN` (or
`npm run db:reset -- --yes`) and refuses in production. The tables stay, the migrations do not need to run again. Apps
you registered, you register again with `npm run oidc:client -- add ...`.
