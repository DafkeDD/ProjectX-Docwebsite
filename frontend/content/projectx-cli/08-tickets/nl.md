---
title: Werken met tickets
description:
    Elke wijziging begint met een ticket met acceptatiecriteria, zodat Claude en jij elk resultaat kunnen nakijken.
---

## Waarom

Een AI kan zichzelf het best controleren als vooraf vastligt wat "klaar" betekent. Daarom gaat in elk project van de CLI
alles via een ticket (een GitHub Issue). Elk ticket heeft **acceptatiecriteria**, en daar komen eerst de tests voor. De
CLI zet dit altijd klaar, zonder vraag.

## Wat je project krijgt

| Bestand                              | Wat het doet                                                                                          |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                          | De regels voor Claude (en voor jou): eerst een ticket, één ticket = één branch = één PR, alles groen  |
| `.github/ISSUE_TEMPLATE/functie.yml` | Sjabloon **Functie**: wat, waarom, acceptatiecriteria (verplicht), tests                              |
| `.github/ISSUE_TEMPLATE/fout.yml`    | Sjabloon **Fout**: wat gebeurt er, wat verwacht je, stappen, acceptatiecriteria (verplicht)           |
| `.github/pull_request_template.md`   | `Closes #` en een checklist: tests, `check:tests`, `check:api`, `check:design`, docs, schermafdrukken |
| `.github/workflows/ticket.yml`       | De controle **Ticket** op elke pull request                                                           |

Een bestaande `CLAUDE.md` houdt zijn inhoud: de regels komen eronder.

## Zo werk je

1. **Ticket maken**: op GitHub → Issues → New issue → Functie of Fout. Schrijf de acceptatiecriteria als afvinkbare
   regels: `- [ ] Klaar als …`. Een leeg ticket kan niet.
2. **Branch**: vanaf `developer`, genoemd naar het ticket, bv. `12-wachtwoord-vergeten`.
3. **Eerst de test**: voor elk criterium een test die faalt, dan de code tot hij slaagt.
4. **Alles groen**: `npm test` in de hoofdmap slaagt vóór elke commit.
5. **Pull request** naar `developer` met `Closes #12` en de checklist afgevinkt (wat niet van toepassing is: aanvinken
   met "n.v.t.").
6. **Merge**: het ticket sluit vanzelf.

## De controle Ticket

Op elke pull request kijkt GitHub na:

- staat er `Closes #<nummer>` in de beschrijving, en is dat een bestaand ticket (geen pull request)?
- heeft dat ticket acceptatiecriteria (`- [ ] …`)?
- is de checklist van de pull request helemaal afgevinkt? Een **draft** mag nog open vakjes hebben.

Na de merge sluit de controle het ticket, ook als de pull request naar `developer` ging (GitHub doet dat zelf alleen op
de standaardbranch). Een vrijgave (`developer` → `qa` → `acc` → `main`) heeft geen ticket nodig.

## Branch rules

Zet in GitHub de regels aan (Settings → Rules → Rulesets): mergen naar `developer`, `qa`, `acc` en `main` kan dan enkel
via een pull request met **Alle tests** en **Ticket** groen. Zo kan niemand, ook Claude niet, iets doorduwen dat faalt.
Op een privérepo heb je daarvoor GitHub Pro nodig.

## Bij het pushen

Push je met de CLI naar GitHub, dan maakt hij ook de branch `developer` (de standaardbranch) en de labels `functie` en
`fout` voor de tickets.
