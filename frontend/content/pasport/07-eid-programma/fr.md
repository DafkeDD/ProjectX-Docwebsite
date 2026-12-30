---
title: Le programme eID
description: Le programme dafke-eid sur le PC : installation, page de test, icône et test des appareils.
---

## À quoi sert-il ?

Un site web ne peut pas parler lui-même à un lecteur de cartes. C’est pourquoi un petit programme, **dafke-eid**, tourne
sur le PC. Il lit la carte et ne la transmet qu’aux sites de sa liste. Votre code PIN et les données de votre carte ne
sont pas conservés et n’apparaissent pas dans le journal.

## La page de test

Ouvrez le raccourci **DafkeDD eID testen** ou allez sur `http://127.0.0.1:47820`. Vous y voyez si le programme tourne,
quels sites peuvent l’utiliser et si votre carte est lue. La page elle-même est en néerlandais.

![La page de test après la lecture d’une carte virtuelle.](/screenshots/pasport/eid-testpagina.jpg 'La page de test, avec la carte virtuelle')

**Platform** indique la version active : `Rust` (à partir de 0.2.1) ou `Node` (plus ancienne).

## Installer ou mettre à jour

1. Téléchargez l’installation sur la [page de téléchargement](https://prod.dafkedd.be/download) ou dans la
   [dernière version](https://github.com/DafkeDD/ProjectX-eID/releases/latest).
2. Ouvrez-la. Aucun droit d’administrateur n’est nécessaire. Windows peut afficher un avertissement, car l’installation
   n’est pas signée : choisissez **Informations complémentaires**, puis **Exécuter quand même**.
3. Vous aviez déjà une version ? Elle est mise à jour et vos réglages sont conservés.

Depuis la version 0.1.4 de l’installation, le programme est réécrit en Rust. Il fait la même chose, mais l’installation
pèse 2 Mo au lieu de 23 Mo et il utilise moins de mémoire.

Si le programme ne tourne pas sur votre ordinateur, ou s’il est trop ancien, Pasport le dit là où vous lisez votre eID.
En dessous, le bouton **Télécharger le programme eID** télécharge l’installation de la version Rust. Sur un téléphone ou
une tablette, pas de bouton, mais l’explication que la lecture de l’eID ne se fait que sur un ordinateur, avec un
lecteur de cartes et le programme dafke-eid.

![Pasport affiche un bouton pour télécharger le programme.](/screenshots/pasport/eid-download.jpg 'Pasport affiche un bouton pour télécharger le programme')

![La même chose sur un téléphone.](/screenshots/pasport/eid-download-gsm.jpg 'Sur un téléphone : seulement l’explication')

## L’icône à côté de l’horloge

Sous Windows, le programme affiche une icône à côté de l’horloge. Si vous ne la voyez pas, cliquez sur la flèche **^**.
Cliquez sur l’icône pour ouvrir le menu (en néerlandais) :

- si le programme tourne, quel lecteur est branché et s’il contient une carte
- si chaque appareil est connecté
- des boutons pour la page de test eID (**eID testen**), la page des appareils (**Toestellen testen**), la page des
  imprimantes (**Printers**) et le journal (**Logbestand openen**)
- **Stoppen** (arrêter) : le programme redémarre à votre prochaine connexion à Windows

![L’icône avec un point vert et un point orange.](/screenshots/pasport/eid-icoontje.png 'Vert : le programme tourne. Orange : un appareil n’est pas connecté')

Si l’icône ne peut pas s’afficher, le programme continue de tourner.

## Tester les appareils

Le programme a aussi une page de test pour les appareils médicaux, comme un autoréfractomètre : allez sur
`http://127.0.0.1:47820/toestellen`. Aucun autre logiciel n’est nécessaire. La page elle-même est en néerlandais.

1. Ajoutez un appareil. Choisissez **COM-poort** s’il est relié au PC par un câble, ou **Map met bestanden** s’il
   enregistre ses mesures sous forme de fichiers dans un dossier.
2. Vérifiez qu’il est indiqué **verbonden** (connecté). Sinon, la raison est affichée en dessous.
3. Appuyez sur imprimer ou envoyer sur l’appareil. La mesure apparaît en bas.

![La page de test des appareils.](/screenshots/pasport/toestellen-testpagina.jpg 'Un appareil sur un port COM, un dossier de fichiers XML et une mesure simulée')

Pas d’appareil sous la main ? **Meting nabootsen** simule une mesure. Rien n’est conservé : fermez la page et les
mesures disparaissent.

### Nidek Tonoref II ou III

Choisissez le Tonoref sous **Soort toestel** (type d’appareil) et réglez I/F MODE sur `NCP10` sur l’appareil, avec 9600
bauds et 8 bits. Les valeurs s’affichent alors pour chaque œil. Une mesure incomplète ou dont la somme de contrôle est
fausse est entièrement refusée.

![Une mesure lue depuis un Tonoref.](/screenshots/pasport/eid-toestellen-tonoref.png 'Une mesure simulée : réfraction, kératométrie et pression oculaire par œil')

### Les fichiers d’un dossier

Avec **Map met bestanden**, choisissez le dossier avec **Bladeren…** (parcourir).

![Choisir un dossier.](/screenshots/pasport/eid-toestellen-verkenner.png 'Allez au dossier où l’appareil enregistre ses mesures')

Seuls les nouveaux fichiers arrivent d’eux-mêmes. Avec **Bestanden** (fichiers), vous consultez les anciens, vous les
récupérez comme mesure ou vous ouvrez le dossier dans l’Explorateur. Pour les fichiers XML d’un Tonoref, les valeurs
s’affichent pour chaque œil. Le programme ne modifie rien dans le dossier.

![Les fichiers d’un dossier.](/screenshots/pasport/eid-toestellen-bestanden.png 'Consulter un fichier du Tonoref sans le récupérer')

### Les mesures dans un site web

Un site web ne reçoit les mesures que si vous ajoutez son adresse sous **Websites die metingen krijgen**. Cette liste
est distincte des sites qui peuvent lire votre eID.

![Autoriser un site web à recevoir les mesures.](/screenshots/pasport/eid-toestellen-websites.png 'Seuls les sites de cette liste reçoivent les mesures')

## Imprimer sans fenêtre

Sur `http://127.0.0.1:47820/printers`, vous attribuez une imprimante fixe à chaque type de document. Les sites que vous
y autorisez impriment alors sans fenêtre d’impression. Cela fonctionne sous Windows, avec toute imprimante installée sur
votre PC. La page elle-même est en néerlandais.

1. Donnez un nom au type de document, comme **Voorschrift** (ordonnance), et choisissez **Document (PDF)**, **Etiket**
   (étiquette) ou **Ticket**.
2. Choisissez l’imprimante et, si vous le souhaitez, le bac, le papier et le recto ou recto verso. Pour une étiquette,
   indiquez ses dimensions.
3. Cliquez sur **Test afdrukken** (imprimer un test) pour vérifier le résultat.
4. Ajoutez l’adresse du site web sous **Websites die mogen afdrukken**.

![La page des imprimantes.](/screenshots/pasport/eid-printers.png 'Une imprimante et un bac fixes pour les ordonnances, et une imprimante d’étiquettes pour les montures')

Une imprimante de tickets coupe le papier si vous l’activez dans Windows, dans les options d’impression de l’imprimante.
