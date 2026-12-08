---
title: Stil wechseln
description: Wähle einen anderen Stil auf der Seite oder ändere den Standardstil deines Projekts mit einem Befehl.
---

## Auf der Seite

Die Startseite hat eine Auswahlliste mit den sechs Stilen: DafkeDD, Neutraal, Oceaan, Roos, Bos und Terra. Wählst du
einen anderen Stil, ändern sich Farben und Schrift sofort. Der Browser merkt sich deine Wahl, auch nach dem Neuladen.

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

Wählen Sie bei Next.js ProjectX UI, dann ist das ProjectX-Design verpflichtend: Jede App sieht gleich aus, wie Pasport.
Dazu legt die CLI in Ihrem Projekt an:

- `frontend/DESIGN.md`: den Design-Leitfaden mit den Regeln. Nur Komponenten und Symbole von ProjectX UI, Farben nur
  aus den Tokens (`var(--accent)`, `bg-accent`, `text-text-2`), keine eigene Schriftart, hell und dunkel, Desktop und
  Smartphone, und jeder Text in den vier Sprachen;
- den Skill `projectx-design`: Claude liest den Leitfaden vor jeder Änderung am Bildschirm;
- `npm run check:design` in `./frontend`: schlägt fehl bei einer anderen Komponentenbibliothek oder Symbolsammlung,
  einer festen Farbe (Hex, RGB, HSL), einer Tailwind-Farbe wie `bg-blue-500` oder `text-white`, einer eigenen
  Schriftart oder einem Text, der nicht in allen vier Sprachen steht. Bei jedem Fehler steht, was Sie stattdessen tun;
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
