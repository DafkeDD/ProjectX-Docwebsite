---
title: Tester avec Playwright
description: Playwright teste chaque bouton et chaque fonction de Pasport, aussi visible à l'écran.
---

## Lancer

Tout en une fois, depuis le dossier racine (tests du backend, `check:api`, `check:tests` et tous les tests Playwright,
avec un résumé à la fin) :

```bash
npm test
```

Seulement les tests Playwright :

```bash
cd frontend
npm run test:e2e        # invisible
npm run test:e2e:show   # dans un navigateur visible, assez lent pour suivre
```

Playwright démarre tout lui-même sur ses propres ports, séparés de `npm run dev` :

| Quoi                                    | Port  |
| --------------------------------------- | ----- |
| Frontend                                | 4100  |
| Backend                                 | 4101  |
| eID virtuelle (dafke-eid --mock)        | 47821 |
| App de démonstration via Pasport (OIDC) | 4300  |

## Ce qui est testé

1. La page d'accueil : les boutons, la langue et clair/sombre.
2. L'inscription avec l'eID virtuelle et le PIN 1234, avec les cas d'erreur (mots de passe différents, trop court).
3. Inscrire la même eID une deuxième fois : refusé.
4. Se connecter avant la confirmation (mot de passe et eID) : refusé, et renvoyer l'e-mail.
5. Le lien de confirmation depuis la boîte mail de test, et un lien invalide.
6. Un mauvais mot de passe.
7. Configurer la 2FA : le code QR, d'abord un mauvais code, puis le bon, et les 10 codes de récupération.
8. Se connecter avec mot de passe et code, avec mot de passe et code de récupération (qui ne fonctionne qu'une fois), et
   avec eID + PIN (d'abord un mauvais PIN).
9. Se déconnecter, et les liens entre les écrans.
10. Une autre app (l'app de démonstration) : connexion via Pasport et retour, accès direct si vous êtes déjà connecté
    chez Pasport, déconnexion (aussi chez Pasport), et l'inscription se fait chez Pasport.
11. Le tableau de bord : créer, copier et supprimer des codes de liaison, supprimer des apps, les utilisateurs et les
    tenants (y compris créer, inviter, bloquer et débloquer, et la page d’invitation), le champ de recherche (Ctrl K),
    la cloche (aussi sans notifications), les paramètres, le compte (e-mail et mot de passe avec le code 2FA) et le mot
    de passe oublié (aussi quand le serveur refuse).
12. L'apparence : une capture d'écran de la page d'accueil, de la connexion, du mot de passe oublié et du tableau de
    bord, en clair et en sombre, sur ordinateur et sur téléphone (`e2e/visual.spec.ts`). Si l'apparence change
    volontairement, approuvez les nouvelles captures avec `npm run test:e2e:update`.

Playwright calcule lui-même le code à 6 chiffres à partir de la clé affichée, comme une app d'authentification.

## L'utilisateur de test

Avant les tests, Playwright supprime tous les comptes de test (adresses e-mail en `.test`), pour que l'eID virtuelle
soit de nouveau libre. Après les tests, `npm run db:seed:test` remet l'utilisateur de test de `backend/.env` : e-mail
confirmé, lié à la carte virtuelle, avec 2FA. Ce script refuse de tourner en production.

## Les tests du backend

```bash
cd backend
npm test             # unitaires : TOTP, codes de récupération, mots de passe
npm run test:e2e     # chaque route de l'API, avec l'eID virtuelle
```

Les tests e2e parlent directement à l'API (Vitest et supertest) et testent aussi la sécurité : un code à 6 chiffres ne
fonctionne qu'une fois, un POST venant d'un autre site est refusé (`origin-not-allowed`) et aucune réponse de l'API
n'est mise en cache. Les routes de test (`/api/dev/...`) n'existent qu'avec `PASPORT_DEV_ROUTES=true`, jamais en
production.

## Les tests OpenID officiels

La [suite de conformité](https://gitlab.com/openid/conformance-suite) de l'OpenID Foundation joue le rôle d'une app qui
se connecte via Pasport et vérifie que Pasport respecte la norme (profil Basic OP, 35 tests). Il vous faut Docker :

```bash
node conformance/run.mjs                 # tout : compiler, démarrer, tester et nettoyer
node conformance/run.mjs --only prompt   # seulement les tests avec « prompt » dans leur nom
```

Ne les lancez pas en même temps que les tests Playwright : ils utilisent les mêmes ports. Sur GitHub, ils tournent
automatiquement à chaque modification de la connexion des autres apps. Tous les tests obligatoires réussissent ; ce qui
est facultatif et que Pasport ne fait pas est indiqué avec la raison dans `conformance/run.mjs`. Plus d'explications
dans `conformance/README.md`.

## Obligatoire : tout a un test

Chaque bouton et chaque endpoint a un test, et c'est vérifié :

```bash
cd frontend && npm run check:tests   # tout ce qu'on peut cliquer ou remplir a un data-testid et un test
cd backend && npm run check:api      # chaque route de l'API est appelée dans un test
```

Les règles sont dans `frontend/TESTS.md` et `backend/TESTS.md`. Un Stop hook pour Claude Code (`.claude/settings.json`)
empêche Claude de s'arrêter tant que l'un des deux échoue.
