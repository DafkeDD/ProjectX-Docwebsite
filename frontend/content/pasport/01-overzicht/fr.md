---
title: Aperçu
description:
    Pasport est la connexion centrale de ProjectX. Un seul compte, confirmé avec votre eID, pour toutes vos apps
    ProjectX.
---

## Qu'est-ce que Pasport ?

Pasport est l'endroit où vous vous connectez à toutes les apps ProjectX. Vous créez un seul compte, confirmé avec votre
eID belge, et ensuite vous vous connectez partout avec ce compte.

- **Inscription avec votre eID** : vous confirmez votre identité avec votre eID et votre PIN, avant même de choisir un
  mot de passe.
- **Toujours une deuxième étape** : la connexion avec un mot de passe demande toujours aussi un code d'une app
  d'authentification (2FA).
- **Ou directement avec votre eID** : eID + PIN suffit à lui seul, aucun code n'est donc nécessaire.
- **Cabinets** : lors de l'inscription, vous créez votre cabinet et vous en devenez l'administrateur.
- **En quatre langues** : néerlandais, anglais, français et allemand.

![La page d'accueil de Pasport.](/screenshots/pasport/start-fr.jpg 'La page d’accueil de Pasport')

## Avec quoi est-il construit ?

Pasport a été créé avec la [ProjectX CLI](/projectx-cli/installeren) :

| Partie          | Quoi                                                                    |
| --------------- | ----------------------------------------------------------------------- |
| Frontend        | Next.js avec Tailwind, next-intl (4 langues) et ProjectX UI (port 4000) |
| Backend         | NestJS avec du SQL simple via `pg`, sans ORM (port 4001)                |
| Base de données | PostgreSQL 18 dans Docker, avec son propre utilisateur `pasport_app`    |
| eID             | `@dafkedd/eid` : le programme dafke-eid sur l'ordinateur lit la carte   |
| Mail            | nodemailer, toujours via TLS                                            |
| Tests           | Playwright : chaque bouton et chaque fonction, aussi visible à l'écran  |

Le navigateur ne parle qu'au frontend : `/api/...` est transmis au backend. Ainsi le cookie de session appartient à
Pasport lui-même, et l'adresse que voit dafke-eid est toujours celle de Pasport.

## Conservé en sécurité

- **Mots de passe** avec argon2id (intégré à Node.js 24.7 et plus), jamais lisibles.
- **Le numéro de registre national** n'est jamais conservé, seulement un HMAC (ainsi la même eID ne peut pas créer deux
  comptes).
- **La clé 2FA** chiffrée avec AES-256-GCM.
- **Codes de récupération** et **sessions** uniquement sous forme de hash.
- **Trop de tentatives** (mot de passe, code, eID) bloquent pendant un quart d'heure.
- **Votre PIN** va uniquement à votre lecteur de cartes, jamais à Pasport.
