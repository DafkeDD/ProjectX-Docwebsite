---
title: Stil wechseln
description: Wähle einen anderen Stil auf der Seite oder ändere den Standardstil deines Projekts mit einem Befehl.
---

## Auf der Seite

Bei Next.js wählst du den Stil in den **Einstellungen** (oben rechts), bei HTML in der Auswahlliste auf der Startseite.
Es gibt sechs Stile: DafkeDD, Neutraal, Oceaan, Roos, Bos und Terra. Wählst du einen anderen Stil, ändern sich Farben
und Schrift sofort. Der Browser merkt sich deine Wahl, auch nach dem Neuladen.

## Der Standardstil deines Projekts

Der Stil, den du bei der Installation gewählt hast, ist der Standard: Ihn sieht, wer die Seite zum ersten Mal öffnet.
Für einen anderen Standard musst du nicht neu installieren. Tippe im Ordner deines Projekts (oder in `frontend` selbst):

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI stijl dafkedd
```

Ohne Namen wählst du den Stil aus einer Liste. `theme` funktioniert auch, statt `stijl`.

Die CLI ändert den Standardstil in den Dateien, die sie erstellt hat, und formatiert sie mit Prettier. Danach:

- Erneuere die Screenshots des Playwright-Tests mit `npm run test:e2e:update`
- Bei HTML mit Tailwind: `npm run build`

> Der Browser zeigt sofort den neuen Stil. Eine Wahl auf der Seite gilt nur, solange der Stil aus der CLI gleich bleibt:
> Auch ein neues Projekt auf demselben Port beginnt mit dem Stil, den du in der CLI gewählt hast.

## Dasselbe Design in jeder App

Bei Next.js ist ProjectX UI verpflichtend (die CLI fragt nicht mehr), und damit auch das ProjectX-Design: Jede App sieht
gleich aus, wie Pasport. Jede Seite steht im selben Rahmen (`frontend/src/components/app`):

- links eine **Seitenleiste** mit den Seiten aus `src/lib/nav.ts`; der **Hamburger-Knopf** klappt sie auf die Symbole
  ein (der Browser merkt es sich; der Name einer Seite erscheint dann in der Akzentfarbe), auf dem Smartphone ist sie
  ein Menü;
- oben in der Mitte das **Suchfeld** (auch mit Strg K oder ⌘K): Es findet jede Seite aus `src/lib/nav.ts`, eigene
  Ergebnisse fügen Sie in `src/components/app/search-field.tsx` hinzu;
- oben die kleine **Glocke** (die aus ProjectX UI, mit einem roten Punkt) mit den Benachrichtigungen (Ihre eigenen
  Benachrichtigungen verbinden Sie in `src/lib/notifications.ts`);
- rechts das **Konto**: mit einem Backend, das die Anmeldung kennt, Ihr Name und Ihre E-Mail neben Ihrem Avatar, mit
  Abmelden im Menü, und immer die **Einstellungen** mit Darstellung (hell, dunkel oder System), Stil und Sprache in
  einem Fenster.

Der Inhalt ist höchstens 1400 px breit.

Eine neue Seite bekommt eine Zeile in `src/lib/nav.ts`, mit ihrem Namen in den vier Sprachen. Außerdem legt die CLI in
Ihrem Projekt an:

- `frontend/DESIGN.md`: den Design-Leitfaden mit den Regeln. Nur Komponenten und Symbole von ProjectX UI, Farben nur aus
  den Tokens (`var(--accent)`, `bg-accent`, `text-text-2`), keine eigene Schriftart, hell und dunkel, Desktop und
  Smartphone, und jeder Text in den vier Sprachen;
- den Skill `projectx-design`: Claude liest den Leitfaden vor jeder Änderung am Bildschirm;
- `npm run check:design` in `./frontend`: schlägt fehl bei einer anderen Komponentenbibliothek oder Symbolsammlung,
  einer festen Farbe (Hex, RGB, HSL), einer Tailwind-Farbe wie `bg-blue-500` oder `text-white`, einer eigenen
  Schriftart, einem Text, der nicht in allen vier Sprachen steht, einer Seite außerhalb des Rahmens oder einer eigenen
  Seiten- oder Kopfleiste. Bei jedem Fehler steht, was Sie stattdessen tun;
- einen Stop-Hook für Claude Code in `.claude/settings.json`: Solange `check:design` fehlschlägt, hört Claude nicht auf,
  sondern behebt es zuerst.

Eine neue App besteht sofort: Die CLI führt `check:design` nach der Installation aus. Geht etwas wirklich nicht anders
(z. B. die Farbe einer Marke in einem Logo), setzen Sie `design-ok: <warum>` in einen Kommentar in derselben Zeile.

### In einem bestehenden Projekt

In einem bestehenden Projekt (Next.js mit ProjectX UI) fügen Sie das Design mit einem Befehl im Projektordner hinzu:

```bash
projectx design
```

Das legt `DESIGN.md`, den Skill, `npm run check:design` und den Stop-Hook an und führt die Prüfung sofort aus: Sie
sehen, was noch nicht passt. Ein erneuter Aufruf bringt Leitfaden, Skill und Prüfung auf den neuesten Stand.

## Immer ein Rundgang

Jede App bekommt einen Rundgang, ohne Frage. Wer die App zum ersten Mal benutzt, sieht ihn automatisch; mit Anmeldung
ist das nach der ersten Anmeldung. Überspringen geht immer, mit der Schaltfläche, dem Kreuz oder Escape. Neu starten:
oben rechts, **Rundgang**.

Jede Seite aus `src/lib/nav.ts` ist automatisch ein Schritt. Für eine neue Seite schreibst du nur den Text, in den vier
Sprachen:

```json
{ "app": { "tour": { "steps": { "kunden": { "title": "Kunden", "body": "Alle deine Kunden." } } } } }
```

- Das ist Regel 8 von `DESIGN.md`: `npm run check:design` schlägt ohne Rundgang fehl, oder wenn eine Seite keinen
  Schritt hat.
- Mit Datenbank und Anmeldung merkt sich das Backend pro Benutzer, wer ihn gesehen hat (`POST /api/auth/tour`), also
  auch auf einem anderen Gerät. Sonst merkt es sich der Browser.
- `e2e/tour.spec.ts` testet den ganzen Rundgang in vier Sprachen, auf Desktop und Handy.
- Eine HTML-Seite hat keinen gemeinsamen Rahmen und daher keinen Rundgang.

![Der Rundgang startet automatisch.](/screenshots/projectx-cli/rondleiding-welkom.jpg 'Der Rundgang startet automatisch')

![Jeder Schritt hebt hervor, worum es geht.](/screenshots/projectx-cli/rondleiding-stap.jpg 'Jeder Schritt hebt hervor, worum es geht')

![Neu starten oben rechts.](/screenshots/projectx-cli/rondleiding-menu.jpg 'Neu starten oben rechts')

![Der Rundgang auf dem Handy.](/screenshots/projectx-cli/rondleiding-stap-gsm.jpg 'Der Rundgang auf dem Handy')
