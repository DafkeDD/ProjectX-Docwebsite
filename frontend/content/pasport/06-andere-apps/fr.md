---
title: Connexion à d'autres apps (OIDC)
description:
    Pasport est un serveur OpenID Connect. Les autres apps se connectent via Pasport ; l'inscription se fait uniquement
    chez Pasport.
---

## Fonctionnement

Pasport est le seul endroit où vous créez un compte et prouvez votre identité (eID, e-mail, 2FA). Toutes les autres apps
se connectent via Pasport, avec OpenID Connect (Authorization Code avec PKCE) :

1. Dans l'app, vous cliquez sur **Se connecter**. L'app vous envoie vers Pasport.
2. Si vous n'êtes pas encore connecté, vous vous connectez chez Pasport (eID + PIN, ou e-mail + mot de passe + 2FA).
   Pasport indique pour quelle app : « Vous vous connectez à Notes. »
3. Pasport vous renvoie vers l'app avec un code. Le serveur de l'app échange ce code contre des jetons et sait qui vous
   êtes, avec votre cabinet et votre rôle.

Si vous êtes déjà connecté chez Pasport (une session dure 8 heures), vous revenez directement dans l'app, sans
formulaire. Une seule connexion suffit pour toutes les apps.

Si vous cliquez sur **S'inscrire** dans l'app, vous arrivez sur l'écran d'inscription de Pasport. Après l'inscription
(eID, confirmation de l'e-mail, 2FA), vous continuez vers l'app.

## Lier une app avec un code de liaison

`davey@itworxs.be` est toujours superadmin (d'autres superadmins : `PASPORT_SUPERADMINS=a@b.be,c@d.be` dans
`backend/.env`). Après la connexion, chacun arrive sur le tableau de bord (`/dashboard`), avec une barre latérale à
gauche. **Aperçu** montre vos données ; un superadmin y voit aussi les chiffres et les derniers codes, et dispose en
plus de **Apps**, **Codes de liaison**, **Utilisateurs** (tous les comptes, avec eID, 2FA et la dernière connexion) et
**Tenants** (les organisations avec leurs administrateurs et membres ; cliquez sur un tenant pour voir ses membres). Sur
la page d'un tenant, un superadmin peut le **bloquer** (après confirmation) puis le **débloquer**. Quiconque
n'appartient qu'à des tenants bloqués ne peut plus se connecter (par mot de passe ou eID) et est aussitôt déconnecté
partout ; les apps ne reçoivent plus un tenant bloqué dans le scope `organizations`. Les superadmins ne sont jamais
exclus. Sur un smartphone, la barre latérale se trouve derrière le menu en haut à gauche. Le **champ de recherche** en
haut (ou Ctrl K, ⌘K sur un Mac) trouve chaque page et, pour un superadmin, aussi les utilisateurs, les tenants et les
apps. En haut à droite, une **cloche** affiche vos notifications (elle sonne à chaque nouvelle notification) (le nombre
indique ce que vous n’avez pas encore lu) : un message de bienvenue, une connexion avec un code de récupération et, pour
un superadmin, chaque app qui se lie. Cliquer sur une notification ouvre la page correspondante ; **Tout marquer comme
lu** remet le nombre à zéro. Votre nom est juste à côté : son menu ouvre les **Paramètres** (une seule fenêtre avec
Apparence, clair, sombre ou comme votre système, et Langue) et vous déconnecte. Le bouton hamburger en haut à gauche ne
garde que les icônes ; votre navigateur s’en souvient. Pour lier une app :

1. Cliquez sur **Nouveau code de liaison** (dans Codes de liaison ou Apps). Dans la fenêtre, indiquez éventuellement le
   nom de l'app et cliquez sur **Créer un code de liaison**. Vous ne voyez le code (par ex. `PSP-ABCD-EFGH-JKMN-PQRS`)
   qu'une fois, avec l'adresse du serveur de connexion ; l'icône de copie le met dans le presse-papiers. Il est valable
   24 heures. **Créer un nouveau code** en crée tout de suite un autre, **Terminé** ferme la fenêtre.
2. Donnez le code à l'app. La ProjectX CLI le demande sous **Se brancher sur un serveur OIDC** ; une autre app l'envoie
   elle-même à `POST /oidc/register` :

```json
{
    "code": "PSP-ABCD-EFGH-JKMN-PQRS",
    "client_name": "Notes",
    "redirect_uris": ["https://notes.dafkedd.be/callback"],
    "post_logout_redirect_uris": ["https://notes.dafkedd.be/"]
}
```

3. Pasport répond avec le `client_id` et le `client_secret` (avec `"token_endpoint_auth_method": "none"`, une app
   publique, sans secret). Dès lors, le code est **Utilisé** et inutilisable, et l'app figure sous **Apps liées**.

Sous **Codes de liaison**, vous pouvez **supprimer** chaque code, même utilisé ou expiré. Un code ouvert cesse aussitôt
de fonctionner ; l'app d'un code utilisé reste liée. Si cette app n'existe plus, c'est indiqué près du code.

![Chaque code de liaison peut être supprimé.](/screenshots/pasport/koppelcodes-verwijderen.jpg 'Supprimer des codes de liaison')

![Supprimer des codes de liaison sur un smartphone.](/screenshots/pasport/koppelcodes-verwijderen-gsm.jpg 'Supprimer des codes de liaison sur un smartphone')

Sous **Apps**, vous supprimez une app : plus personne ne peut s'y connecter via Pasport et ses jetons expirent. Si des
tenants ont une licence ou une démo pour l'app, la fenêtre indique combien, et vous tapez d'abord le nom de l'app. Les
licences, paiements et codes de réduction de l'app sont aussi supprimés ; les factures sont conservées. Pasport n'efface
pas les bases de données de l'app elle-même. Via l'API, il faut alors ajouter `?licenses=delete`, sinon vous recevez
`409 app-has-licenses`.

![Supprimer une app avec une licence : tapez d'abord le nom.](/screenshots/pasport/app-verwijderen.jpg 'Supprimer une app')

![Supprimer une app sur un smartphone.](/screenshots/pasport/app-verwijderen-gsm.jpg 'Supprimer une app sur un smartphone')

Un code faux donne `401 invalid_link_code` ; après 10 codes faux en 15 minutes, Pasport refuse un moment (`429`).

## Créer des tenants et inviter des personnes

Un superadmin crée un tenant avec **Nouveau tenant** dans Tenants : une fenêtre avec le nom et, en dessous, les
personnes que vous invitez tout de suite. Cherchez un compte existant par nom ou adresse e-mail, ou tapez une nouvelle
adresse, et choisissez **Utilisateur** ou **Administrateur** pour chaque personne ; au moins un administrateur est
nécessaire. Sur la page d'un tenant, **Inviter quelqu’un** (à côté de Bloquer) ouvre la même liste, pour inviter
plusieurs personnes à la fois. Pasport envoie à chacune un e-mail avec un lien (valable 7 jours, une seule fois). Qui a
déjà un compte se connecte et clique sur **Accepter l’invitation**. Qui n'en a pas en crée un, avec son eID ou d'abord
sans (il la lit alors dans les 30 jours, voir S'inscrire), sans pratique propre, et est membre tout de suite (l'e-mail a
déjà confirmé l'adresse). Les invitations ouvertes figurent sous les membres ; **Révoquer** rend le lien invalide.
**Renvoyer** envoie un nouvel e-mail avec un nouveau lien (même rôle, de nouveau valable 7 jours) ; l’ancien lien ne
fonctionne plus.

![Renvoyer ou révoquer.](/screenshots/pasport/uitnodiging-opnieuw.jpg 'Renvoyer ou révoquer')

![La même chose sur un téléphone.](/screenshots/pasport/uitnodiging-opnieuw-gsm.jpg 'La même chose sur un téléphone')

Un administrateur de tenant (pas superadmin) voit aussi **Tenants**, avec uniquement ses propres tenants, et y invite
ses collègues ; il tape leur adresse e-mail, car seul un superadmin voit la liste des comptes.

Seul quelqu’un qui a déjà lu son eID peut inviter des personnes ou créer un tenant. Une même adresse e-mail peut être
invitée dans plusieurs tenants ; une nouvelle invitation ne remplace qu’une invitation plus ancienne pour le même
tenant.

## Membres, rôles et qui peut acheter des licences

Sur la page d'un tenant, un administrateur gère les membres. Pour chaque membre, il choisit le rôle, **Administrateur**
ou **Utilisateur**, et avec l'interrupteur **Peut acheter** si un administrateur peut acheter des licences. Seul un
administrateur autorisé voit **Acheter des apps** et les boutons pour acheter des licences ; le backend refuse tous les
autres (`403 not-buyer`). Le premier administrateur d'un tenant peut acheter tout de suite ; celui qui devient
administrateur plus tard ne le peut qu'une fois qu'un administrateur l'active. Celui qui devient utilisateur ne peut
plus acheter. Un tenant garde toujours au moins un administrateur (`409 last-admin`) et au moins un administrateur qui
peut acheter (`409 last-buyer`). Un superadmin peut toujours acheter. Sous le nom en haut à droite figure
**Superadmin**, **Administrateur** ou **Utilisateur**.

## Gérer les utilisateurs (superadmin)

Dans **Utilisateurs**, un superadmin clique sur un nom. La page de cet utilisateur indique si l'eID a été lue (et
quand), si la 2FA est activée, si l'adresse e-mail est confirmée, quand il s'est connecté pour la dernière fois, combien
de sessions sont ouvertes, et dans quels tenants il se trouve avec quel rôle. Chaque action demande d'abord une
confirmation :

- **Réinitialiser le mot de passe :** un e-mail avec un lien pour choisir un nouveau mot de passe (valable 1 heure),
  comme pour Mot de passe oublié.
- **Réinitialiser la 2FA :** pour qui a perdu son application d'authentification. La 2FA est supprimée, il est
  déconnecté partout et configure à nouveau la 2FA à la prochaine connexion.
- **Bloquer :** il ne peut plus se connecter à Pasport ni aux apps (avec mot de passe ou eID : `403 account-blocked`) et
  il est déconnecté partout immédiatement. La liste affiche **Bloqué** à côté de son nom. **Débloquer** annule le
  blocage. Un superadmin ne peut pas être bloqué.

## Licences et codes de réduction

Chaque app est multitenant : chaque tenant a sa propre base de données, par app. Pasport garde la trace de quel tenant a
quelle app, combien de licences et le nom de la base de données.

- **Fixer un prix.** Dans **Apps**, un superadmin clique sur **Prix** : un prix par licence par mois, HTVA (p. ex.
  `12,50`) et une courte description. Sans prix, l'app est gratuite et tout le monde peut l'utiliser, sans licence.
- **Publier.** Une app avec un prix n'apparaît dans **Acheter des apps** qu'une fois publiée par un superadmin : sous
  **Apps**, l'interrupteur de la colonne **Dans la boutique**. Ce n'est qu'alors qu'un tenant peut l'acheter ou demander
  une démo. Une app gratuite ne peut pas être publiée (l'interrupteur est désactivé, avec une explication). Si vous
  retirez une app de la boutique, aucun nouveau tenant ne peut l'acheter ; un tenant qui a déjà une licence la garde et
  peut la prolonger ou en changer le nombre. Les apps qui avaient déjà un prix avant cet interrupteur sont publiées.
- **Testeurs.** Pour faire tester une app avant sa publication, cliquez sur **Testeurs** sous **Apps** et ajoutez
  quelqu'un avec l'adresse e-mail de son compte (une adresse inconnue donne une erreur). Pour un testeur, l'app se
  comporte comme si elle était publiée : elle apparaît dans **Acheter des apps**, et le testeur peut demander une démo
  ou acheter des licences pour un tenant où il peut acheter. S'il ouvre l'app sans licence, il peut demander une démo
  sur l'écran **Pas de licence**. **Retirer** l'enlève de la liste ; une licence ou une démo que son tenant a déjà
  reste.
- **Acheter des apps.** Un administrateur autorisé à acheter des licences voit **Acheter des apps** dans le menu :
  chaque app publiée, sous forme de carte avec sa description et le prix par licence (avec plusieurs tenants : un onglet
  par tenant). **Acheter des licences** (ou **Modifier le nombre**) ouvre une fenêtre : le nombre et éventuellement un
  code de réduction ; mensuel ou annuel, et Pasport affiche tout de suite le coût : le montant HTVA, la TVA (21 %), le
  total, et jusqu'à quand la licence court alors. La page du tenant affiche **Licences**, uniquement les apps pour
  lesquelles le tenant a des licences (aucune : un bouton vers Acheter des apps) : combien il y en a, combien sont
  utilisées, la réduction et (derrière l'icône en forme d'œil) le nom de la base de données (`<app>_<tenant>`, p. ex.
  `notities_praktijk_de_linde`). Seul quelqu'un qui a lu son eID peut acheter. Le paiement passe par la page de paiement
  (voir [Facturation](#facturation)).
- **Qui a accès.** Chaque membre du tenant reçoit l'app automatiquement, avec son rôle dans le tenant comme rôle dans
  l'app (`admin` ou `user`), tant qu'il y a des licences : les premiers membres d'abord. Sans licence (et sans être
  superadmin), la connexion donne `access_denied`.
- **Bloquer.** Un superadmin clique sur **Bloquer** pour une licence (après confirmation). Plus personne de ce tenant ne
  peut alors se connecter à cette app, et un refresh token donne `invalid_grant`. **Débloquer** annule cela.
- **Codes de réduction.** Dans **Codes de réduction**, un superadmin crée un code. Pasport choisit toujours le code
  lui-même (p. ex. `K7QM-2XPA`), pour que le même code n'existe jamais deux fois. Vous choisissez un pourcentage
  (**Gratuit** le met à 100 %), une app ou toutes les apps (aussi une app encore gratuite), et éventuellement un maximum
  et une date de fin. La fenêtre affiche ensuite le nouveau code, avec un bouton pour le copier ; il figure aussi dans
  la liste. Un tenant utilise un code une seule fois. L'interrupteur désactive ou réactive un code.

![Créer un code de réduction : le pourcentage, l’app, un maximum et une date de fin.](/screenshots/pasport/kortingscode-maken-fr.jpg 'Créer un code de réduction : le pourcentage, l’app, un maximum et une date de fin')

![Le nouveau code de réduction créé par Pasport, avec un bouton pour le copier.](/screenshots/pasport/kortingscode-klaar-fr.jpg 'Le nouveau code de réduction créé par Pasport, avec un bouton pour le copier')

L'app reçoit les tenants de l'utilisateur dans la claim `tenants`, dans le jeton d'identité et le jeton d'accès :

```json
"tenants": [
    { "id": "…", "name": "Cabinet De Linde", "role": "admin", "database": "notes_cabinet_de_linde" }
]
```

L'app ouvre alors la base de données du tenant (et la crée si elle n'existe pas encore).

## Un superadmin dans chaque app

Un superadmin peut entrer dans chaque app qui se connecte via Pasport, même sans licence, et choisit lui-même dans quel
tenant il travaille. Il peut ainsi offrir du support. L'ID token contient alors `"superadmin": true` ; l'app ne doit pas
tenir sa propre liste de superadmins. Les tenants dont il n'est pas membre ne figurent pas dans `tenants`. Le serveur de
l'app les demande à Pasport, avec son `client_id` et son secret :

```bash
curl -u "<client_id>:<client_secret>" https://pasport.dafkedd.be/oidc/tenants
```

```json
{
    "tenants": [{ "id": "…", "name": "Cabinet De Linde", "database": "notes_cabinet_de_linde", "blocked": false }]
}
```

Vous recevez chaque tenant avec une licence (ou une démo) pour cette app, jamais ceux d'une autre app. Avec
`"blocked": true`, le tenant ou sa licence est bloqué : ses membres ne peuvent plus entrer, un superadmin bien. Un
secret erroné, ou une app publique (sans secret), donne `401`.

Dans **KidiCare**, un superadmin voit après la connexion **Choisissez une crèche** : toutes les crèches avec une
licence, même celles où personne ne s'est encore connecté. Un clic et vous y travaillez comme administrateur ; **Toutes
les crèches**, dans le menu sous votre nom en haut à droite, vous ramène à la liste. Vous n'êtes pas ajouté à l'équipe
de la crèche. Si vous faites vous-même partie d'une crèche, vous commencez là.

![La liste des crèches pour un superadmin dans KidiCare](/screenshots/pasport/superadmin-kiezer-fr.jpg)

![La même liste sur un gsm](/screenshots/pasport/superadmin-kiezer-gsm.jpg)

## Admettre quelqu'un sans affiliation (invités)

Un parent dans KidiCare n'est pas membre du tenant mais doit pouvoir se connecter. Le serveur de l'app l'admet avec son
`client_id` et son secret :

```bash
curl -X PUT -u "<client_id>:<client_secret>" https://pasport.dafkedd.be/oidc/guests \
    -H "content-type: application/json" \
    -d '{ "database": "kidicare_het_speelnest", "email": "ouder@example.be", "name": "Eva Maes", "locale": "nl", "start_url": "https://kidicare-api.dafkedd.be/api/auth/login" }'
```

`database` est celle d'un tenant avec une licence valable pour l'app, `start_url` l'adresse où l'invité se connecte
ensuite (même origine qu'une `redirect_uri`). La réponse : `"status": "invited"` si Pasport a envoyé un e-mail avec un
lien personnel (avec `expires_at`), ou `"active"` si cette adresse a déjà un compte : Pasport n'envoie alors rien. Le
lien ne figure jamais dans la réponse.

La même requête avec `DELETE`, `database` et `email` retire l'accès. Dans le token d'un invité, `tenants` est vide :
l'app sait elle-même ce qu'il peut voir. Un tenant ou une licence bloqués bloquent aussi leurs invités. Erreurs : `401`
(secret), `404 unknown_tenant`, `400` (adresse ou `start_url`), `429` après 10 invitations par heure à la même adresse.

## Facturation

Le menu contient **Facturation**, pour un administrateur de tenant (et un superadmin). Pour chaque tenant :

- **Données de facturation.** Le nom, le numéro d'entreprise ou le numéro de TVA (l'un des deux suffit ; le numéro de
  TVA est facultatif : un cabinet qui ne fournit que des soins exonérés n'est pas assujetti à la TVA), l'adresse et
  l'adresse e-mail pour les factures. Un numéro de TVA est vérifié auprès de VIES (la liste européenne des numéros de
  TVA). Pasport vérifie aussi si le cabinet est sur Peppol. L'achat n'est possible qu'une fois ces données remplies ;
  seul un administrateur autorisé à acheter des licences peut les modifier.

    Si VIES est injoignable, les données sont quand même enregistrées. Le numéro de TVA est alors indiqué comme **pas
    encore vérifié** ; enregistrez à nouveau plus tard pour le vérifier. Un numéro de TVA que VIES ne connaît pas est
    refusé.

    ![VIES est injoignable : enregistré, mais le numéro de TVA n'est pas encore vérifié.](/screenshots/pasport/btw-niet-nagekeken.jpg 'Numéro de TVA pas encore vérifié')

    ![La même chose sur un téléphone.](/screenshots/pasport/btw-niet-nagekeken-gsm.jpg 'La même chose sur un téléphone')

- **Mes licences.** Chaque app avec le nombre de licences, mensuel ou annuel, et la date de fin (ou la démo).
  **Prolonger ou modifier** ouvre la fenêtre d'achat.
- **Factures.** Chaque facture avec son numéro (`2026-0001`, par année sans trous), le montant (et HTVA), comment elle a
  été envoyée, et la facture en **pdf** et en **UBL** (pour un logiciel comptable).

**Acheter.** Tous les prix sont HTVA. On achète pour un mois ou un an : une nouvelle licence court à partir de
maintenant, une prolongation ajoute une période à la date de fin, des licences supplémentaires coûtent le prix par jour
jusqu'à la date de fin, et moins de licences s'applique immédiatement et sans frais (pas de remboursement). **Payer**
ouvre la page de paiement (Bancontact, avec un code QR). Si cela ne coûte rien (prix 0 ou réduction de 100 %), c'est
payé tout de suite. Après le paiement, Pasport applique la licence et établit la facture.

**Envoyer la facture.** Si le cabinet est sur Peppol, la facture passe par Peppol vers son logiciel comptable (UBL,
Peppol BIS Billing 3.0), avec le pdf aussi par e-mail. Sinon par e-mail, avec le pdf et le fichier UBL.

**Mon entreprise (vendeur).** Un superadmin remplit les données de sa propre entreprise dans **Facturation** › **Mon
entreprise** : nom, numéro d'entreprise ou numéro de TVA (l'un des deux suffit, l'autre en découle ; le numéro de TVA
est vérifié auprès de VIES), adresse, e-mail et numéro de compte (IBAN). Sans elles, personne ne peut acheter. Toutes
les factures sont listées en dessous.

> **Pas encore réel.** Le paiement est simulé : la page de paiement a un bouton **Payer (test)** et rien n'est facturé.
> En production, on ne peut acheter que ce qui ne coûte rien tant qu'aucun prestataire de paiement (p. ex. Mollie) n'est
> connecté. L'envoi via Peppol est aussi simulé tant qu'aucun Peppol Access Point n'est choisi : la recherche fonctionne
> réellement, et l'UBL est réellement créé. Depuis le 1er janvier 2026, les factures électroniques via Peppol sont
> obligatoires entre entreprises belges.

## Une démo

Un superadmin règle sous **Apps** › **Prix** combien de jours dure une démo (14 par défaut, 0 = pas de démo, 90 au
maximum).

- **Pas de licence à la connexion.** Quand quelqu'un se connecte à une app pour laquelle aucun de ses tenants n'a de
  licence, Pasport affiche l'écran **Pas de licence** (au lieu de `access_denied` directement). Pour chaque tenant, il
  montre ce qui est possible : **Demander une démo (14 jours)** pour un administrateur autorisé à acheter, ou la demande
  à un administrateur. Il y a aussi un bouton vers **Acheter des apps**, et **Retour à l'app** (l'app reçoit alors
  `access_denied`). Avec `prompt=none`, l'app reçoit `access_denied` directement, sans écran.
- **La démo.** Une démo est une licence temporaire pour tout le tenant, avec sa propre base de données. Après la
  demande, on continue directement vers l'app. Un tenant reçoit une démo par app. **Acheter des apps** affiche **Encore
  X jours de démo**.
- **Après la démo.** Les membres peuvent encore se connecter, mais seulement en lecture : le jeton contient
  `"readOnly": true` pour le tenant (et pendant la démo `"demoEndsAt"` avec la date de fin). Une app de ProjectX CLI
  affiche alors un message avec **Acheter une licence** et refuse les modifications (`403 demo-ended`).
- **Acheter après la démo.** Si le tenant achète des licences, la même base de données reste : les données de la démo
  sont conservées.

## Ajouter une app en ligne de commande

Une app ne peut se connecter que si Pasport la connaît :

```bash
cd backend
npm run oidc:client -- add --id notes --name "Notes" \
    --redirect https://notes.dafkedd.be/callback --logout https://notes.dafkedd.be/
npm run oidc:client -- list
npm run oidc:client -- remove --id notes
```

`add` affiche le secret (`client_secret`) une seule fois : placez-le dans le `.env` de l'app. Pasport n'en garde que le
hash. Relancer le même `add` donne un nouveau secret. Une app sans serveur (uniquement un navigateur ou un téléphone)
s'ajoute avec `--public` : elle n'a pas de secret. `--redirect` et `--logout` peuvent être répétés ; https uniquement,
ou http sur localhost.

## Réglages de l'app

| Réglage           | Valeur                                                                       |
| ----------------- | ---------------------------------------------------------------------------- |
| Issuer            | l'adresse de Pasport, en local `http://localhost:4000`                       |
| Discovery         | `<issuer>/.well-known/openid-configuration`                                  |
| `client_id`       | le `--id` ci-dessus                                                          |
| `client_secret`   | le secret de `add` (pas pour une app publique)                               |
| `redirect_uri`    | exactement une des adresses `--redirect`                                     |
| Scope             | `openid profile email organizations`                                         |
| PKCE              | obligatoire, avec `S256`                                                     |
| Inscription       | la même demande avec `prompt=create`                                         |
| Connexion récente | `max_age=300` : connecté depuis plus de 300 secondes, il faut se reconnecter |

Toute bibliothèque OIDC (par ex. `openid-client` ou Auth.js) lit le reste dans la discovery.

## Ce que l'app sait de vous

| Scope           | Données                                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------------------- |
| `openid`        | `sub` : votre numéro fixe et unique chez Pasport                                                            |
| `profile`       | `name`, `given_name`, `family_name`, `locale`, `eid_verified`                                               |
| `email`         | `email`, `email_verified`                                                                                   |
| `organizations` | `organizations` : vos cabinets avec votre rôle, par ex. `[{ "name": "Cabinet De Linde", "role": "admin" }]` |
| sans scope      | `superadmin` : uniquement pour un superadmin, toujours `true`                                               |

Elles figurent dans l'ID token et dans `/oidc/userinfo`. Pasport ne transmet jamais votre numéro de registre national.

## Jetons

- **Access token** et **ID token** : des JWT signés en RS256, valables 10 minutes. La clé publique se trouve sur
  `/oidc/jwks` ; Pasport crée lui-même sa clé lors de la première connexion (chiffrée dans la base de données).
- **Refresh token** : pour obtenir de nouveaux jetons sans se reconnecter. Un nouveau à chaque utilisation (l'ancien
  expire), et il vit aussi longtemps que votre session chez Pasport.
- Un code vit 60 secondes et ne fonctionne qu'une fois, uniquement avec le bon `code_verifier` (PKCE). Si quelqu'un le
  réutilise, les tokens de la première fois expirent aussi.

## Déconnexion

Se déconnecter dans une app vous envoie vers `/oidc/end_session` avec `id_token_hint` et `post_logout_redirect_uri` (une
des adresses `--logout`). Vous êtes alors aussi déconnecté de Pasport, et les refresh tokens de cette session ne
fonctionnent plus. Sans `id_token_hint` valide, Pasport ne vous déconnecte pas : un autre site ne peut pas simplement
vous déconnecter.

## L'app de démonstration

`examples/demo-app` contient une petite app sans aucun paquet qui se connecte via Pasport : vous y voyez comment cela
fonctionne en code.

```bash
cd backend
npm run oidc:client -- add --id demo --name "Demo-app" \
    --redirect http://localhost:4300/callback --logout http://localhost:4300/
cd ..
DEMO_CLIENT_SECRET=<le secret> node examples/demo-app/server.mjs
```

Ouvrez [http://localhost:4300](http://localhost:4300) et cliquez sur **Aanmelden met Pasport**.

## Les routes

| Route                               | Rôle                                                          |
| ----------------------------------- | ------------------------------------------------------------- |
| `/.well-known/openid-configuration` | la discovery : toutes les adresses et ce que Pasport supporte |
| `/oidc/jwks`                        | la clé publique                                               |
| `/oidc/authorize`                   | l'app y envoie l'utilisateur                                  |
| `/oidc/token`                       | l'app échange le code ou le refresh token                     |
| `/oidc/userinfo`                    | les données, avec l'access token                              |
| `/oidc/tenants`                     | tous les tenants avec une licence pour l'app                  |
| `/oidc/guests`                      | admettre (PUT) ou retirer (DELETE) un invité                  |
| `/oidc/end_session`                 | la déconnexion                                                |
| `/oidc/register`                    | une app se lie avec un code de liaison                        |

Le frontend transmet ces routes au backend, comme `/api`. Testé dans `backend/test/oidc.e2e-spec.ts` et dans Playwright
(`frontend/e2e/oidc.spec.ts`, avec l'app de démonstration sur le port 4300).
