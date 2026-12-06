---
title: Changer de style
description: Choisissez un autre style sur la page, ou changez le style par défaut de votre projet en une commande.
---

## Sur la page

La page d'accueil a une liste avec les six styles : DafkeDD, Neutraal, Oceaan, Roos, Bos et Terra. Si vous choisissez un
autre style, les couleurs et la police changent tout de suite. Le navigateur retient votre choix, même après un
rechargement.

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
