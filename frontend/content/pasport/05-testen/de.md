---
title: Testen mit Playwright
description: Playwright testet jeden Knopf und jede Funktion von Pasport, auch sichtbar auf deinem Bildschirm.
---

## Starten

Alles auf einmal, aus dem Hauptordner (Backend-Tests, `check:api`, `check:tests` und alle Playwright-Tests, mit einer
Übersicht am Ende):

```bash
npm test
```

Nur die Playwright-Tests:

```bash
cd frontend
npm run test:e2e        # unsichtbar
npm run test:e2e:show   # in einem sichtbaren Browser, langsam genug zum Mitschauen
```

Playwright startet alles selbst auf eigenen Ports, getrennt von `npm run dev`:

| Was                                        | Port  |
| ------------------------------------------ | ----- |
| Frontend                                   | 4100  |
| Backend                                    | 4101  |
| Virtuelle eID (dafke-eid --mock)           | 47821 |
| Demo-App mit Anmeldung über Pasport (OIDC) | 4300  |

## Was getestet wird

1. Die Startseite: die Knöpfe, die Sprache und hell/dunkel.
2. Registrieren mit der virtuellen eID und PIN 1234, mit den Fehlerfällen (Passwörter verschieden, zu kurz).
3. Dieselbe eID ein zweites Mal registrieren: abgelehnt.
4. Anmelden vor der Bestätigung (Passwort und eID): abgelehnt, und die E-Mail erneut senden.
5. Der Bestätigungslink aus dem Test-Postfach, und ein ungültiger Link.
6. Ein falsches Passwort.
7. 2FA einrichten: der QR-Code, zuerst ein falscher Code, dann der richtige, und die 10 Wiederherstellungscodes.
8. Anmelden mit Passwort und Code, mit Passwort und Wiederherstellungscode (der nur einmal funktioniert) und mit eID +
   PIN (zuerst eine falsche PIN).
9. Abmelden, und die Links zwischen den Bildschirmen.
10. Eine andere App (die Demo-App): Anmeldung über Pasport und zurück, direkt drin, wenn Sie bei Pasport schon
    angemeldet sind, Abmelden (auch bei Pasport), und Registrieren geschieht bei Pasport.
11. Das Dashboard: Kopplungscodes erstellen, kopieren und löschen, Apps löschen, Benutzer und Tenants (auch erstellen,
    einladen, sperren und freigeben, und die Einladungsseite), das Suchfeld (Strg K), die Glocke (auch ohne Meldungen),
    Einstellungen, Konto (E-Mail und Passwort mit dem 2FA-Code) und Passwort vergessen (auch wenn der Server ablehnt).
12. Das Aussehen: ein Screenshot der Startseite, der Anmeldung, von Passwort vergessen und dem Dashboard, hell und
    dunkel, auf Computer und Handy (`e2e/visual.spec.ts`). Ändert sich das Aussehen mit Absicht, genehmigen Sie die
    neuen Screenshots mit `npm run test:e2e:update`.

Playwright berechnet den 6-stelligen Code selbst aus dem Schlüssel auf dem Bildschirm, genau wie eine Authenticator-App.

## Der Testbenutzer

Vor den Tests entfernt Playwright alle Testkonten (E-Mail-Adressen auf `.test`), damit die virtuelle eID wieder frei
ist. Nach den Tests stellt `npm run db:seed:test` den Testbenutzer aus `backend/.env` wieder her: E-Mail bestätigt, mit
der virtuellen Karte verknüpft, mit 2FA. Dieses Skript läuft nicht in Produktion.

## Die Backend-Tests

```bash
cd backend
npm test             # Unit: TOTP, Wiederherstellungscodes, Passwörter
npm run test:e2e     # jede Route der API, mit der virtuellen eID
```

Die E2E-Tests sprechen direkt mit der API (Vitest und supertest) und testen auch die Sicherheit: Ein 6-stelliger Code
funktioniert nur einmal, ein POST von einer anderen Website wird abgelehnt (`origin-not-allowed`) und keine Antwort der
API wird zwischengespeichert. Die Testrouten (`/api/dev/...`) gibt es nur mit `PASPORT_DEV_ROUTES=true`, nie in
Produktion.

## Die offiziellen OpenID-Tests

Die [Conformance Suite](https://gitlab.com/openid/conformance-suite) der OpenID Foundation spielt eine App, die sich
über Pasport anmeldet, und prüft, ob Pasport den Standard einhält (Profil Basic OP, 35 Tests). Sie brauchen dafür
Docker:

```bash
node conformance/run.mjs                 # alles: bauen, starten, testen und aufräumen
node conformance/run.mjs --only prompt   # nur die Tests mit "prompt" im Namen
```

Führen Sie sie nicht zusammen mit den Playwright-Tests aus: Sie verwenden dieselben Ports. Auf GitHub laufen sie
automatisch bei jeder Änderung an der Anmeldung anderer Apps. Alle Pflichttests bestehen; was freiwillig ist und Pasport
nicht kann, steht mit dem Grund in `conformance/run.mjs`. Mehr dazu in `conformance/README.md`.

## Pflicht: alles hat einen Test

Jeder Knopf und jeder Endpoint hat einen Test, und das wird geprüft:

```bash
cd frontend && npm run check:tests   # alles, was man anklicken oder ausfüllen kann, hat eine data-testid und einen Test
cd backend && npm run check:api      # jede Route der API wird in einem Test aufgerufen
```

Die Regeln stehen in `frontend/TESTS.md` und `backend/TESTS.md`. Ein Stop-Hook für Claude Code (`.claude/settings.json`)
lässt Claude nicht aufhören, solange eines von beiden fehlschlägt.
