---
title: Terraform (Docker)
description: Laissez le CLI créer un script Terraform qui place votre frontend, votre backend et votre base de données dans des conteneurs Docker.
---

## La question

Après les questions sur le backend, la base de données et la connexion, le CLI demande :

> Wil je een Terraform-script (Docker) aanmaken?

- **Oui** (Ja) : le CLI crée un dossier `terraform/` dans votre projet
- **Non** (Nee) : pas de Terraform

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
