---
title: Le programme eID
description: Le programme dafke-eid sur le PC : son rôle, la page de test et comment tester la nouvelle version en Rust.
---

## À quoi sert-il ?

Un site web ne peut pas parler lui-même à un lecteur de cartes. C’est pourquoi un petit programme, **dafke-eid**, tourne
sur le PC. Il lit la carte et ne la transmet qu’aux sites de sa liste. Votre code PIN et les données de votre carte ne
sont pas conservés et n’apparaissent pas dans le journal.

## La page de test

Ouvrez le raccourci **DafkeDD eID testen** ou allez sur `http://127.0.0.1:47820`. Vous y voyez si le programme tourne,
quels sites peuvent l’utiliser et si votre carte est lue. La page elle-même est en néerlandais.

![La page de test après la lecture d’une carte virtuelle.](/screenshots/pasport/eid-testpagina.jpg 'La page de test, avec la carte virtuelle')

**Platform** indique la version active : `Node` (la version normale) ou `Rust` (la nouvelle version de test).

## La nouvelle version en Rust

Le programme est réécrit en Rust. Il fait la même chose, mais il est beaucoup plus petit et utilise moins de mémoire.
L’installation normale garde la version Node jusqu’à ce que la nouvelle soit testée avec une vraie carte.

Pour tester la nouvelle version :

1. Sur GitHub, dans **ProjectX-eID**, ouvrez l’onglet **Actions** et choisissez la dernière exécution réussie de **CI**.
2. Téléchargez **windows-setup-rust** en bas, décompressez-le et ouvrez `projectx-eid-setup-rust.exe`. Il s’installe
   par-dessus la version normale ; vos réglages sont conservés.
3. Vérifiez que la page de test affiche `Rust` à côté de **Platform**.
4. Cliquez sur **Test lezen**, retirez votre carte et réinsérez-la.
5. Connectez-vous à Pasport avec votre eID et votre code PIN.

Un problème ? Relancez simplement l’installation normale : elle remet la version Node.

## L’icône à côté de l’horloge

Sous Windows, la version Rust affiche une icône à côté de l’horloge. Si vous ne la voyez pas, cliquez sur la flèche
**^**. Cliquez sur l’icône pour ouvrir le menu (en néerlandais) :

- si le programme tourne, quel lecteur est branché et s’il contient une carte
- si chaque appareil est connecté
- des boutons pour la page de test eID (**eID testen**), la page des appareils (**Toestellen testen**) et le journal
  (**Logbestand openen**)
- **Stoppen** (arrêter) : le programme redémarre à votre prochaine connexion à Windows

![L’icône avec un point vert et un point orange.](/screenshots/pasport/eid-icoontje.png 'Vert : le programme tourne. Orange : un appareil n’est pas connecté')

Si l’icône ne peut pas s’afficher, le programme continue de tourner.

## Tester les appareils

La version Rust a aussi une page de test pour les appareils médicaux, comme un autoréfractomètre : allez sur
`http://127.0.0.1:47820/toestellen`. Aucun autre logiciel n’est nécessaire. La page elle-même est en néerlandais.

1. Ajoutez un appareil. Choisissez **COM-poort** s’il est relié au PC par un câble, ou **Map met bestanden** s’il
   enregistre ses mesures sous forme de fichiers dans un dossier.
2. Vérifiez qu’il est indiqué **verbonden** (connecté). Sinon, la raison est affichée en dessous.
3. Appuyez sur imprimer ou envoyer sur l’appareil. La mesure apparaît en bas.

![La page de test des appareils.](/screenshots/pasport/toestellen-testpagina.jpg 'Un appareil sur un port COM, un dossier de fichiers XML et une mesure simulée')

Pas d’appareil sous la main ? **Meting nabootsen** simule une mesure. Rien n’est conservé : fermez la page et les
mesures disparaissent.
