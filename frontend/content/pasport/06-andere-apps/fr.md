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

## Ajouter une app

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

| Réglage         | Valeur                                                 |
| --------------- | ------------------------------------------------------ |
| Issuer          | l'adresse de Pasport, en local `http://localhost:4000` |
| Discovery       | `<issuer>/.well-known/openid-configuration`            |
| `client_id`     | le `--id` ci-dessus                                    |
| `client_secret` | le secret de `add` (pas pour une app publique)         |
| `redirect_uri`  | exactement une des adresses `--redirect`               |
| Scope           | `openid profile email organizations`                   |
| PKCE            | obligatoire, avec `S256`                               |
| Inscription     | la même demande avec `prompt=create`                   |

Toute bibliothèque OIDC (par ex. `openid-client` ou Auth.js) lit le reste dans la discovery.

## Ce que l'app sait de vous

| Scope           | Données                                                                                                     |
| --------------- | ----------------------------------------------------------------------------------------------------------- |
| `openid`        | `sub` : votre numéro fixe et unique chez Pasport                                                            |
| `profile`       | `name`, `given_name`, `family_name`, `locale`, `eid_verified`                                               |
| `email`         | `email`, `email_verified`                                                                                   |
| `organizations` | `organizations` : vos cabinets avec votre rôle, par ex. `[{ "name": "Cabinet De Linde", "role": "admin" }]` |

Elles figurent dans l'ID token et dans `/oidc/userinfo`. Pasport ne transmet jamais votre numéro de registre national.

## Jetons

- **Access token** et **ID token** : des JWT signés en RS256, valables 10 minutes. La clé publique se trouve sur
  `/oidc/jwks` ; Pasport crée lui-même sa clé lors de la première connexion (chiffrée dans la base de données).
- **Refresh token** : pour obtenir de nouveaux jetons sans se reconnecter. Un nouveau à chaque utilisation (l'ancien
  expire), et il vit aussi longtemps que votre session chez Pasport.
- Un code vit 60 secondes et ne fonctionne qu'une fois, uniquement avec le bon `code_verifier` (PKCE).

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
| `/oidc/end_session`                 | la déconnexion                                                |

Le frontend transmet ces routes au backend, comme `/api`. Testé dans `backend/test/oidc.e2e-spec.ts` et dans Playwright
(`frontend/e2e/oidc.spec.ts`, avec l'app de démonstration sur le port 4300).
