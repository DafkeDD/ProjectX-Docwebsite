---
title: Stijl wisselen
description: Kies een andere stijl op de pagina, of zet de standaardstijl van je project om met één commando.
---

## Op de pagina

Op de startpagina staat een keuzelijst met de zes stijlen: DafkeDD, Neutraal, Oceaan, Roos, Bos en Terra. Kies je een
andere stijl, dan veranderen de kleuren en het lettertype meteen. De browser onthoudt je keuze, ook na herladen.

## De standaardstijl van je project

De stijl die je bij de installatie koos, is de standaard: die ziet iemand die de site voor het eerst opent. Wil je een
andere standaard, dan hoef je niet opnieuw te installeren. Typ in de map van je project (of in `frontend` zelf):

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI stijl dafkedd
```

Zonder naam kies je de stijl uit een lijst. `theme` werkt ook, in plaats van `stijl`.

De CLI past de standaardstijl aan in de bestanden die hij aanmaakte en maakt ze op met Prettier. Daarna:

- Vernieuw de screenshots van de Playwright-test met `npm run test:e2e:update`
- Bij HTML met Tailwind: `npm run build`

> De browser toont meteen de nieuwe stijl. Een keuze op de pagina geldt alleen zolang de stijl uit de CLI dezelfde
> blijft: ook een nieuw project op dezelfde poort begint met de stijl die je in de CLI koos.

## Hetzelfde design in elke app

Kies je bij Next.js voor ProjectX UI, dan is het ProjectX-design verplicht: elke app ziet er hetzelfde uit, zoals
Pasport. De CLI zet daarvoor in je project:

- `frontend/DESIGN.md`: de designgids met de regels. Alleen componenten en iconen van ProjectX UI, kleuren alleen uit
  de tokens (`var(--accent)`, `bg-accent`, `text-text-2`), geen eigen lettertype, licht en donker, desktop en gsm, en
  elke tekst in de vier talen;
- de skill `projectx-design`: Claude leest de gids vóór elke wijziging aan het scherm;
- `npm run check:design` in `./frontend`: faalt bij een andere componentenbibliotheek of icoonset, een vaste kleur
  (hex, rgb, hsl), een Tailwind-kleur zoals `bg-blue-500` of `text-white`, een eigen lettertype, of een tekst die niet
  in alle vier de talen staat. Bij elke fout staat wat je in de plaats doet;
- een Stop-hook voor Claude Code in `.claude/settings.json`: zolang `check:design` faalt, stopt Claude niet maar lost
  hij het eerst op.

Een nieuwe app slaagt meteen: de CLI voert `check:design` uit na de installatie. Kan iets echt niet anders (bv. de
kleur van een merk in een logo), zet dan `design-ok: <waarom>` in een commentaar op dezelfde regel.

### In een bestaand project

In een project dat al bestaat (Next.js met ProjectX UI) zet je het design met één commando, in de map van het project:

```bash
projectx design
```

Dat zet `DESIGN.md`, de skill, `npm run check:design` en de Stop-hook erin, en voert de controle meteen uit: je ziet
wat er nog niet klopt. Nog een keer uitvoeren werkt de gids, de skill en de controle bij naar de nieuwste versie.
