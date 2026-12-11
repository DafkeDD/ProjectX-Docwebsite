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

## In Docker (Terraform)

Starting locally stays as above. To run Pasport entirely in containers, on your PC or on a server, everything is ready
in the `terraform/` folder: PostgreSQL, the backend and the frontend in one Docker network.

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars   # fill in your mail server
terraform init
terraform apply
```

Pasport then runs on [http://localhost:8090](http://localhost:8090), with its own database (separate from the one of
`npm run dev`). Only the frontend is reachable: it forwards `/api`, `/oidc` and `/.well-known` to the backend.

- Terraform creates the database password and the keys (`TOTP_KEY`, `EID_HMAC_KEY`) itself. They are stored in
  `terraform.tfstate`, not in git.
- **Online on a server** (e.g. a Linux VPS): install Docker on the server (`curl -fsSL https://get.docker.com | sh`),
  point an A record of your domain to the server, and set `docker_host = "ssh://you@server"` and
  `domain = "pasport.example.com"` in `terraform.tfvars`. `terraform apply` on your PC builds everything on the server,
  and Caddy adds https with a free Let's Encrypt certificate. Only ports 80 and 443 need to be open on the server.
- In containers Pasport runs in production mode: it does not start without a mail server.
- Remove everything: `terraform destroy` (the database too).
- Just the images, without Terraform: `docker build -f backend/Dockerfile .` and `docker build -f frontend/Dockerfile .`
  from the root folder.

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
