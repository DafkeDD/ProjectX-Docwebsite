---
title: Stijl wisselen
description: Kies een andere stijl op de pagina, of zet de standaardstijl van je project om met één commando.
---

## Op de pagina

Bij Next.js kies je de stijl in **Instellingen** (rechtsboven), bij HTML in de keuzelijst op de startpagina. Er zijn zes
stijlen: DafkeDD, Neutraal, Oceaan, Roos, Bos en Terra. Kies je een andere stijl, dan veranderen de kleuren en het
lettertype meteen. De browser onthoudt je keuze, ook na herladen.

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

Bij Next.js is ProjectX UI verplicht (de CLI vraagt het niet meer), en daarmee ook het ProjectX-design: elke app ziet er
hetzelfde uit, zoals Pasport. Elke pagina staat in dezelfde schil (`frontend/src/components/app`):

- links een **zijbalk** met de pagina's uit `src/lib/nav.ts`; de **hamburgerknop** klapt ze in tot alleen de iconen (de
  browser onthoudt het; de naam van een pagina verschijnt dan in de accentkleur), op een gsm is het een menu;
- boven in het midden het **zoekveld** (ook met Ctrl K of ⌘K): het vindt elke pagina uit `src/lib/nav.ts`, en eigen
  resultaten zet je erbij in `src/components/app/search-field.tsx`;
- boven het kleine **belletje** (dat van ProjectX UI, met een rood bolletje) met de meldingen (koppel je eigen meldingen
  in `src/lib/notifications.ts`);
- rechts het **account**: met een backend die aanmelden kent je naam en e-mail naast je avatar, met Afmelden in het
  menu, en altijd **Instellingen** met Weergave (licht, donker of systeem), Stijl en Taal in één venster.

De inhoud is maximaal 1400 px breed.

Een nieuwe pagina krijgt een regel in `src/lib/nav.ts`, met haar naam in de vier talen. De CLI zet daarnaast in je
project:

- `frontend/DESIGN.md`: de designgids met de regels. Alleen componenten en iconen van ProjectX UI, kleuren alleen uit de
  tokens (`var(--accent)`, `bg-accent`, `text-text-2`), geen eigen lettertype, licht en donker, desktop en gsm, en elke
  tekst in de vier talen;
- de skill `projectx-design`: Claude leest de gids vóór elke wijziging aan het scherm;
- `npm run check:design` in `./frontend`: faalt bij een andere componentenbibliotheek of icoonset, een vaste kleur (hex,
  rgb, hsl), een Tailwind-kleur zoals `bg-blue-500` of `text-white`, een eigen lettertype, of een tekst die niet in alle
  vier de talen staat, een pagina buiten de schil of een eigen zijbalk of bovenbalk. Bij elke fout staat wat je in de
  plaats doet;
- een Stop-hook voor Claude Code in `.claude/settings.json`: zolang `check:design` faalt, stopt Claude niet maar lost
  hij het eerst op.

Een nieuwe app slaagt meteen: de CLI voert `check:design` uit na de installatie. Kan iets echt niet anders (bv. de kleur
van een merk in een logo), zet dan `design-ok: <waarom>` in een commentaar op dezelfde regel.

### In een bestaand project

In een project dat al bestaat (Next.js met ProjectX UI) zet je het design met één commando, in de map van het project:

```bash
projectx design
```

Dat zet `DESIGN.md`, de skill, `npm run check:design` en de Stop-hook erin, en voert de controle meteen uit: je ziet wat
er nog niet klopt. Nog een keer uitvoeren werkt de gids, de skill en de controle bij naar de nieuwste versie.

## Altijd een rondleiding

Elke app krijgt een rondleiding, zonder vraag. Wie de app voor het eerst gebruikt, ziet ze vanzelf; met aanmelden is dat
na de eerste aanmelding. Overslaan kan altijd, met de knop, het kruisje of Escape. Opnieuw starten: rechtsboven,
**Rondleiding**.

Elke pagina uit `src/lib/nav.ts` is vanzelf een stap. Voor een nieuwe pagina schrijf je alleen de tekst, in de vier
talen:

```json
{ "app": { "tour": { "steps": { "klanten": { "title": "Klanten", "body": "Al je klanten." } } } } }
```

- Dit is regel 8 van `DESIGN.md`: `npm run check:design` faalt zonder rondleiding, of als een pagina geen stap heeft.
- Met een database en aanmelden onthoudt de backend per gebruiker wie ze al zag (`POST /api/auth/tour`), dus ook op een
  ander toestel. Anders onthoudt de browser het.
- `e2e/tour.spec.ts` test de hele rondleiding in vier talen, op desktop en gsm.
- Een HTML-site heeft geen schil en dus geen rondleiding.

![De rondleiding start vanzelf.](/screenshots/projectx-cli/rondleiding-welkom.jpg 'De rondleiding start vanzelf')

![Elke stap licht uit waarover het gaat.](/screenshots/projectx-cli/rondleiding-stap.jpg 'Elke stap licht uit waarover het gaat')

![Opnieuw starten via rechtsboven.](/screenshots/projectx-cli/rondleiding-menu.jpg 'Opnieuw starten via rechtsboven')

![De rondleiding op een gsm.](/screenshots/projectx-cli/rondleiding-stap-gsm.jpg 'De rondleiding op een gsm')
