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
3. **Stil**: eines der Farbthemen von ProjectX UI (DafkeDD, Neutraal, Oceaan, Roos, Bos oder Terra), jedes mit eigenen
   Farben und eigener Schrift
4. **Backend**: NestJS, Node.js mit Express oder kein Backend (siehe [Backend](/projectx-cli/backend))
5. **Datenbank**: mit einem Backend PostgreSQL oder keine, in Docker oder lokal, und der Name der Datenbank (siehe
   [Datenbank](/projectx-cli/database))
6. **Terraform**: wo Sie deployen möchten (Docker, Google Cloud, AWS oder Azure), oder nicht (siehe [Terraform](/projectx-cli/terraform))
7. **Pushen**: zu GitHub oder nicht, und bei GitHub der Name des Repos (siehe [Zu GitHub pushen](/projectx-cli/github))

Danach installiert die CLI alles in einem Durchgang, mit einem einzigen Fortschrittsbalken. Hast du GitHub gewählt,
fragt sie am Ende, ob du jetzt pushen willst.

## Was du immer bekommst

Ohne Frage:

- **ProjectX UI** (bei Next.js, immer): alle Komponenten in `src/components/ui`, und jede Seite im selben Rahmen wie
  Pasport: links eine Seitenleiste (mit dem Hamburger-Knopf einklappbar), oben das Suchfeld (Strg K) und die Glocke mit
  den Benachrichtigungen und rechts das Konto mit den **Einstellungen** (hell/dunkel, Stil und Sprache). Siehe
  [Dasselbe Design in jeder App](/projectx-cli/stijl)
- **Eine Startseite**: bei HTML eine Karte in der Mitte des Bildschirms, auf der du Sprache, Stil und hell/dunkel
  wechselst
- **Hell und dunkel**: folgt standardmäßig deinem System, der Knopf merkt sich deine Wahl
- **Vier Sprachen**: NL, FR, EN und DE (mit next-intl bei Next.js)
- **Prettier** mit festen Einstellungen, und **Playwright**, das jede Sprache auf Computer und Handy testet

Am Ende testet die CLI deine neue App selbst: `npm run dev` muss ohne Fehler starten und der Playwright-Test muss
bestehen. Danach räumt sie auf: Next.js lässt bei diesem Test einen leeren Ordner `cache` zurück, der wieder
verschwindet (ein Ordner mit Inhalt bleibt immer).

## Jeder Knopf hat einen Test

Das ist keine Wahl, sondern eine Regel, in jedem Projekt der CLI (Next.js und HTML): Alles, was du in der App anklicken
oder ausfüllen kannst, hat einen Playwright-Test. In `./frontend` bekommst du:

- `TESTS.md`: die Regeln. Jeder Knopf, Link, jedes Feld, jede Auswahl und jeder Menüpunkt bekommt eine `data-testid`,
  und ein Test in `e2e/` klickt ihn an oder füllt ihn aus und prüft, was passiert, auch die Fehlerfälle, auf Computer
  und Handy;
- den Skill `projectx-tests`: Claude liest die Regeln vor jeder Änderung am Bildschirm;
- `npm run check:tests`: schlägt fehl, wenn etwas keine `data-testid` hat oder eine `data-testid` in keinem Test
  vorkommt. Bei jedem Fehler stehen die Datei und die Zeile;
- einen Stop-Hook für Claude Code in `.claude/settings.json`: Solange `check:tests` fehlschlägt, hört Claude nicht auf,
  sondern schreibt zuerst den Test.

Eine neue App besteht sofort: Die CLI führt `check:tests` vor dem Selbsttest aus. `check:tests` prüft, ob ein Test
existiert; ob er besteht, siehst du mit `npm run test:e2e`. Lässt sich etwas wirklich nicht testen, schreib
`test-ok: <warum>` in einen Kommentar im Element.

```bash
npm run check:tests
npm run test:e2e
```

Willst du zuschauen, während die Tests laufen, starte sie mit einem sichtbaren Browser:

```bash
npx playwright test --headed --project=desktop
```

## Alles auf einmal testen

Im Hauptordner deines Projekts testet ein Befehl alles: zuerst das Backend (`check:api`, Build und die Tests), dann das
Frontend (`check:tests`, `check:design` und die Playwright-Tests). Ein Fehler stoppt den Rest nicht; am Ende siehst du
pro Schritt, ob er bestanden hat, und der Befehl schlägt fehl, wenn etwas rot ist.

```bash
npm test               # alles
npm test -- backend    # nur das Backend
npm test -- frontend   # nur das Frontend
```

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
