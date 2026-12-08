---
title: Installeren
description: Start een nieuw project met één commando, rechtstreeks van GitHub.
---

## Wat je nodig hebt

- **Node.js** 24.7 of nieuwer met npm
- **Git**, want npx haalt de CLI rechtstreeks van GitHub

Je hoeft niets vooraf te installeren: npx downloadt de CLI, voert hem uit en ruimt hem weer op.

## Het commando

Open een terminal in de map waar je project moet komen en typ:

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI
```

> `--allow-git=all` is nodig omdat de CLI (nog) niet op npm staat maar van GitHub komt.

## De vragen

De CLI stelt je deze vragen:

1. **Frontend**: Next.js of gewone HTML
2. **Opmaak**: plain CSS of Tailwind (de nieuwste versie)
3. **Stijl**: een van de kleurthema's van ProjectX UI (DafkeDD, Neutraal, Oceaan, Roos, Bos of Terra), elk met eigen
   kleuren en lettertype
4. **Backend**: NestJS, Node.js met Express of geen backend (zie [Backend](/projectx-cli/backend))
5. **Database**: met een backend PostgreSQL of geen, in Docker of lokaal, en de naam van de database (zie
   [Database](/projectx-cli/database))
6. **Pushen**: naar GitHub of niet, en bij GitHub de naam van de repo (zie [Pushen naar GitHub](/projectx-cli/github))

Daarna installeert de CLI alles in één keer, met één voortgangsbalk. Koos je GitHub, dan vraagt hij op het einde nog of
je nu wilt pushen.

## Wat je altijd krijgt

Zonder dat je erom vraagt:

- **ProjectX UI** (bij Next.js, altijd): alle componenten in `src/components/ui`, en elke pagina in dezelfde schil
  als Pasport: links een zijbalk (in te klappen met de hamburgerknop), boven het zoekveld (Ctrl K) en het belletje met de meldingen en rechts het
  account met **Instellingen** (licht/donker, de stijl en de taal). Zie [Hetzelfde design in elke app](/projectx-cli/stijl)
- **Een startpagina**: bij HTML één kaart in het midden van het scherm, waar je de taal, de stijl en licht/donker
  wisselt
- **Licht en donker**: volgt standaard je systeem, de knop onthoudt je keuze
- **Vier talen**: NL, FR, EN en DE (met next-intl bij Next.js)
- **Prettier** met vaste instellingen, en **Playwright** dat elke taal test op computer en gsm

Op het einde test de CLI je nieuwe app zelf: `npm run dev` moet zonder fouten starten en de Playwright-test moet slagen.
Daarna ruimt hij op: Next.js laat bij die test een lege map `cache` achter, die verdwijnt weer (een map met
inhoud blijft altijd staan).

## Starten

Je app staat in de map `frontend`:

```bash
cd frontend
npm run dev
```

Open daarna [http://localhost:3000](http://localhost:3000). Koos je een backend, start die dan in een tweede terminal
(zie [Backend](/projectx-cli/backend)).

![Zo ziet je nieuwe app eruit op de computer.](/screenshots/projectx-cli/resultaat-desktop.png 'Je nieuwe app op de computer')

![En zo op een gsm.](/screenshots/projectx-cli/resultaat-gsm.png 'Je nieuwe app op een gsm')
