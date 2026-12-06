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
