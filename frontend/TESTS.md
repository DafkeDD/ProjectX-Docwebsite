# Elke knop heeft een test

Alles wat je in de app kan aanklikken of invullen heeft een Playwright-test in `e2e/`. Dit is geen voorstel maar een
regel. `npm run check:tests` controleert het en faalt bij een ontbrekende test; Claude Code stopt niet zolang het
faalt.

## De regels

1. **Een data-testid op alles wat je kan gebruiken.** Elke knop, link, veld, keuze, menu-item, tab en elk element met
   een `onClick` krijgt een `data-testid` die zegt wat het is (`data-testid='invoice-save'`). In een lijst: een
   vast begin met het id erachter (`data-testid={'invoice-' + invoice.id}`). Een element met `asChild` geeft zijn
   testid door aan zijn kind.
2. **Elke data-testid staat in een test.** Klik het aan of vul het in met `page.getByTestId('…')` in een test in
   `e2e/`, en kijk na wat er gebeurt: de pagina die opent, de melding, wat er bewaard is. Alleen kijken of het er
   staat is geen test.
3. **Ook de foutgevallen.** Een verkeerde invoer, een lege lijst, een fout van de backend (`page.route` bootst de
   backend na als dat nodig is).
4. **Desktop en gsm.** De tests draaien op beide (`npm run test:e2e`); een knop die alleen op een gsm bestaat, test
   je op een gsm.
5. **Een nieuwe functie is pas klaar** als `npm run check:tests` en `npm run test:e2e` slagen.

## Uitzonderingen

Kan het echt niet getest worden, zet dan `test-ok: <waarom>` in een commentaar in het element. Gebruik dat zelden:
elke uitzondering is een knop die stuk kan gaan zonder dat iemand het merkt.

## Controleren

```bash
npm run check:tests   # bestaat er voor alles een test?
npm run test:e2e      # slagen ze?
```

`check:tests` kijkt of er een test bestaat, niet of hij slaagt: dat doet `npm run test:e2e`. De componenten in
`src/components/ui` (ProjectX UI) worden niet gecontroleerd: die zijn al getest.
