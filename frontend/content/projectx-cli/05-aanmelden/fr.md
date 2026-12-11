---
title: Connexion (OIDC)
description: Connexion à votre app via Pasport. Un nouveau Pasport, se brancher sur un Pasport qui tourne déjà, ou rien.
---

## La question

Après le backend et la base de données, la CLI demande : **Wil je aanmelden via een OIDC-server (Pasport)?**

| Choix                             | Ce que fait la CLI                                                                                       |
| --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Nieuwe OIDC-server (Pasport)**  | installe Pasport dans `./pasport`, avec sa propre base de données, et y enregistre directement votre app |
| **Aansluiten op een OIDC-server** | demande l'adresse, le `client_id` et le secret d'un Pasport (ou autre serveur OIDC) qui tourne déjà      |
| **Niets**                         | pas de connexion                                                                                         |

Se brancher n'est possible qu'avec un backend : c'est lui qui gère la connexion. L'inscription se fait toujours chez
Pasport ; votre app ne fait que connecter.

## Nouveau serveur OIDC (Pasport)

La CLI :

1. récupère Pasport (avec `gh`, depuis `DafkeDD/ProjectX-Pasport`) dans `./pasport`, comme simple dossier de votre
   projet ;
2. démarre pour Pasport son propre PostgreSQL dans Docker (à partir du port 5433, le prochain libre), avec son propre
   utilisateur ;
3. installe le backend et le frontend de Pasport, crée les secrets (`npm run setup`), exécute les migrations et prépare
   l'utilisateur de test de Playwright ;
4. enregistre votre app chez Pasport, avec le nom de votre dossier comme `client_id`. Le secret se trouve dans
   `backend/.env` de votre app, jamais à l'écran.

Démarrez ensuite Pasport dans deux terminaux supplémentaires :

```bash
cd pasport/backend && npm run dev
cd pasport/frontend && npm run dev     # http://localhost:4000
```

Il vous faut `gh` (connecté, avec accès au dépôt) et Docker Desktop.

## Se brancher sur un serveur OIDC

La CLI demande :

1. **Adres van de OIDC-server (issuer)?** Par défaut `http://localhost:4000`. La CLI vérifie si le serveur répond, mais
   continue même s'il ne tourne pas maintenant.
2. **Koppelcode van Pasport?** (le code de liaison) Créez-le dans Pasport : connectez-vous en tant que superadmin,
   cliquez sur **Codes de liaison** dans le tableau de bord, puis sur **Créer un code de liaison**. Collez le code (par
   ex. `PSP-ABCD-EFGH-JKMN-PQRS`) et la CLI lie votre app : Pasport fournit le `client_id` et le secret, et la CLI les
   écrit dans `backend/.env`. Ensuite, le code ne fonctionne plus. Un code faux, déjà utilisé ou expiré : la CLI
   redemande.
3. Si vous laissez le code vide (ou si le serveur ne connaît pas les codes de liaison), la CLI demande comme avant le
   **client_id** et le **client_secret**. Le secret peut rester vide : remplissez-le plus tard dans `backend/.env`.
   Enregistrez alors vous-même votre app chez Pasport (dans `pasport/backend`) :

```bash
npm run oidc:client -- add --id mon-app --name mon-app \
    --redirect http://localhost:3001/api/auth/callback --logout http://localhost:3000/
```

## Ce que reçoit votre backend

| Route                    | Rôle                                                               |
| ------------------------ | ------------------------------------------------------------------ |
| `GET /api/auth/login`    | vers Pasport pour se connecter                                     |
| `GET /api/auth/register` | vers l'écran d'inscription de Pasport                              |
| `GET /api/auth/callback` | Pasport revient ici ; le backend vérifie tout et ouvre une session |
| `GET /api/auth/logout`   | se déconnecter, aussi chez Pasport                                 |
| `GET /api/auth/me`       | qui suis-je : nom, e-mail et cabinets avec rôle (ou 401)           |

Tout se trouve dans `src/auth/oidc.ts`, sans paquet supplémentaire : Authorization Code avec PKCE, et l'ID token vérifié
avec la clé de Pasport. CORS autorise les cookies, pour que le frontend puisse appeler `/api/auth/me` (avec
`credentials: 'include'`). Les réglages se trouvent dans `backend/.env` :

```bash
OIDC_ISSUER=http://localhost:4000
OIDC_CLIENT_ID=mon-app
OIDC_CLIENT_SECRET=...
OIDC_REDIRECT_URI=http://localhost:3001/api/auth/callback
OIDC_AFTER_LOGIN=http://localhost:3000/
```

Les sessions sont en mémoire dans le backend : après un redémarrage, vous vous reconnectez, instantanément, car Pasport
se souvient de vous pendant 8 heures. Chaque route a un test, avec un serveur OIDC simulé : login et register redirigent
avec PKCE, callback refuse une connexion inconnue, logout efface la session et `/api/auth/me` renvoie 401 sans
connexion.

## Une base de données par cabinet

Si vous choisissez une base de données et la connexion, chaque cabinet (tenant) reçoit sa propre base de données. À la
connexion, Pasport transmet les cabinets dans lesquels vous pouvez utiliser l'application, chacun avec le nom de sa base
(p. ex. `kidicare_janssens`).

- La première fois que quelqu'un d'un cabinet utilise l'application, le backend crée sa base et exécute les
  migrations. Pour cela, l'utilisateur de l'application (`<nom>_app`) peut créer des bases, sans jamais devenir
  administrateur.
- Pendant une requête, `db` utilise automatiquement la base du cabinet de l'utilisateur connecté. Votre code reste
  simplement `db.query(...)`.
- Si vous faites partie de plusieurs cabinets, vous travaillez dans le premier. Changez avec
  `POST /api/auth/tenant/:id` ; `/api/auth/me` montre le cabinet actuel.
- Sans connexion (et dans les tests), c'est la base habituelle de `DATABASE_URL`, le nom choisi dans l'assistant.
- Pasport ne transmet que les cabinets avec une licence (ou une démo en cours). Sans licence, Pasport ne vous laisse
  pas entrer dans l'application, ou affiche d'abord l'écran pour demander une démo. Si vous êtes quand même connecté
  sans cabinet (p. ex. en superadmin), le backend répond `403 no-license`, sauf pour `/api/auth` et `/api/health`.
- `npm run db:migrate` met à jour la base habituelle et celles de tous les cabinets.
- **Une démo** (de Pasport) : l'application Next.js affiche en haut le nombre de jours de démo restants, avec un bouton
  **Acheter une licence** vers la boutique de Pasport. Après la démo, vous pouvez encore vous connecter et tout
  consulter, mais le backend répond `403 demo-ended` à tout ce qui ajoute ou modifie, et l'application invite à acheter
  une licence.
