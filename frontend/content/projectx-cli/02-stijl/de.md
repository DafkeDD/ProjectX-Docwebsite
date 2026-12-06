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
