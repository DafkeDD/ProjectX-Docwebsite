---
title: Installeren
description: Start een nieuw project met één commando, rechtstreeks van GitHub.
---

## Wat je nodig hebt

- **Node.js** (de LTS-versie) met npm
- **Git**, want npx haalt de CLI rechtstreeks van GitHub

Je hoeft niets vooraf te installeren: npx downloadt de CLI, voert hem uit en ruimt hem weer op.

## Het commando

Open een terminal in de map waar je project moet komen en typ:

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI
```

> `--allow-git=all` is nodig omdat de CLI (nog) niet op npm staat maar van GitHub komt.

## De vragen

De CLI stelt je drie vragen:

1. **Frontend**: Next.js of gewone HTML
2. **Opmaak**: plain CSS of Tailwind (de nieuwste versie)
3. **ProjectX UI**: de componenten erbij zetten, ja of nee

Daarnaast krijg je altijd, zonder vraag: next-intl in vier talen (NL, FR, EN, DE), Prettier en Playwright.

## Starten

Je app staat in de map `frontend`:

```bash
cd frontend
npm run dev
```

Open daarna [http://localhost:3000](http://localhost:3000).

![Zo ziet je nieuwe app eruit op de computer.](/screenshots/projectx-cli/resultaat-desktop.png 'Je nieuwe app op de computer')

![En zo op een gsm.](/screenshots/projectx-cli/resultaat-gsm.png 'Je nieuwe app op een gsm')
