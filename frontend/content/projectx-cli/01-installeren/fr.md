---
title: Installation
description: Démarrez un nouveau projet en une commande, directement depuis GitHub.
---

## Ce qu'il vous faut

- **Node.js** (la version LTS) avec npm
- **Git**, car npx récupère le CLI directement sur GitHub

Rien à installer au préalable : npx télécharge le CLI, l'exécute puis fait le ménage.

## La commande

Ouvrez un terminal dans le dossier où doit se trouver votre projet et tapez :

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI
```

> `--allow-git=all` est nécessaire parce que le CLI ne se trouve pas (encore) sur npm mais vient de GitHub.

## Les questions

Le CLI vous pose trois questions :

1. **Frontend** : Next.js ou HTML simple
2. **Mise en forme** : CSS simple ou Tailwind (dernière version)
3. **ProjectX UI** : ajouter les composants, oui ou non

Vous recevez toujours, sans question : next-intl en quatre langues (NL, FR, EN, DE), Prettier et Playwright.

## Démarrer

Votre application se trouve dans le dossier `frontend` :

```bash
cd frontend
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

![Voici votre nouvelle application sur un ordinateur.](/screenshots/projectx-cli/resultaat-desktop.png 'Votre nouvelle application sur un ordinateur')

![Et sur un smartphone.](/screenshots/projectx-cli/resultaat-gsm.png 'Votre nouvelle application sur un smartphone')
