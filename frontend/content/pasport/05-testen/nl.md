---
title: Testen met Playwright
description: Playwright test elke knop en elke functie van Pasport, ook zichtbaar op je scherm.
---

## Starten

Alles in één keer, vanuit de hoofdmap (backend-tests, `check:api`, `check:tests` en alle Playwright-tests, met een
overzicht op het einde):

```bash
npm test
```

Alleen de Playwright-tests:

```bash
cd frontend
npm run test:e2e        # onzichtbaar
npm run test:e2e:show   # in een zichtbare browser, traag genoeg om mee te kijken
```

Playwright start alles zelf op eigen poorten, los van `npm run dev`:

| Wat                                      | Poort |
| ---------------------------------------- | ----- |
| Frontend                                 | 4100  |
| Backend                                  | 4101  |
| Virtuele eID (dafke-eid --mock)          | 47821 |
| Demo-app die via Pasport aanmeldt (OIDC) | 4300  |

## Wat getest wordt

1. De startpagina: de knoppen, de taal en licht/donker.
2. Registreren met de virtuele eID en PIN 1234, met de foutgevallen (wachtwoorden verschillen, te kort).
3. Dezelfde eID een tweede keer registreren: geweigerd.
4. Aanmelden vóór de bevestiging (wachtwoord en eID): geweigerd, en de mail opnieuw sturen.
5. De bevestigingslink uit de testmailbox, en een ongeldige link.
6. Een verkeerd wachtwoord.
7. 2FA instellen: de QR-code, eerst een verkeerde code, dan de juiste, en de 10 herstelcodes.
8. Aanmelden met wachtwoord en code, met wachtwoord en herstelcode (die maar één keer werkt), en met eID + PIN (eerst
   een verkeerde PIN).
9. Afmelden, en de links tussen de schermen.
10. Een andere app (de demo-app): aanmelden via Pasport en terug, meteen binnen als je al bij Pasport aangemeld bent,
    afmelden (ook bij Pasport), en registreren gebeurt bij Pasport.
11. Het dashboard: koppelcodes maken, kopiëren en verwijderen, apps verwijderen, gebruikers en tenants (ook aanmaken,
    uitnodigen, blokkeren en vrijgeven, en de uitnodigingspagina), het zoekveld (Ctrl K), het belletje (ook zonder
    meldingen), instellingen, account (e-mail en wachtwoord met de 2FA-code) en wachtwoord vergeten (ook als de server
    weigert).
12. Het uitzicht: een schermafdruk van de startpagina, aanmelden, wachtwoord vergeten en het dashboard, in licht en
    donker, op desktop en gsm (`e2e/visual.spec.ts`). Verandert het uitzicht met opzet, keur de nieuwe afdrukken dan
    goed met `npm run test:e2e:update`.

Playwright berekent de code van 6 cijfers zelf uit de sleutel op het scherm, net zoals een authenticator-app.

## De testgebruiker

Voor de tests ruimt Playwright alle testaccounts op (e-mailadressen op `.test`), zodat de virtuele eID weer vrij is. Na
de tests zet `npm run db:seed:test` de testgebruiker van `backend/.env` terug: e-mail bevestigd, gekoppeld aan de
virtuele kaart, met 2FA. Dat script weigert in productie.

## De backend-tests

```bash
cd backend
npm test             # unit: TOTP, herstelcodes, wachtwoorden
npm run test:e2e     # elke route van de API, met de virtuele eID
```

De e2e-tests praten rechtstreeks met de API (Vitest en supertest) en testen ook de beveiliging: een code van 6 cijfers
werkt maar één keer, een POST vanaf een andere website wordt geweigerd (`origin-not-allowed`) en geen enkel antwoord van
de API wordt bewaard in een cache. De testroutes (`/api/dev/...`) bestaan alleen met `PASPORT_DEV_ROUTES=true` en nooit
in productie.

## De officiële OpenID-tests

De [conformance suite](https://gitlab.com/openid/conformance-suite) van de OpenID Foundation speelt een app die via
Pasport aanmeldt, en kijkt na of Pasport de standaard volgt (profiel Basic OP, 35 tests). Je hebt er Docker voor nodig:

```bash
node conformance/run.mjs                 # alles: bouwen, starten, testen en opruimen
node conformance/run.mjs --only prompt   # alleen de tests met "prompt" in hun naam
```

Draai ze niet samen met de Playwright-tests: ze gebruiken dezelfde poorten. Op GitHub draaien ze vanzelf bij elke
wijziging aan het aanmelden van andere apps. Alle verplichte tests slagen; wat niet verplicht is en Pasport niet doet,
staat met de reden in `conformance/run.mjs`. Meer uitleg staat in `conformance/README.md`.

## Verplicht: alles heeft een test

Elke knop en elk endpoint heeft een test, en dat wordt gecontroleerd:

```bash
cd frontend && npm run check:tests   # alles wat je kan aanklikken of invullen heeft een data-testid en een test
cd backend && npm run check:api      # elke route van de API wordt in een test aangeroepen
```

De regels staan in `frontend/TESTS.md` en `backend/TESTS.md`. Een Stop-hook voor Claude Code (`.claude/settings.json`)
laat Claude niet stoppen zolang een van beide faalt.
