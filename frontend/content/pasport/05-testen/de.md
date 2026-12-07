---
title: Testen mit Playwright
description: Playwright testet jeden Knopf und jede Funktion von Pasport, auch sichtbar auf deinem Bildschirm.
---

## Starten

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

Die Regel: Jeder neue Knopf und jede neue Funktion, in jeder App, bekommt einen Playwright-Test.
