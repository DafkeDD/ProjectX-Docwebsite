---
title: Installation
description: Démarrez un nouveau projet en une commande, directement depuis GitHub.
---

## Ce qu'il vous faut

- **Node.js** 24.7 ou plus récent avec npm
- **Git**, car npx récupère le CLI directement sur GitHub

Rien à installer au préalable : npx télécharge le CLI, l'exécute puis fait le ménage.

## La commande

Ouvrez un terminal dans le dossier où doit se trouver votre projet et tapez :

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI
```

> `--allow-git=all` est nécessaire parce que le CLI ne se trouve pas (encore) sur npm mais vient de GitHub.

## Les questions

Le CLI vous pose ces questions :

1. **Frontend** : Next.js ou HTML simple
2. **Mise en forme** : CSS simple ou Tailwind (dernière version)
3. **Style** : un des thèmes de couleurs de ProjectX UI (DafkeDD, Neutraal, Oceaan, Roos, Bos ou Terra), chacun avec ses
   couleurs et sa police
4. **Backend** : NestJS, Node.js avec Express ou pas de backend (voir [Backend](/projectx-cli/backend))
5. **Base de données** : avec un backend PostgreSQL ou aucune, dans Docker ou en local, et le nom de la base de données
   (voir [Base de données](/projectx-cli/database))
6. **Terraform** : où vous voulez déployer (Docker, Google Cloud, AWS ou Azure), ou non (voir [Terraform](/projectx-cli/terraform))
7. **Push** : vers GitHub ou non, et pour GitHub le nom du dépôt (voir [Pousser vers GitHub](/projectx-cli/github))

Le CLI installe ensuite tout en une fois, avec une seule barre de progression. Si vous avez choisi GitHub, il demande à
la fin si vous voulez pousser maintenant.

## Ce que vous recevez toujours

Sans question :

- **ProjectX UI** (avec Next.js, toujours) : tous les composants dans `src/components/ui`, et chaque page dans le même
  cadre que Pasport : une barre latérale à gauche (repliable avec le bouton hamburger), le champ de recherche (Ctrl K)
  et la cloche des notifications en haut et le compte à droite avec les **Paramètres** (clair/sombre, le style et la
  langue). Voir [Le même design dans chaque app](/projectx-cli/stijl)
- **Une page d'accueil** : avec HTML une carte au centre de l'écran, où vous changez la langue, le style et clair/sombre
- **Clair et sombre** : suit votre système par défaut, le bouton retient votre choix
- **Quatre langues** : NL, FR, EN et DE (avec next-intl pour Next.js)
- **Prettier** avec des réglages fixes, et **Playwright**, qui teste chaque langue sur ordinateur et smartphone

À la fin, le CLI teste lui-même votre nouvelle application : `npm run dev` doit démarrer sans erreurs et le test
Playwright doit réussir. Ensuite il fait le ménage : Next.js laisse un dossier `cache` vide pendant ce test, qui est
supprimé (un dossier qui contient quelque chose reste toujours).

## Chaque bouton a un test

Ce n'est pas un choix mais une règle, dans chaque projet du CLI (Next.js et HTML) : tout ce que vous pouvez cliquer ou
remplir dans l'application a un test Playwright. Dans `./frontend` vous recevez :

- `TESTS.md` : les règles. Chaque bouton, lien, champ, choix et élément de menu reçoit un `data-testid`, et un test dans
  `e2e/` le clique ou le remplit et vérifie ce qui se passe, y compris les cas d'erreur, sur ordinateur et smartphone ;
- la skill `projectx-tests` : Claude lit les règles avant chaque modification de l'écran ;
- `npm run check:tests` : échoue quand quelque chose n'a pas de `data-testid`, ou quand un `data-testid` ne se trouve
  dans aucun test. Chaque erreur indique le fichier et la ligne ;
- un hook Stop pour Claude Code dans `.claude/settings.json` : tant que `check:tests` échoue, Claude ne s'arrête pas
  mais écrit d'abord le test.

Une nouvelle application réussit tout de suite : le CLI exécute `check:tests` avant l'autotest. `check:tests` vérifie
qu'un test existe ; s'il réussit, vous le voyez avec `npm run test:e2e`. Si quelque chose ne peut vraiment pas être
testé, mettez `test-ok: <pourquoi>` dans un commentaire dans l'élément.

```bash
npm run check:tests
npm run test:e2e
```

Pour regarder pendant que les tests tournent, lancez-les avec un navigateur visible :

```bash
npx playwright test --headed --project=desktop
```

## Tout tester en une fois

Dans le dossier racine de votre projet, une seule commande teste tout : d'abord le backend (`check:api`, build et les
tests), puis le frontend (`check:tests`, `check:design` et les tests Playwright). Un échec n'arrête pas le reste ; à la
fin, vous voyez pour chaque étape si elle a réussi, et la commande échoue si quelque chose est rouge.

```bash
npm test               # tout
npm test -- backend    # seulement le backend
npm test -- frontend   # seulement le frontend
```

## Démarrer

Votre application se trouve dans le dossier `frontend` :

```bash
cd frontend
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000). Si vous avez choisi un backend, démarrez-le dans un
deuxième terminal (voir [Backend](/projectx-cli/backend)).

![Voici votre nouvelle application sur un ordinateur.](/screenshots/projectx-cli/resultaat-desktop.png 'Votre nouvelle application sur un ordinateur')

![Et sur un smartphone.](/screenshots/projectx-cli/resultaat-gsm.png 'Votre nouvelle application sur un smartphone')
