---
title: Terraform (Docker)
description: Laat de CLI een Terraform-script maken dat je frontend, backend en database in Docker-containers zet.
---

## De vraag

Na de vragen over de backend, de database en het aanmelden vraagt de CLI:

> Wil je een Terraform-script (Docker) aanmaken?

- **Ja**: de CLI maakt een map `terraform/` in je project
- **Nee**: geen Terraform

## Een skelet dat zichzelf aanvult

De map `terraform/` begint als een leeg skelet: de Docker-provider, een netwerk en de variabelen. De CLI vult het vanzelf
aan met wat je koos:

- **Frontend**: een image en een container. Next.js draait met `next start`, gewone HTML met nginx.
- **Backend**: een image en een container. Met een database migreert de backend eerst (`npm run db:migrate`) en start
  daarna.
- **Database**: PostgreSQL in een container, met een volume. De eerste keer maakt hij de database en een eigen gebruiker
  voor de app aan (geen beheerder), net als bij `npm run dev`.

Alles zit in één Docker-netwerk: de backend vindt de database via de naam van haar container.

Elk onderdeel krijgt ook een `Dockerfile` en een `.dockerignore` in zijn eigen map (`frontend/`, `backend/`).

## De bestanden

| Bestand | Wat |
| --- | --- |
| `versions.tf` | Terraform en de Docker-provider (`kreuzwerker/docker`) |
| `variables.tf` | de poorten, de adressen en de wachtwoorden |
| `main.tf` | het netwerk en per onderdeel een image en een container |
| `outputs.tf` | de adressen van de frontend en de backend |
| `terraform.tfvars` | de echte waarden, met nieuwe wachtwoorden (niet in git) |
| `terraform.tfvars.example` | hetzelfde, zonder wachtwoorden (wel in git) |

De CLI zet `terraform.tfvars`, de status (`*.tfstate`) en de map `.terraform/` in de `.gitignore`.

## Opstarten

Je hebt [Terraform](https://developer.hashicorp.com/terraform/install) en Docker nodig.

```bash
cd terraform
terraform init
terraform apply
```

De frontend en de backend krijgen de eerste vrije poorten vanaf 8080 (bv. 8080 en 8081; draait er al iets op 8080,
dan schuift de CLI op). Het einde van `terraform apply` toont de adressen. Dat zijn andere poorten dan bij
`npm run dev` (3000 en 3001), zodat beide tegelijk kunnen draaien.

- **Een server** in plaats van je pc: zet `docker_host = "ssh://gebruiker@server"` in `terraform.tfvars`.
- **Online**: zet `frontend_url` en `api_url` op de echte adressen.
- **Na een wijziging in de code** bouwt `terraform apply` de images opnieuw.
- **Alles weer weg**: `terraform destroy`. Let op: dan is ook het volume met de database weg.
