# docs.dafkedd.be

De documentatie van alle DafkeDD-projecten, op één site. Zelf gebouwd met Next.js, next-intl (NL, FR, EN, DE) en
ProjectX UI, in dezelfde stijl als de ProjectX UI-site.

## Starten

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Een pagina toevoegen

Elk project heeft een map in `content/`, met één map per pagina. Het nummer bepaalt de volgorde in het menu en valt weg
uit de URL:

```
content/
  projects.ts                 de projecten (naam, icoon, omschrijving) in menuvolgorde
  projectx-cli/
    01-installeren/
      nl.md  en.md  fr.md  de.md
```

Bovenaan elk bestand staan titel en omschrijving:

```md
---
title: Installeren
description: Start een nieuw project met één commando.
---
```

Ontbreekt een taal, dan toont de site de Nederlandse versie met een melding. Een nieuw project: voeg het toe in
`content/projects.ts` en maak de map. Zonder pagina's staat het op de startpagina als "Binnenkort".

Schermafbeeldingen staan in `public/screenshots/<project>/` en gebruik je zo:

```md
![Wat je ziet](/screenshots/projectx-cli/resultaat-desktop.png 'Onderschrift')
```

Een afbeelding met `-gsm` in de naam wordt smal en gecentreerd getoond.

## Testen

```bash
npm run test:e2e          # bouwt de site en test elke taal op computer en gsm
npm run test:e2e:update   # neemt de huidige screenshots als nieuwe referentie
```
