---
title: Terraform (Docker)
description: Lassen Sie die CLI ein Terraform-Skript erstellen, das Ihr Frontend, Ihr Backend und Ihre Datenbank in Docker-Container setzt.
---

## Die Frage

Nach den Fragen zu Backend, Datenbank und Anmeldung fragt die CLI:

> Wil je een Terraform-script (Docker) aanmaken?

- **Ja**: Die CLI erstellt einen Ordner `terraform/` in Ihrem Projekt
- **Nein** (Nee): kein Terraform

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

Das Frontend läuft dann auf http://localhost:8080 und das Backend auf http://localhost:8081. Das sind andere Ports als
bei `npm run dev` (3000 und 3001), sodass beides gleichzeitig laufen kann.

- **Ein Server** statt Ihres PCs: Setzen Sie `docker_host = "ssh://benutzer@server"` in `terraform.tfvars`.
- **Online**: Setzen Sie `frontend_url` und `api_url` auf die echten Adressen.
- **Nach einer Codeänderung** baut `terraform apply` die Images neu.
- **Alles wieder entfernen**: `terraform destroy`. Achtung: Dabei wird auch das Volume mit der Datenbank entfernt.
