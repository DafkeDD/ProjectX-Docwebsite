---
title: Terraform
description: Lassen Sie die CLI ein Terraform-Skript für Docker, Google Cloud, AWS oder Azure erstellen, mit Ihrem Frontend, Backend und Ihrer Datenbank.
---

## Die Frage

Nach den Fragen zu Backend, Datenbank und Anmeldung fragt die CLI:

> Waar wil je deployen (Terraform)? (Wo möchten Sie deployen?)

- **Docker (lokaal, in containers)**: auf Ihrem PC oder Ihrem eigenen Server (siehe unten)
- **Google Cloud**, **AWS** oder **Azure**: in der Cloud (siehe weiter unten)
- **Geen Terraform (lokaal met npm run dev)**: Ihr Projekt läuft wie immer mit `npm run dev`, ohne Ordner `terraform/` (das geht später noch mit `projectx terraform`)

Für jedes Ziel erstellt die CLI einen Ordner `terraform/` in Ihrem Projekt.

## Ein Gerüst, das sich selbst ergänzt

Der Ordner `terraform/` beginnt als leeres Gerüst: der Docker-Provider, ein Netzwerk und die Variablen. Die CLI ergänzt
es mit dem, was Sie gewählt haben:

- **Frontend**: ein Image und ein Container. Next.js läuft mit `next start`, einfaches HTML mit nginx.
- **Backend**: ein Image und ein Container. Mit einer Datenbank migriert das Backend zuerst (`npm run db:migrate`) und
  startet danach.
- **Datenbank**: PostgreSQL in einem Container, mit einem Volume. Beim ersten Mal legt er die Datenbank und einen eigenen
  Benutzer für die App an (keinen Administrator), genau wie bei `npm run dev`.

Alles befindet sich in einem Docker-Netzwerk: Das Backend findet die Datenbank über den Namen ihres Containers.

Jeder Teil erhält außerdem ein `Dockerfile` und eine `.dockerignore` in seinem eigenen Ordner (`frontend/`, `backend/`).

## Die Dateien

| Datei | Inhalt |
| --- | --- |
| `versions.tf` | Terraform und der Docker-Provider (`kreuzwerker/docker`) |
| `variables.tf` | die Ports, die Adressen und die Passwörter |
| `main.tf` | das Netzwerk, und pro Teil ein Image und ein Container |
| `outputs.tf` | die Adressen von Frontend und Backend |
| `terraform.tfvars` | die echten Werte, mit neuen Passwörtern (nicht in git) |
| `terraform.tfvars.example` | dasselbe, ohne Passwörter (in git) |

Die CLI trägt `terraform.tfvars`, den Status (`*.tfstate`) und den Ordner `.terraform/` in die `.gitignore` ein.

## Starten

Sie benötigen [Terraform](https://developer.hashicorp.com/terraform/install) und Docker.

```bash
cd terraform
terraform init
terraform apply
```

Frontend und Backend erhalten die ersten freien Ports ab 8080 (zum Beispiel 8080 und 8081; läuft auf 8080 bereits etwas,
nimmt die CLI den nächsten). Das Ende von `terraform apply` zeigt die Adressen. Das sind andere Ports als bei
`npm run dev` (3000 und 3001), sodass beides gleichzeitig laufen kann.

- **Ein Server** statt Ihres PCs: Setzen Sie `docker_host = "ssh://benutzer@server"` in `terraform.tfvars`.
- **Online**: Setzen Sie `frontend_url` und `api_url` auf die echten Adressen.
- **Nach einer Codeänderung** baut `terraform apply` die Images neu.
- **Alles wieder entfernen**: `terraform destroy`. Achtung: Dabei wird auch das Volume mit der Datenbank entfernt.

## An einen anderen Ort: projectx terraform

Möchten Sie statt in Docker in die Cloud deployen? Führen Sie im Projektordner aus:

```bash
projectx terraform google
projectx terraform aws
projectx terraform azure
projectx terraform docker
```

Ohne Ziel wählen Sie aus einer Liste (das aktuelle Ziel ist markiert). Die CLI erkennt selbst, was in Ihrem Projekt
steckt (Frontend, Backend, Datenbank), und schreibt `./terraform` für das neue Ziel neu. Ihr Projekt, Ihre Passwörter
und alles, was Sie bereits in `terraform.tfvars` eingetragen haben, bleiben erhalten. Werte, die das neue Ziel nicht
kennt, bleiben unten als Kommentar stehen und kommen zurück, wenn Sie zurückwechseln.

| Ziel | Frontend und Backend | Datenbank | Images |
| --- | --- | --- | --- |
| `docker` | Container auf Ihrem PC oder einem Server | PostgreSQL in einem Container | lokal |
| `google` | Cloud Run | Cloud SQL (PostgreSQL) | Artifact Registry |
| `aws` | App Runner | RDS (PostgreSQL), nicht öffentlich | ECR |
| `azure` | Container Apps | PostgreSQL Flexible Server | Container Registry |

Die Images werden immer mit Docker auf Ihrem PC gebaut und danach in die Cloud gepusht. Jeder Dienst erhält eine
https-Adresse der Cloud.

- **Google Cloud**: Melden Sie sich einmal mit `gcloud auth application-default login` an und tragen Sie in
  `terraform.tfvars` die ID Ihres Google-Cloud-Projekts ein (`gcp_project`).
- **AWS**: Melden Sie sich einmal mit `aws configure` (oder `aws sso login`) an. Mit einem Backend kennt App Runner die
  Adresse des Frontends erst nach dem ersten `terraform apply`: Tragen Sie diese Adresse als `frontend_url` in
  `terraform.tfvars` ein und führen Sie `terraform apply` erneut aus.
- **Azure**: Melden Sie sich einmal mit `az login` an und tragen Sie in `terraform.tfvars` die ID Ihres Abonnements ein
  (`azure_subscription`, siehe `az account show`).

Ist mit dem alten Ziel noch etwas ausgerollt (`terraform.tfstate`), fragt die CLI zuerst, ob Sie umstellen möchten.
Räumen Sie das am besten zuerst mit `terraform destroy` auf. Führen Sie nach dem Umstellen erneut `terraform init` aus.
