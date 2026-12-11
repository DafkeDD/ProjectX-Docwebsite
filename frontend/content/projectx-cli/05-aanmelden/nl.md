---
title: Aanmelden (OIDC)
description:
    Aanmelden via Pasport voor je app. Een nieuwe Pasport erbij, aansluiten op een Pasport die al draait, of niets.
---

## De vraag

Na de backend en de database vraagt de CLI: **Wil je aanmelden via een OIDC-server (Pasport)?**

| Keuze                             | Wat de CLI doet                                                                                    |
| --------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Nieuwe OIDC-server (Pasport)**  | zet Pasport in `./pasport`, met een eigen database, en registreert je app er meteen                |
| **Aansluiten op een OIDC-server** | vraagt het adres en een koppelcode van een Pasport die al draait (of de `client_id` en het geheim) |
| **Niets**                         | geen aanmelden                                                                                     |

Aansluiten kan alleen met een backend: die doet het aanmelden. Registreren gebeurt altijd bij Pasport; je app meldt
alleen aan.

## Nieuwe OIDC-server (Pasport)

De CLI:

1. haalt Pasport op (met `gh`, uit `DafkeDD/ProjectX-Pasport`) in `./pasport`, als gewone map in je project;
2. start voor Pasport een eigen PostgreSQL in Docker (vanaf poort 5433, de volgende vrije), met een eigen gebruiker;
3. installeert de backend en de frontend van Pasport, maakt de geheimen (`npm run setup`), voert de migraties uit en zet
   de testgebruiker voor Playwright klaar;
4. registreert je app bij Pasport, met de naam van je projectmap als `client_id`. Het geheim staat in `backend/.env` van
   je app, en nergens op het scherm.

Daarna start je Pasport in twee extra terminals:

```bash
cd pasport/backend && npm run dev
cd pasport/frontend && npm run dev     # http://localhost:4000
```

Je hebt `gh` nodig (ingelogd, met toegang tot de repo) en Docker Desktop.

## Aansluiten op een OIDC-server

De CLI vraagt:

1. **Adres van de OIDC-server (issuer)?** Standaard `http://localhost:4000`. De CLI kijkt of de server antwoordt, maar
   gaat ook verder als hij nu niet draait.
2. **Koppelcode van Pasport?** Maak de code in Pasport: meld je aan als superadmin en klik in het dashboard op
   **Koppelcodes** en dan **Koppelcode maken**. Plak de code (bv. `PSP-ABCD-EFGH-JKMN-PQRS`) en de CLI koppelt je app:
   Pasport geeft de `client_id` en het geheim, en de CLI zet ze in `backend/.env`. De code werkt daarna niet meer. Een
   foute, gebruikte of verlopen code: de CLI vraagt opnieuw.
3. Laat je de koppelcode leeg (of kent de server geen koppelcodes), dan vraagt de CLI zoals vroeger de **client_id** en
   het **client_secret**. Het geheim mag leeg blijven: vul het later zelf in `backend/.env` in. Registreer je app dan
   zelf bij Pasport (in `pasport/backend`):

```bash
npm run oidc:client -- add --id mijn-app --name mijn-app \
    --redirect http://localhost:3001/api/auth/callback --logout http://localhost:3000/
```

## Wat je backend krijgt

| Route                    | Wat                                                                       |
| ------------------------ | ------------------------------------------------------------------------- |
| `GET /api/auth/login`    | naar Pasport om aan te melden                                             |
| `GET /api/auth/register` | naar het registratiescherm van Pasport                                    |
| `GET /api/auth/callback` | Pasport komt hier terug; de backend controleert alles en maakt een sessie |
| `GET /api/auth/logout`   | afmelden, ook bij Pasport                                                 |
| `GET /api/auth/me`       | wie ben ik: naam, e-mail en praktijken met rol (of 401)                   |

Alles staat in `src/auth/oidc.ts`, zonder extra pakketten: Authorization Code met PKCE, en het ID-token gecontroleerd
met de sleutel van Pasport. CORS laat cookies toe, zodat de frontend `/api/auth/me` kan vragen (met
`credentials: 'include'`). De instellingen staan in `backend/.env`:

```bash
OIDC_ISSUER=http://localhost:4000
OIDC_CLIENT_ID=mijn-app
OIDC_CLIENT_SECRET=...
OIDC_REDIRECT_URI=http://localhost:3001/api/auth/callback
OIDC_AFTER_LOGIN=http://localhost:3000/
```

De sessies staan in het geheugen van de backend: na een herstart meld je opnieuw aan, en dat gaat meteen, want Pasport
onthoudt je 8 uur. Elke route heeft een test, met een nagebootste OIDC-server: login en register sturen door met PKCE,
callback weigert een onbekende aanmelding, logout wist de sessie en `/api/auth/me` geeft zonder aanmelding 401.

## Eén database per praktijk

Kies je een database én aanmelden, dan krijgt elke praktijk (tenant) een eigen database. Pasport geeft bij het
aanmelden de praktijken mee waarin je de app mag gebruiken, elk met de naam van haar database (bv. `kidicare_janssens`).

- De eerste keer dat iemand van een praktijk de app gebruikt, maakt de backend haar database aan en voert hij de
  migraties uit. Daarvoor mag de gebruiker van de app (`<naam>_app`) databases aanmaken, maar geen beheerder worden.
- Tijdens een aanvraag werkt `db` vanzelf met de database van de praktijk van de aangemelde gebruiker. Je code blijft
  dus gewoon `db.query(...)`.
- Zit je in meer praktijken, dan werk je in de eerste. Wisselen kan met `POST /api/auth/tenant/:id`, en
  `/api/auth/me` toont de huidige praktijk.
- Zonder aanmelding (en in de tests) is het de gewone database uit `DATABASE_URL`, de naam die je in de wizard koos.
- Pasport geeft alleen praktijken mee met een licentie (of een lopende demo). Zonder licentie laat Pasport je de app
  niet binnen, of toont het eerst het scherm om een demo aan te vragen. Ben je toch aangemeld zonder praktijk (bv. als
  superadmin), dan geeft de backend `403 no-license`, behalve voor `/api/auth` en `/api/health`.
- `npm run db:migrate` werkt de gewone database én die van alle praktijken bij.
- **Een demo** (van Pasport): de Next.js-app toont bovenaan hoeveel dagen de demo nog loopt, met een knop **Licentie
  kopen** naar de winkel van Pasport. Na de demo kun je nog aanmelden en alles bekijken, maar geeft de backend
  `403 demo-ended` op alles wat iets toevoegt of wijzigt, en zegt de app dat je een licentie moet kopen.
