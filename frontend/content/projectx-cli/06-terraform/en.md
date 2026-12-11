---
title: Terraform
description: Let the CLI create a Terraform script for Docker, Google Cloud, AWS or Azure, with your frontend, backend and database.
---

## The question

After the questions about the backend, the database and sign-in, the CLI asks:

> Waar wil je deployen (Terraform)? (Where do you want to deploy?)

- **Docker (lokaal, in containers)**: on your PC or your own server (see below)
- **Google Cloud**, **AWS** or **Azure**: in the cloud (see further down)
- **Geen Terraform (lokaal met npm run dev)**: your project runs as always with `npm run dev`, without a `terraform/` folder (you can still add it later with `projectx terraform`)

For each target the CLI creates a `terraform/` folder in your project.

## A skeleton that fills itself in

The `terraform/` folder starts as an empty skeleton: the Docker provider, a network and the variables. The CLI fills it in
with what you chose:

- **Frontend**: an image and a container. Next.js runs with `next start`, plain HTML with nginx.
- **Backend**: an image and a container. With a database, the backend migrates first (`npm run db:migrate`) and then
  starts.
- **Database**: PostgreSQL in a container, with a volume. The first time, it creates the database and a dedicated user
  for the app (not an administrator), just like `npm run dev`.

Everything is in one Docker network: the backend finds the database by the name of its container.

Each part also gets a `Dockerfile` and a `.dockerignore` in its own folder (`frontend/`, `backend/`).

## The files

| File | What |
| --- | --- |
| `versions.tf` | Terraform and the Docker provider (`kreuzwerker/docker`) |
| `variables.tf` | the ports, the addresses and the passwords |
| `main.tf` | the network, and an image and a container per part |
| `outputs.tf` | the addresses of the frontend and the backend |
| `terraform.tfvars` | the real values, with new passwords (not in git) |
| `terraform.tfvars.example` | the same, without passwords (in git) |

The CLI adds `terraform.tfvars`, the state (`*.tfstate`) and the `.terraform/` folder to `.gitignore`.

## Starting

You need [Terraform](https://developer.hashicorp.com/terraform/install) and Docker.

```bash
cd terraform
terraform init
terraform apply
```

The frontend and the backend get the first free ports from 8080 (for example 8080 and 8081; if something already runs on
8080, the CLI moves on). The end of `terraform apply` shows the addresses. Those are different ports from
`npm run dev` (3000 and 3001), so both can run at the same time.

- **A server** instead of your PC: set `docker_host = "ssh://user@server"` in `terraform.tfvars`.
- **Online**: set `frontend_url` and `api_url` to the real addresses.
- **After a code change**, `terraform apply` rebuilds the images.
- **Remove everything**: `terraform destroy`. Note: this also removes the volume with the database.

## Somewhere else: projectx terraform

Want to deploy to the cloud instead of Docker? Run this in the project folder:

```bash
projectx terraform google
projectx terraform aws
projectx terraform azure
projectx terraform docker
```

Without a target you choose from a list (the current target is marked). The CLI detects what is in your project
(frontend, backend, database) and rewrites `./terraform` for the new target. Your project, your passwords and whatever
you already filled in in `terraform.tfvars` are kept. Values the new target does not use stay at the bottom as comments
and come back when you switch back.

| Target | Frontend and backend | Database | Images |
| --- | --- | --- | --- |
| `docker` | containers on your PC or a server | PostgreSQL in a container | local |
| `google` | Cloud Run | Cloud SQL (PostgreSQL) | Artifact Registry |
| `aws` | App Runner | RDS (PostgreSQL), not public | ECR |
| `azure` | Container Apps | PostgreSQL Flexible Server | Container Registry |

The images are always built with Docker on your PC and then pushed to the cloud. Each service gets an https address
from the cloud.

- **Google Cloud**: sign in once with `gcloud auth application-default login` and fill in the id of your Google Cloud
  project in `terraform.tfvars` (`gcp_project`).
- **AWS**: sign in once with `aws configure` (or `aws sso login`). With a backend, App Runner only knows the frontend
  address after the first `terraform apply`: set that address as `frontend_url` in `terraform.tfvars` and run
  `terraform apply` again.
- **Azure**: sign in once with `az login` and fill in your subscription id in `terraform.tfvars`
  (`azure_subscription`, see `az account show`).

If something is still deployed with the old target (`terraform.tfstate`), the CLI first asks whether you want to switch.
Best clean that up first with `terraform destroy`. After switching, run `terraform init` again.
