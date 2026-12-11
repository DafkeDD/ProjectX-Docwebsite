---
title: Installer et démarrer
description:
    Faire tourner Pasport sur votre ordinateur. Base de données, secrets, backend, frontend et une carte eID virtuelle.
---

## Ce qu'il vous faut

- Node.js 24.7 ou plus (pour argon2 dans `node:crypto`)
- Docker Desktop (pour PostgreSQL)
- Pour une vraie eID : un lecteur de cartes et le programme **dafke-eid** (voir ProjectX-eID). Sans lecteur, vous pouvez
  utiliser une carte virtuelle.

## La première fois

```bash
cd backend
npm install
npm run setup          # crée les secrets dans backend/.env
npm run db:seed:test   # l'utilisateur de test pour Playwright
cd ../frontend
npm install
```

`npm run setup` complète `backend/.env` avec ce qui manque et n'écrase rien :

| Clé                                                         | Quoi                                                               |
| ----------------------------------------------------------- | ------------------------------------------------------------------ |
| `TOTP_KEY`                                                  | chiffre les clés 2FA (32 octets)                                   |
| `EID_HMAC_KEY`                                              | pour le HMAC du numéro de registre national (32 octets)            |
| `E2E_USER_EMAIL`, `E2E_USER_PASSWORD`, `E2E_TOTP_SECRET`    | l'utilisateur de test (mot de passe de 32 caractères)              |
| `EID_TEST_ROOTS=true`                                       | fait confiance à la carte de test virtuelle (jamais en production) |
| `PASPORT_SMTP_HOST`, `_PORT`, `_USER`, `_PASSWORD`, `_FROM` | vides : remplissez-les vous-même                                   |

Les secrets ne sont jamais dans le code, seulement dans `backend/.env` (et ce fichier est dans `.gitignore`).

## Démarrer

Dans trois terminaux :

```bash
cd backend && npm run dev        # base de données, migrations et le backend sur 4001
cd backend && npm run eid:mock   # seulement sans lecteur : carte virtuelle sur 47821
cd frontend && npm run dev       # le frontend sur http://localhost:4000
```

Avec la carte virtuelle, démarrez le frontend avec `NEXT_PUBLIC_EID_BRIDGE_URL=http://127.0.0.1:47821`. La carte
virtuelle appartient à Jan Pieter Specimen, avec le PIN 1234.

## Dans Docker (Terraform)

Le démarrage en local reste comme ci-dessus. Pour faire tourner Pasport entièrement dans des conteneurs, sur votre PC
ou sur un serveur, tout est prêt dans le dossier `terraform/` : PostgreSQL, le backend et le frontend dans un même
réseau Docker.

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars   # indiquez votre serveur de mail
terraform init
terraform apply
```

Pasport tourne alors sur [http://localhost:8090](http://localhost:8090), avec sa propre base de données (séparée de
celle de `npm run dev`). Seul le frontend est accessible : il transmet `/api`, `/oidc` et `/.well-known` au backend.

- Terraform crée lui-même le mot de passe de la base et les clés (`TOTP_KEY`, `EID_HMAC_KEY`). Ils sont stockés dans
  `terraform.tfstate`, pas dans git.
- **En ligne sur un serveur** (p. ex. un VPS Linux) : installez Docker sur le serveur
  (`curl -fsSL https://get.docker.com | sh`), faites pointer un enregistrement A de votre domaine vers le serveur, et
  mettez `docker_host = "ssh://vous@serveur"` et `domain = "pasport.exemple.be"` dans `terraform.tfvars`.
  `terraform apply` sur votre PC construit tout sur le serveur, et Caddy ajoute le https avec un certificat gratuit de
  Let's Encrypt. Seuls les ports 80 et 443 doivent être ouverts sur le serveur.
- Dans des conteneurs, Pasport tourne en production : sans serveur de mail, il ne démarre pas.
- Tout supprimer : `terraform destroy` (la base aussi).
- Seulement les images, sans Terraform : `docker build -f backend/Dockerfile .` et `docker build -f frontend/Dockerfile .`
  depuis le dossier racine.

## Se connecter sans eID

Vous avez déjà un compte mais pas de lecteur de carte sous la main ? Créez un mot de passe dans le dossier `backend` :

```bash
npm run user:password -- vous@exemple.be
```

Vous recevez un nouveau mot de passe aléatoire de 20 caractères. Vous ne le voyez qu'une fois : gardez-le dans votre
gestionnaire de mots de passe. Pasport ne conserve que le hash. Ensuite, connectez-vous avec votre e-mail et ce mot de
passe. Pasport demande toujours aussi un code de votre application d'authentification, ou vous fait configurer la 2FA la
première fois.

Pas encore de compte, et vous ne pouvez pas vous inscrire avec une eID (une eID n'appartient qu'à un seul compte) ?
Créez un compte sans eID :

```bash
npm run user:create -- vous@exemple.be --first Jan --last Janssens --practice "Mon cabinet"
```

L'adresse est confirmée immédiatement et vous êtes administrateur du cabinet (sans `--practice`, il porte le nom du
domaine de votre adresse). Ici aussi, vous ne voyez le mot de passe qu'une fois, et la première fois vous configurez la
2FA. Vous vous connectez avec e-mail et mot de passe, car aucune eID n'est liée au compte.

## E-mail

Sans `PASPORT_SMTP_HOST`, Pasport (uniquement hors production) n'envoie pas d'e-mails mais les conserve dans la base de
données. Vous les lisez sur [http://localhost:4000/dev/mail](http://localhost:4000/dev/mail), avec des liens cliquables.

Pour de vrais e-mails : une boîte mail dédiée (p. ex. `noreply@...`), toujours TLS (port 465, ou 587 avec STARTTLS), et
SPF, DKIM et DMARC configurés pour votre domaine. En production, Pasport refuse de démarrer sans `PASPORT_SMTP_HOST`. Le
nom commence par `PASPORT_` pour qu'un `SMTP_HOST` d'un autre projet sur votre ordinateur ne fasse jamais envoyer de
mail par Pasport.

![La boîte mail de test sur /dev/mail, avec des liens cliquables.](/screenshots/pasport/testmailbox-fr.jpg 'La boîte mail de test sur /dev/mail, avec des liens cliquables')

![Après un clic sur le lien, votre adresse est confirmée.](/screenshots/pasport/bevestigd-fr.jpg 'Après un clic sur le lien, votre adresse est confirmée')

## Vider la base de données

```bash
cd backend
npm run db:reset
```

Efface toutes les données de Pasport : utilisateurs, cabinets, sessions, mails, les apps (OIDC) et la clé des jetons. Il
remet ensuite l'utilisateur de test de Playwright, pour que les tests fonctionnent tout de suite. Il demande d'abord de
taper `WISSEN` (ou `npm run db:reset -- --yes`) et refuse en production. Les tables restent, les migrations ne doivent
pas être relancées. Les apps enregistrées doivent l'être à nouveau avec `npm run oidc:client -- add ...`.
