---
title: Changer de style
description: Choisissez un autre style sur la page, ou changez le style par défaut de votre projet en une commande.
---

## Sur la page

Avec Next.js, vous choisissez le style dans les **Paramètres** (en haut à droite), avec HTML dans la liste de la page
d'accueil. Il y a six styles : DafkeDD, Neutraal, Oceaan, Roos, Bos et Terra. Si vous choisissez un autre style, les
couleurs et la police changent tout de suite. Le navigateur retient votre choix, même après un rechargement.

## Le style par défaut de votre projet

Le style choisi à l'installation est le style par défaut : c'est celui que voit quelqu'un qui ouvre le site pour la
première fois. Pour un autre style par défaut, inutile de réinstaller. Tapez dans le dossier de votre projet (ou dans
`frontend` lui-même) :

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI stijl dafkedd
```

Sans nom, vous choisissez le style dans une liste. `theme` fonctionne aussi, à la place de `stijl`.

Le CLI modifie le style par défaut dans les fichiers qu'il a créés et les met en forme avec Prettier. Ensuite :

- Renouvelez les captures d'écran du test Playwright avec `npm run test:e2e:update`
- Pour HTML avec Tailwind : `npm run build`

> Le navigateur affiche tout de suite le nouveau style. Un choix sur la page ne vaut que tant que le style du CLI reste
> le même : un nouveau projet sur le même port commence lui aussi avec le style choisi dans le CLI.

## Le même design dans chaque app

Avec Next.js, ProjectX UI est obligatoire (le CLI ne le demande plus), et donc aussi le design ProjectX : chaque app se
ressemble, comme Pasport. Chaque page se trouve dans le même cadre (`frontend/src/components/app`) :

- à gauche une **barre latérale** avec les pages de `src/lib/nav.ts` ; le **bouton hamburger** la replie pour ne garder
  que les icônes (le navigateur s'en souvient ; le nom d'une page apparaît alors dans la couleur d'accent), sur un
  smartphone c'est un menu ;
- en haut au centre le **champ de recherche** (aussi avec Ctrl K ou ⌘K) : il trouve chaque page de `src/lib/nav.ts`, et
  vous ajoutez vos propres résultats dans `src/components/app/search-field.tsx` ;
- en haut la petite **cloche** (celle de ProjectX UI, avec un point rouge) des notifications (branchez vos propres
  notifications dans `src/lib/notifications.ts`) ;
- à droite le **compte** : avec un backend qui gère la connexion votre nom et votre e-mail à côté de votre avatar, avec
  Se déconnecter dans le menu, et toujours les **Paramètres** avec Apparence (clair, sombre ou système), Style et Langue
  dans une seule fenêtre.

Le contenu fait au maximum 1400 px de large.

Une nouvelle page reçoit une ligne dans `src/lib/nav.ts`, avec son nom dans les quatre langues. La CLI ajoute aussi à
votre projet :

- `frontend/DESIGN.md` : le guide de design avec les règles. Uniquement les composants et icônes de ProjectX UI, les
  couleurs uniquement via les tokens (`var(--accent)`, `bg-accent`, `text-text-2`), pas de police à vous, clair et
  sombre, ordinateur et smartphone, et chaque texte dans les quatre langues ;
- la skill `projectx-design` : Claude lit le guide avant chaque modification de l'écran ;
- `npm run check:design` dans `./frontend` : échoue en cas d'autre bibliothèque de composants ou d'icônes, de couleur
  fixe (hex, rgb, hsl), de couleur Tailwind comme `bg-blue-500` ou `text-white`, de police à vous, ou de texte absent
  d'une des quatre langues, de page hors du cadre ou de barre latérale ou supérieure à vous. Chaque erreur indique quoi
  faire à la place ;
- un hook Stop pour Claude Code dans `.claude/settings.json` : tant que `check:design` échoue, Claude ne s'arrête pas
  mais corrige d'abord.

Une nouvelle app réussit tout de suite : la CLI lance `check:design` après l'installation. Si quelque chose ne peut
vraiment pas se faire autrement (p. ex. la couleur d'une marque dans un logo), mettez `design-ok: <pourquoi>` dans un
commentaire sur la même ligne.

### Dans un projet existant

Dans un projet qui existe déjà (Next.js avec ProjectX UI), vous ajoutez le design avec une seule commande, dans le
dossier du projet :

```bash
projectx design
```

Cela ajoute `DESIGN.md`, la skill, `npm run check:design` et le hook Stop, et lance tout de suite le contrôle : vous
voyez ce qui ne correspond pas encore. Le relancer met à jour le guide, la skill et le contrôle vers la dernière
version.

## Toujours une visite guidée

Chaque app reçoit une visite guidée, sans question. Qui utilise l’app pour la première fois la voit automatiquement ;
avec une connexion, c’est après la première connexion. On peut toujours la passer, avec le bouton, la croix ou Échap.
Pour la relancer : en haut à droite, **Visite guidée**.

Chaque page de `src/lib/nav.ts` est automatiquement une étape. Pour une nouvelle page, vous écrivez seulement le texte,
dans les quatre langues :

```json
{ "app": { "tour": { "steps": { "clients": { "title": "Clients", "body": "Tous vos clients." } } } } }
```

- C’est la règle 8 de `DESIGN.md` : `npm run check:design` échoue sans visite guidée, ou si une page n’a pas d’étape.
- Avec une base de données et une connexion, le backend retient par utilisateur qui l’a vue (`POST /api/auth/tour`),
  donc aussi sur un autre appareil. Sinon, le navigateur le retient.
- `e2e/tour.spec.ts` teste toute la visite en quatre langues, sur ordinateur et téléphone.
- Un site HTML n’a pas de cadre commun et donc pas de visite guidée.

![La visite démarre automatiquement.](/screenshots/projectx-cli/rondleiding-welkom.jpg 'La visite démarre automatiquement')

![Chaque étape met en évidence son sujet.](/screenshots/projectx-cli/rondleiding-stap.jpg 'Chaque étape met en évidence son sujet')

![Relancer en haut à droite.](/screenshots/projectx-cli/rondleiding-menu.jpg 'Relancer en haut à droite')

![La visite sur un téléphone.](/screenshots/projectx-cli/rondleiding-stap-gsm.jpg 'La visite sur un téléphone')
