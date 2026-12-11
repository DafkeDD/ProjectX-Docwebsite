---
title: Terraform (Docker)
description: Let the CLI create a Terraform script that puts your frontend, backend and database in Docker containers.
---

## The question

After the questions about the backend, the database and sign-in, the CLI asks:

> Wil je een Terraform-script (Docker) aanmaken?

- **Yes** (Ja): the CLI creates a `terraform/` folder in your project
- **No** (Nee): no Terraform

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
