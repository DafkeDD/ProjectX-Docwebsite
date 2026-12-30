---
title: S'inscrire
description:
    Créer un compte en trois étapes. D'abord votre eID avec PIN, puis e-mail, mot de passe et cabinet, puis l'e-mail de
    confirmation.
---

## Étape 1 : votre eID

Insérez votre eID dans le lecteur. Pasport affiche tout de suite à qui appartient la carte (« eID de ... »). Entrez
votre PIN et cliquez sur **Lire l'eID**. La carte signe une question unique de Pasport ; Pasport vérifie cette signature
et le certificat de la carte.

Vous entrez le PIN dans 4 cases, comme le code à 6 chiffres de la 2FA : après chaque chiffre, vous passez à la case
suivante, la touche retour arrière vous ramène en arrière et un PIN collé est réparti sur les cases. Les chiffres
s'affichent sous forme de points.

Votre PIN va uniquement à votre lecteur, via le programme dafke-eid sur votre ordinateur. Si dafke-eid ne fonctionne
pas, s'il n'y a pas de carte dans le lecteur ou si le PIN est faux, Pasport le dit en mots simples (avec le nombre
d'essais restants).

Si cette eID appartient déjà à un compte, cela s'arrête ici : une eID, un compte.

![Étape 1 : l'eID est trouvée, vous entrez votre PIN.](/screenshots/pasport/registreren-eid-fr.jpg 'Étape 1 : l’eID est trouvée, vous entrez votre PIN')

## Étape 2 : votre compte

Pasport vous salue par votre prénom et demande :

- **Adresse e-mail**
- **Mot de passe** : au moins 12 caractères, deux fois
- **Nom de votre cabinet** : Pasport le crée et vous en devenez l'administrateur

![Étape 2 : e-mail, mot de passe et cabinet.](/screenshots/pasport/registreren-account-fr.jpg 'Étape 2 : e-mail, mot de passe et cabinet')

## Étape 3 : confirmer votre e-mail

Vous recevez un e-mail avec un lien valable 24 heures. Cliquez dessus et votre adresse est confirmée. Ce n'est
qu'ensuite que vous pouvez vous connecter. Rien reçu ? L'écran de connexion a un bouton pour le renvoyer.

Si l'adresse e-mail existe déjà, Pasport ne le dit pas à l'écran (ainsi personne ne peut savoir qui a un compte). Le
propriétaire de cette adresse reçoit bien un e-mail.

![Étape 3 : consultez votre boîte mail.](/screenshots/pasport/registreren-mail-fr.jpg 'Étape 3 : consultez votre boîte mail')

## À votre première connexion : 2FA

La première fois que vous vous connectez, vous configurez la vérification en deux étapes :

1. Scannez le code QR avec une app d'authentification (Microsoft Authenticator, Google Authenticator, ...). Si le scan
   ne fonctionne pas, la clé est aussi affichée en texte.
2. Entrez le code à 6 chiffres de l'app.
3. Vous recevez **10 codes de récupération**. Conservez-les bien : vous ne les voyez qu'une fois. Chaque code fonctionne
   une fois, pour quand vous n'avez pas votre téléphone.

![Configurer la 2FA : scannez le code QR et entrez le premier code.](/screenshots/pasport/2fa-instellen-fr.jpg 'Configurer la 2FA : scannez le code QR et entrez le premier code')

Si vous configurez la 2FA sur un téléphone ou une tablette, vous ne pouvez pas scanner le code QR avec le même appareil.
C'est pourquoi un bouton **Ouvrir dans l'app d'authentification** apparaît en haut : il ouvre l'app avec votre compte
déjà rempli.

![Configurer la 2FA sur un téléphone : le bouton ouvre votre app d’authentification.](/screenshots/pasport/2fa-instellen-gsm.jpg 'Configurer la 2FA sur un téléphone : le bouton ouvre votre app d’authentification')

![Les 10 codes de récupération, affichés une seule fois.](/screenshots/pasport/herstelcodes-fr.jpg 'Les 10 codes de récupération, affichés une seule fois')

## Un compte sans eID : uniquement sur invitation

Une app avec une licence, comme KidiCare, peut admettre quelqu'un comme **invité**, par exemple un parent. Pasport lui
envoie un e-mail avec un lien personnel : valable 7 jours, utilisable une fois. Votre adresse e-mail est fixe ; vous
choisissez seulement un mot de passe et vérifiez votre nom. Pas besoin d'eID ni de cabinet, mais la 2FA reste
obligatoire : vous la configurez à la première connexion.

Un invité n'a accès qu'à l'app qui l'a invité, tant qu'elle l'autorise. Si vous devenez plus tard membre d'un cabinet,
vous avez 30 jours pour lire votre eID (voir ci-dessous).

![Un invité crée un compte sans eID.](/screenshots/pasport/gast-account.jpg 'Un invité crée un compte sans eID')

![Le même écran sur un téléphone.](/screenshots/pasport/gast-account-gsm.jpg 'Le même écran sur un téléphone')

## Invité dans un cabinet : votre eID dans les 30 jours

Si un administrateur vous invite dans son cabinet, vous pouvez d'abord créer votre compte sans eID. À l'étape 1, cliquez
sur **Continuer sans eID pour l’instant** et remplissez vous-même vos prénoms et votre nom. Vous êtes tout de suite
membre du cabinet et figurez dans la liste des membres. Dans KidiCare, vous rejoignez **Équipe** de vous-même à votre
première connexion, comme accompagnateur.

![S'inscrire sans eID, avec une invitation.](/screenshots/pasport/registreren-zonder-eid.jpg "S'inscrire sans eID, avec une invitation")

À partir de votre première connexion, vous avez **30 jours** pour lire votre eID. Le tableau de bord indique jusqu'à
quand. **Lire l’eID** le fait tout de suite.

![Le tableau de bord indique le temps qu'il vous reste.](/screenshots/pasport/eid-melding.jpg "Le tableau de bord indique le temps qu'il vous reste")

![L'avis sur un téléphone.](/screenshots/pasport/eid-melding-gsm.jpg "L'avis sur un téléphone")

Une fois les 30 jours passés, Pasport n'affiche plus que l'écran pour lire votre eID, et les autres apps ne vous
laissent plus entrer. Après la lecture, tout fonctionne de nouveau tout de suite. Seul quelqu'un qui a lu son eID peut
inviter des personnes.

![Après 30 jours : lisez d'abord votre eID.](/screenshots/pasport/eid-verlopen.jpg "Après 30 jours : lisez d'abord votre eID")
