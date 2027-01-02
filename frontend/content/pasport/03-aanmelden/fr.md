---
title: Se connecter
description: Deux façons de se connecter. E-mail et mot de passe avec un code de votre app, ou votre eID avec PIN.
---

## Avec e-mail et mot de passe

1. L'onglet **E-mail** est déjà ouvert : entrez votre adresse e-mail et votre mot de passe.
2. Entrez le code à 6 chiffres de votre app d'authentification.

Pas votre téléphone sous la main ? Cliquez sur **Utiliser un code de récupération** et entrez un de vos codes. Chaque
code ne fonctionne qu'une fois ; la page d'accueil indique combien il vous en reste.

Si votre adresse ou votre mot de passe est faux, Pasport dit seulement que la combinaison est incorrecte (pas lequel des
deux). Après 5 tentatives erronées, vous devez attendre un quart d'heure.

![Connexion avec e-mail et mot de passe.](/screenshots/pasport/aanmelden-wachtwoord-fr.jpg 'Connexion avec e-mail et mot de passe')

![Ensuite le code de votre app d'authentification.](/screenshots/pasport/2fa-code-fr.jpg 'Ensuite le code de votre app d’authentification')

## Avec votre eID

1. Choisissez l'onglet **eID** en haut et insérez votre carte dans le lecteur. Si vous avez choisi l'eID la dernière
   fois, cet onglet est déjà ouvert.
2. Entrez votre PIN et cliquez sur **Se connecter avec l'eID**.

Vous entrez le PIN dans 4 cases, comme le code à 6 chiffres de la 2FA : après chaque chiffre, vous passez à la case
suivante, la touche retour arrière vous ramène en arrière et un PIN collé est réparti sur les cases. Les chiffres
s'affichent sous forme de points.

Une eID avec PIN est déjà une deuxième étape à elle seule (quelque chose que vous avez et quelque chose que vous savez),
aucun code de l'app n'est donc nécessaire. Votre adresse e-mail doit cependant être confirmée.

![Connexion avec votre eID et votre PIN.](/screenshots/pasport/aanmelden-eid-fr.jpg 'Connexion avec votre eID et votre PIN')

## Après la connexion

La page d'accueil affiche votre nom, votre adresse e-mail, si votre eID est vérifiée, votre cabinet et votre rôle
(administrateur ou utilisateur), et le nombre de codes de récupération restants. **Se déconnecter** termine la session.
Une session reste valable 8 heures.

En haut à droite de chaque écran, vous choisissez la langue et clair ou sombre.

![Connecté : vos données, votre cabinet et vos codes de récupération.](/screenshots/pasport/aangemeld-fr.jpg 'Connecté : vos données, votre cabinet et vos codes de récupération')

![Et voici à quoi cela ressemble sur un téléphone.](/screenshots/pasport/aanmelden-gsm.jpg 'Et voici à quoi cela ressemble sur un téléphone')

## La visite guidée

La première fois que vous arrivez sur l'Aperçu, une courte visite guidée démarre d'elle-même. Elle passe de page en page
et met en évidence ce dont il s'agit, avec une explication à côté. Vous ne voyez que les étapes sur ce que vous pouvez
utiliser : un utilisateur en a moins qu'un administrateur ou un superadmin.

1. Avec **Suivant** et **Retour**, vous parcourez les étapes ; avec **Commencer**, vous terminez.
2. Pas envie ? Cliquez sur **Passer**, sur la croix, ou appuyez sur Échap.

Ensuite, elle ne démarre plus d'elle-même, même dans un autre navigateur. Pour la revoir, cliquez sur votre nom en haut
à droite et choisissez **Visite guidée**.

![La visite démarre à votre première connexion.](/screenshots/pasport/rondleiding-welkom-fr.jpg 'La visite démarre à votre première connexion')

![Chaque étape met en évidence ce dont il s’agit.](/screenshots/pasport/rondleiding-stap-fr.jpg 'Chaque étape met en évidence ce dont il s’agit')

![La relancer via votre nom en haut à droite.](/screenshots/pasport/rondleiding-menu-fr.jpg 'La relancer via votre nom en haut à droite')

![La visite guidée sur un téléphone.](/screenshots/pasport/rondleiding-gsm.jpg 'La visite guidée sur un téléphone')

Si l’explication ne tient pas à côté, comme pour une très longue carte, elle s’affiche par-dessus, en bas.

![L’étape sur vos données.](/screenshots/pasport/rondleiding-gegevens.jpg 'L’étape sur vos données')

![L’étape sur vos données sur un téléphone.](/screenshots/pasport/rondleiding-gegevens-gsm.jpg 'L’étape sur vos données sur un téléphone')

## Mot de passe oublié

Lors de la connexion par e-mail, cliquez sur **Mot de passe oublié ?** et indiquez votre adresse e-mail. Vous recevez un
lien valable 1 heure, qui ne fonctionne qu'une fois. Avec ce lien, vous choisissez un nouveau mot de passe (au moins 12
caractères). Toutes vos sessions sont déconnectées, et à la connexion Pasport demande toujours votre code 2FA. Pasport
donne toujours la même réponse, même pour une adresse sans compte : ainsi personne ne peut savoir qui a un compte.

## Votre compte

Cliquez sur votre nom en haut à droite et choisissez **Compte**. Vous voyez votre adresse e-mail et votre mot de passe,
chacun avec un bouton **Modifier** qui ouvre sa propre fenêtre. Vous confirmez chaque modification avec le code de votre
application d'authentification (2FA) :

- **Changer l'adresse e-mail** : indiquez la nouvelle adresse et votre code 2FA. La nouvelle adresse reçoit un lien pour
  la confirmer (valable 24 heures) ; ce n'est qu'ensuite que vous vous connectez avec elle. Votre ancienne adresse
  reçoit un message.
- **Changer le mot de passe** : avec votre mot de passe actuel. Vos autres sessions sont déconnectées, et vous recevez
  un message par e-mail. Mot de passe actuel oublié ? Utilisez le lien **Mot de passe actuel oublié ?**.
