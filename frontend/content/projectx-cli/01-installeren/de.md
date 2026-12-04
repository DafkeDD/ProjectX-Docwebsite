---
title: Installation
description: Starte ein neues Projekt mit einem Befehl, direkt von GitHub.
---

## Was du brauchst

- **Node.js** (die LTS-Version) mit npm
- **Git**, weil npx die CLI direkt von GitHub holt

Du musst vorher nichts installieren: npx lädt die CLI herunter, führt sie aus und räumt danach auf.

## Der Befehl

Öffne ein Terminal in dem Ordner, in dem dein Projekt entstehen soll, und tippe:

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI
```

> `--allow-git=all` ist nötig, weil die CLI (noch) nicht auf npm liegt, sondern von GitHub kommt.

## Die Fragen

Die CLI stellt dir drei Fragen:

1. **Frontend**: Next.js oder einfaches HTML
2. **Styling**: einfaches CSS oder Tailwind (neueste Version)
3. **ProjectX UI**: die Komponenten hinzufügen, ja oder nein

Immer dabei, ohne Frage: next-intl in vier Sprachen (NL, FR, EN, DE), Prettier und Playwright.

## Starten

Deine App liegt im Ordner `frontend`:

```bash
cd frontend
npm run dev
```

Öffne danach [http://localhost:3000](http://localhost:3000).

![So sieht deine neue App auf dem Computer aus.](/screenshots/projectx-cli/resultaat-desktop.png 'Deine neue App auf dem Computer')

![Und auf dem Handy.](/screenshots/projectx-cli/resultaat-gsm.png 'Deine neue App auf dem Handy')
