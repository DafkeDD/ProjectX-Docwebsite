---
name: projectx-tests
description: Elke knop heeft een Playwright-test (verplicht). Laad dit vóór je een knop, link, veld, menu, formulier, pagina of functie toevoegt of verandert in ./frontend, en om na te gaan of een wijziging getest is.
---

Alles wat je in de app kan aanklikken of invullen heeft een Playwright-test. Voor je iets aan het scherm verandert:

1. Lees `TESTS.md` in ./frontend: de regels zijn verplicht, geen voorstel.
2. Geef elk nieuw element dat je kan gebruiken een `data-testid` die zegt wat het is.
3. Schrijf of breid een test uit in `e2e/`: klik het aan of vul het in (`page.getByTestId('…')`) en kijk het
   resultaat na, ook de foutgevallen, op desktop en gsm.
4. Voer `npm run check:tests` en `npm run test:e2e` uit in ./frontend. Een wijziging is pas klaar als beide
   slagen; de Stop-hook van het project laat je anders niet stoppen.
