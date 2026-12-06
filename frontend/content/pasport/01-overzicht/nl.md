---
title: Overzicht
description:
    Pasport is de centrale aanmelding van ProjectX. Eén account, bevestigd met je eID, voor al je ProjectX-apps.
---

## Wat is Pasport?

Pasport is de plek waar je je aanmeldt voor alle ProjectX-apps. Je maakt er één keer een account, bevestigd met je
Belgische eID, en daarna meld je je overal aan met dat account.

- **Registreren met je eID**: je bevestigt wie je bent met je eID en je PIN, nog voor je een wachtwoord kiest.
- **Altijd een tweede stap**: aanmelden met een wachtwoord vraagt altijd ook een code uit een authenticator-app (2FA).
- **Of meteen met je eID**: eID + PIN is op zich al sterk genoeg, dus dan is er geen code nodig.
- **Praktijken**: bij het registreren maak je je praktijk aan, en je wordt er de beheerder van.
- **In vier talen**: Nederlands, Engels, Frans en Duits.

![De startpagina van Pasport.](/screenshots/pasport/start.jpg 'De startpagina van Pasport')

## Waarmee is het gebouwd?

Pasport is gemaakt met de [ProjectX CLI](/projectx-cli/installeren):

| Deel     | Wat                                                                   |
| -------- | --------------------------------------------------------------------- |
| Frontend | Next.js met Tailwind, next-intl (4 talen) en ProjectX UI (poort 4000) |
| Backend  | NestJS met gewone SQL via `pg`, geen ORM (poort 4001)                 |
| Database | PostgreSQL 18 in Docker, met een eigen gebruiker `pasport_app`        |
| eID      | `@dafkedd/eid`: het programma dafke-eid op de pc leest de kaart       |
| Mail     | nodemailer, altijd via TLS                                            |
| Tests    | Playwright: elke knop en elke functie, ook zichtbaar op je scherm     |

De browser spreekt alleen de frontend aan: `/api/...` gaat door naar de backend. Zo is de sessiecookie van Pasport zelf
en is het adres dat dafke-eid ziet altijd dat van Pasport.

## Veilig bewaard

- **Wachtwoorden** met argon2id (ingebouwd in Node.js 24.7 en later), nooit leesbaar.
- **Het rijksregisternummer** wordt nooit bewaard, alleen een HMAC ervan (zo kan dezelfde eID geen twee accounts maken).
- **De 2FA-sleutel** versleuteld met AES-256-GCM.
- **Herstelcodes** en **sessies** alleen als hash.
- **Te veel pogingen** (wachtwoord, code, eID) blokkeren een kwartier.
- **Je PIN** gaat alleen naar je kaartlezer, nooit naar Pasport.
