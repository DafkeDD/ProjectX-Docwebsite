---
title: Pousser vers GitHub
description: Placez votre nouveau projet directement dans un dépôt privé sur GitHub, avec un nom que vous choisissez.
---

## Les questions

Après les questions sur le backend, la base de données et Terraform, le CLI demande si vous voulez pousser le projet
vers un dépôt :

- **GitHub** : un nouveau dépôt privé sur votre propre compte
- **Ne pas pousser** : tout reste uniquement sur votre ordinateur

Si vous choisissez GitHub, vous tapez le nom du dépôt. Le nom de votre dossier de projet est déjà proposé. Un nom avec
des espaces ou des caractères spéciaux, ou un nom qui existe déjà sur votre compte, est refusé : vous en choisissez
alors un autre.

## Seulement après l'installation

Rien ne se passe sur GitHub pendant l'installation. À la fin, le CLI demande :

> Voulez-vous pousser vers GitHub maintenant (votre-nom/depot, privé) ?

Si vous répondez **oui**, le CLI :

1. prépare git dans votre dossier de projet (branche `main`)
2. crée un `.gitignore`, pour que `node_modules`, les builds, les rapports de test et les fichiers de build de
   TypeScript (`*.tsbuildinfo`) n'y entrent pas
3. fait le premier commit, avec le frontend et le backend ensemble
4. crée le dépôt sur GitHub et y pousse tout

Si vous répondez **non**, tout reste sur votre ordinateur et vous pouvez pousser plus tard vous-même.

## Ce qu'il vous faut

La [GitHub CLI](https://cli.github.com) (`gh`), connectée avec :

```bash
gh auth login
```

Si `gh` n'est pas sur votre ordinateur, ou si vous n'êtes pas connecté, le CLI vous dit quoi faire et installe votre
projet sans pousser.

## Après le push

La CLI crée aussi la branche `developer` (la branche par défaut) et les labels `functie` et `fout`, pour travailler tout
de suite avec des [tickets](/projectx-cli/tickets).
