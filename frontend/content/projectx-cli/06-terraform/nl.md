---
title: Terraform
description: Laat de CLI een Terraform-script maken voor Docker, Google Cloud, AWS of Azure, met je frontend, backend en database.
---

## De vraag

Na de vragen over de backend, de database en het aanmelden vraagt de CLI:

> Waar wil je deployen (Terraform)?

- **Docker (lokaal, in containers)**: op je pc of een eigen server (zie hieronder)
- **Google Cloud**, **AWS** of **Azure**: in de cloud (zie verderop)
- **Geen Terraform (lokaal met npm run dev)**: je project draait zoals altijd met `npm run dev`, zonder map `terraform/` (later kan het nog met `projectx terraform`)

Bij elk doel maakt de CLI een map `terraform/` in je project.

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

## Naar een andere plek: projectx terraform

Wil je niet (meer) naar Docker, maar naar de cloud? Voer in de projectmap uit:

```bash
projectx terraform google
projectx terraform aws
projectx terraform azure
projectx terraform docker
```

Zonder doel kies je uit een lijst (het huidige doel staat erbij). De CLI herkent zelf wat er in je project zit
(frontend, backend, database) en schrijft `./terraform` opnieuw voor het nieuwe doel. Je project, je wachtwoorden en
wat je al invulde in `terraform.tfvars` blijven. Waarden die het nieuwe doel niet kent, blijven als commentaar
onderaan staan en komen terug als je terugwisselt.

| Doel | Frontend en backend | Database | Images |
| --- | --- | --- | --- |
| `docker` | containers op je pc of een server | PostgreSQL in een container | lokaal |
| `google` | Cloud Run | Cloud SQL (PostgreSQL) | Artifact Registry |
| `aws` | App Runner | RDS (PostgreSQL), niet publiek | ECR |
| `azure` | Container Apps | PostgreSQL Flexible Server | Container Registry |

De images worden altijd met Docker op je pc gebouwd en daarna naar de cloud gepusht. Elke dienst krijgt een
https-adres van de cloud.

- **Google Cloud**: meld je één keer aan met `gcloud auth application-default login` en vul in `terraform.tfvars` het id
  van je Google Cloud-project in (`gcp_project`).
- **AWS**: meld je één keer aan met `aws configure` (of `aws sso login`). Met een backend kent App Runner het adres van
  de frontend pas na de eerste `terraform apply`: zet dat adres als `frontend_url` in `terraform.tfvars` en voer
  `terraform apply` nog eens uit.
- **Azure**: meld je één keer aan met `az login` en vul in `terraform.tfvars` het id van je abonnement in
  (`azure_subscription`, zie `az account show`).

Staat er nog iets uitgerold met het oude doel (`terraform.tfstate`), dan vraagt de CLI eerst of je wilt omzetten. Wat
daar draait, ruim je best eerst op met `terraform destroy`. Na het omzetten voer je opnieuw `terraform init` uit.
