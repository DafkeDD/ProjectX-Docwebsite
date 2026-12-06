---
title: Installation
description: Starte ein neues Projekt mit einem Befehl, direkt von GitHub.
---

## Was du brauchst

- **Node.js** 24.7 oder neuer mit npm
- **Git**, weil npx die CLI direkt von GitHub holt

Du musst vorher nichts installieren: npx lädt die CLI herunter, führt sie aus und räumt danach auf.

## Der Befehl

Öffne ein Terminal in dem Ordner, in dem dein Projekt entstehen soll, und tippe:

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI
```

> `--allow-git=all` ist nötig, weil die CLI (noch) nicht auf npm liegt, sondern von GitHub kommt.

## Die Fragen

Die CLI stellt dir diese Fragen:

1. **Frontend**: Next.js oder einfaches HTML
2. **Styling**: einfaches CSS oder Tailwind (neueste Version)
3. **ProjectX UI**: die Komponenten hinzufügen, ja oder nein (nur bei Next.js)
4. **Stil**: eines der Farbthemen von ProjectX UI (DafkeDD, Neutraal, Oceaan, Roos, Bos oder Terra), jedes mit eigenen
   Farben und eigener Schrift
5. **Backend**: NestJS, Node.js mit Express oder kein Backend (siehe [Backend](/projectx-cli/backend))
6. **Datenbank**: mit einem Backend PostgreSQL oder keine, in Docker oder lokal, und der Name der Datenbank (siehe
   [Datenbank](/projectx-cli/database))
7. **Pushen**: zu GitHub oder nicht, und bei GitHub der Name des Repos (siehe [Zu GitHub pushen](/projectx-cli/github))

Danach installiert die CLI alles in einem Durchgang, mit einem einzigen Fortschrittsbalken. Hast du GitHub gewählt,
fragt sie am Ende, ob du jetzt pushen willst.

## Was du immer bekommst

Ohne Frage:

- **Eine Startseite**: eine Karte in der Mitte des Bildschirms, auf der du Sprache, Stil und hell/dunkel wechselst
- **Hell und dunkel**: folgt standardmäßig deinem System, der Knopf merkt sich deine Wahl
- **Vier Sprachen**: NL, FR, EN und DE (mit next-intl bei Next.js)
- **Prettier** mit festen Einstellungen, und **Playwright**, das jede Sprache auf Computer und Handy testet

Am Ende testet die CLI deine neue App selbst: `npm run dev` muss ohne Fehler starten und der Playwright-Test muss
bestehen.
Danach räumt sie auf: Next.js lässt bei diesem Test einen leeren Ordner `cache` zurück, der wieder verschwindet (ein
Ordner mit Inhalt bleibt immer).

## Starten

Deine App liegt im Ordner `frontend`:

```bash
cd frontend
npm run dev
```

Öffne danach [http://localhost:3000](http://localhost:3000). Hast du ein Backend gewählt, starte es in einem zweiten
Terminal (siehe [Backend](/projectx-cli/backend)).

![So sieht deine neue App auf dem Computer aus.](/screenshots/projectx-cli/resultaat-desktop.png 'Deine neue App auf dem Computer')

![Und auf dem Handy.](/screenshots/projectx-cli/resultaat-gsm.png 'Deine neue App auf dem Handy')
