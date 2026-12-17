---
title: Pushen naar GitHub
description: Zet je nieuwe project meteen in een privérepo op GitHub, met een naam die je zelf kiest.
---

## De vragen

Na de vragen over de backend, de database en Terraform vraagt de CLI of je het project naar een repo wilt pushen:

- **GitHub**: een nieuwe privérepo op je eigen account
- **Niet pushen**: alles blijft alleen op je pc

Kies je GitHub, dan typ je de naam van de repo. De naam van je projectmap staat al ingevuld als voorstel. Een naam met
spaties of vreemde tekens, of een naam die al bestaat op je account, wordt geweigerd: je kiest dan een andere.

## Pas na de installatie

Tijdens de installatie gebeurt er nog niets op GitHub. Op het einde vraagt de CLI:

> Wil je nu pushen naar GitHub (jouw-naam/repo, privé)?

Zeg je **ja**, dan:

1. zet de CLI git klaar in je projectmap (branch `main`)
2. maakt hij een `.gitignore`, zodat `node_modules`, builds, testrapporten en de bouwbestanden van TypeScript
   (`*.tsbuildinfo`) er niet in komen
3. maakt hij de eerste commit, met frontend en backend samen
4. maakt hij de repo aan op GitHub en pusht hij alles

Zeg je **nee**, dan blijft alles op je pc en kan je later zelf pushen.

## Wat je nodig hebt

De [GitHub CLI](https://cli.github.com) (`gh`), ingelogd met:

```bash
gh auth login
```

Staat `gh` niet op je pc, of ben je niet ingelogd, dan zegt de CLI wat je moet doen en installeert hij je project gewoon
zonder push.

## Na de push

De CLI maakt ook de branch `developer` (wordt de standaardbranch) en de labels `functie` en `fout`, zodat je meteen met
[tickets](/projectx-cli/tickets) kan werken.
