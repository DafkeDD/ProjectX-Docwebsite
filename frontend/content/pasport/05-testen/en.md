---
title: Testing with Playwright
description: Playwright tests every button and every feature of Pasport, also visible on your screen.
---

## Run

```bash
cd frontend
npm run test:e2e        # invisible
npm run test:e2e:show   # in a visible browser, slow enough to follow along
```

Playwright starts everything itself on ports of its own, separate from `npm run dev`:

| What                                       | Port  |
| ------------------------------------------ | ----- |
| Frontend                                   | 4100  |
| Backend                                    | 4101  |
| Virtual eID (dafke-eid --mock)             | 47821 |
| Demo app signing in through Pasport (OIDC) | 4300  |

## What is tested

1. The home page: the buttons, the language and light/dark.
2. Registering with the virtual eID and PIN 1234, with the error cases (passwords differ, too short).
3. Registering the same eID a second time: refused.
4. Signing in before confirmation (password and eID): refused, and sending the email again.
5. The confirmation link from the test mailbox, and an invalid link.
6. A wrong password.
7. Setting up 2FA: the QR code, a wrong code first, then the right one, and the 10 recovery codes.
8. Signing in with password and code, with password and recovery code (which works only once), and with eID + PIN (a
   wrong PIN first).
9. Signing out, and the links between the screens.
10. Another app (the demo app): signing in through Pasport and back, straight in when you are already signed in at
    Pasport, signing out (also at Pasport), and registering happens at Pasport.

Playwright computes the 6-digit code itself from the key on the screen, just like an authenticator app.

## The test user

Before the tests Playwright removes all test accounts (email addresses ending in `.test`), so the virtual eID is free
again. After the tests `npm run db:seed:test` restores the test user from `backend/.env`: email confirmed, linked to the
virtual card, with 2FA. That script refuses to run in production.

## The backend tests

```bash
cd backend
npm test             # unit: TOTP, recovery codes, passwords
npm run test:e2e     # every API route, with the virtual eID
```

The e2e tests talk to the API directly (Vitest and supertest) and also test the security: a 6-digit code works only
once, a POST from another website is refused (`origin-not-allowed`) and no API response is ever cached. The test routes
(`/api/dev/...`) only exist with `PASPORT_DEV_ROUTES=true` and never in production.

The rule: every new button or feature, in every app, gets a Playwright test.
