---
title: Testing with Playwright
description: Playwright tests every button and every feature of Pasport, also visible on your screen.
---

## Run

Everything at once, from the root folder (backend tests, `check:api`, `check:tests` and all Playwright tests, with a
summary at the end):

```bash
npm test
```

Only the Playwright tests:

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
11. The dashboard: creating, copying and deleting link codes, deleting apps, users and tenants (including creating,
    inviting, blocking and unblocking, and the invitation page), the search field (Ctrl K), the bell (also without
    notifications), settings, account (email and password with the 2FA code) and forgot password (also when the server
    refuses).
12. The look: a screenshot of the start page, sign-in, forgot password and the dashboard, in light and dark, on desktop
    and phone (`e2e/visual.spec.ts`). If the look changes on purpose, approve the new screenshots with
    `npm run test:e2e:update`.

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

## The official OpenID tests

The [conformance suite](https://gitlab.com/openid/conformance-suite) of the OpenID Foundation plays an app that signs in
through Pasport, and checks whether Pasport follows the standard (Basic OP profile, 35 tests). You need Docker for it:

```bash
node conformance/run.mjs                 # everything: build, start, test and clean up
node conformance/run.mjs --only prompt   # only the tests with "prompt" in their name
```

Do not run them together with the Playwright tests: they use the same ports. On GitHub they run automatically on every
change to how other apps sign in. All required tests pass; what is optional and not supported by Pasport is listed with
the reason in `conformance/run.mjs`. Read more in `conformance/README.md`.

## Required: everything has a test

Every button and every endpoint has a test, and that is checked:

```bash
cd frontend && npm run check:tests   # everything you can click or fill in has a data-testid and a test
cd backend && npm run check:api      # every API route is called in a test
```

The rules are in `frontend/TESTS.md` and `backend/TESTS.md`. A Stop hook for Claude Code (`.claude/settings.json`) does
not let Claude stop as long as either one fails.
