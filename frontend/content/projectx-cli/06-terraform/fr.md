---
title: Terraform
description: Laissez le CLI créer un script Terraform pour Docker, Google Cloud, AWS ou Azure, avec votre frontend, votre backend et votre base de données.
---

## La question

Après les questions sur le backend, la base de données et la connexion, le CLI demande :

> Waar wil je deployen (Terraform)? (Où voulez-vous déployer ?)

- **Docker (lokaal, in containers)** : sur votre PC ou votre propre serveur (voir ci-dessous)
- **Google Cloud**, **AWS** ou **Azure** : dans le cloud (voir plus bas)
- **Geen Terraform (lokaal met npm run dev)** : votre projet tourne comme toujours avec `npm run dev`, sans dossier `terraform/` (vous pouvez l'ajouter plus tard avec `projectx terraform`)

Pour chaque cible, le CLI crée un dossier `terraform/` dans votre projet.

## Un squelette qui se complète tout seul

Le dossier `terraform/` commence comme un squelette vide : le provider Docker, un réseau et les variables. Le CLI le
complète avec ce que vous avez choisi :

- **Frontend** : une image et un conteneur. Next.js tourne avec `next start`, le HTML simple avec nginx.
- **Backend** : une image et un conteneur. Avec une base de données, le backend migre d'abord (`npm run db:migrate`) puis
  démarre.
- **Base de données** : PostgreSQL dans un conteneur, avec un volume. La première fois, il crée la base de données et un
  utilisateur propre à l'application (pas un administrateur), comme avec `npm run dev`.

Tout se trouve dans un seul réseau Docker : le backend trouve la base de données par le nom de son conteneur.

Chaque partie reçoit aussi un `Dockerfile` et un `.dockerignore` dans son propre dossier (`frontend/`, `backend/`).

## Les fichiers

| Fichier | Contenu |
| --- | --- |
| `versions.tf` | Terraform et le provider Docker (`kreuzwerker/docker`) |
| `variables.tf` | les ports, les adresses et les mots de passe |
| `main.tf` | le réseau, et une image et un conteneur par partie |
| `outputs.tf` | les adresses du frontend et du backend |
| `terraform.tfvars` | les vraies valeurs, avec de nouveaux mots de passe (pas dans git) |
| `terraform.tfvars.example` | la même chose, sans mots de passe (dans git) |

Le CLI ajoute `terraform.tfvars`, l'état (`*.tfstate`) et le dossier `.terraform/` au `.gitignore`.

## Démarrer

Il vous faut [Terraform](https://developer.hashicorp.com/terraform/install) et Docker.

```bash
cd terraform
terraform init
terraform apply
```

Le frontend et le backend reçoivent les premiers ports libres à partir de 8080 (par exemple 8080 et 8081 ; si quelque
chose tourne déjà sur 8080, le CLI passe au suivant). La fin de `terraform apply` affiche les adresses. Ce sont d'autres
ports que ceux de `npm run dev` (3000 et 3001), pour que les deux puissent tourner en même temps.

- **Un serveur** au lieu de votre PC : mettez `docker_host = "ssh://utilisateur@serveur"` dans `terraform.tfvars`.
- **En ligne** : mettez `frontend_url` et `api_url` sur les vraies adresses.
- **Après une modification du code**, `terraform apply` reconstruit les images.
- **Tout supprimer** : `terraform destroy`. Attention : le volume avec la base de données est aussi supprimé.

## Ailleurs : projectx terraform

Vous voulez déployer dans le cloud plutôt que dans Docker ? Lancez ceci dans le dossier du projet :

```bash
projectx terraform google
projectx terraform aws
projectx terraform azure
projectx terraform docker
```

Sans cible, vous choisissez dans une liste (la cible actuelle est indiquée). Le CLI détecte ce qu'il y a dans votre
projet (frontend, backend, base de données) et réécrit `./terraform` pour la nouvelle cible. Votre projet, vos mots de
passe et ce que vous avez déjà rempli dans `terraform.tfvars` sont conservés. Les valeurs que la nouvelle cible
n'utilise pas restent en bas en commentaire et reviennent quand vous revenez.

| Cible | Frontend et backend | Base de données | Images |
| --- | --- | --- | --- |
| `docker` | conteneurs sur votre PC ou un serveur | PostgreSQL dans un conteneur | en local |
| `google` | Cloud Run | Cloud SQL (PostgreSQL) | Artifact Registry |
| `aws` | App Runner | RDS (PostgreSQL), non public | ECR |
| `azure` | Container Apps | PostgreSQL Flexible Server | Container Registry |

Les images sont toujours construites avec Docker sur votre PC, puis poussées vers le cloud. Chaque service reçoit une
adresse https du cloud.

- **Google Cloud** : connectez-vous une fois avec `gcloud auth application-default login` et indiquez l'id de votre
  projet Google Cloud dans `terraform.tfvars` (`gcp_project`).
- **AWS** : connectez-vous une fois avec `aws configure` (ou `aws sso login`). Avec un backend, App Runner ne connaît
  l'adresse du frontend qu'après le premier `terraform apply` : mettez cette adresse dans `frontend_url` dans
  `terraform.tfvars` et relancez `terraform apply`.
- **Azure** : connectez-vous une fois avec `az login` et indiquez l'id de votre abonnement dans `terraform.tfvars`
  (`azure_subscription`, voir `az account show`).

Si quelque chose est encore déployé avec l'ancienne cible (`terraform.tfstate`), le CLI demande d'abord si vous voulez
changer. Nettoyez-le de préférence d'abord avec `terraform destroy`. Après le changement, relancez `terraform init`.
