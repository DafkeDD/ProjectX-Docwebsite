---
title: Travailler avec des tickets
description:
    Chaque modification commence par un ticket avec des critères d'acceptation, pour que Claude et vous puissiez
    vérifier chaque résultat.
---

## Pourquoi

Une IA se contrôle le mieux quand « terminé » est défini à l'avance. C'est pourquoi tout passe par un ticket (une GitHub
Issue) dans chaque projet créé par la CLI. Chaque ticket a des **critères d'acceptation**, et les tests sont écrits
d'abord pour eux. La CLI met cela toujours en place, sans question.

## Ce que votre projet reçoit

| Fichier                              | Rôle                                                                                                 |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                          | Les règles pour Claude (et vous) : d'abord un ticket, un ticket = une branche = une PR, tout au vert |
| `.github/ISSUE_TEMPLATE/functie.yml` | Modèle **Fonction** : quoi, pourquoi, critères d'acceptation (obligatoires), tests                   |
| `.github/ISSUE_TEMPLATE/fout.yml`    | Modèle **Bug** : ce qui se passe, ce que vous attendez, étapes, critères (obligatoires)              |
| `.github/pull_request_template.md`   | `Closes #` et une liste : tests, `check:tests`, `check:api`, `check:design`, docs, captures          |
| `.github/workflows/ticket.yml`       | Le contrôle **Ticket** sur chaque pull request                                                       |

## Comment travailler

1. **Créer un ticket** : GitHub → Issues → New issue → Functie ou Fout, avec des critères `- [ ] Terminé quand …`.
2. **Branche** depuis `developer`, nommée d'après le ticket, p. ex. `12-mot-de-passe-oublie`.
3. **D'abord le test**, puis le code jusqu'à ce qu'il réussisse.
4. **Tout au vert** : `npm test` à la racine réussit avant chaque commit.
5. **Pull request** vers `developer` avec `Closes #12` et la liste cochée.
6. **Merge** : le ticket se ferme tout seul.

## Le contrôle Ticket et les règles de branche

Le contrôle échoue sans `Closes #<numéro>`, si le ticket n'a pas de critères, ou si la liste n'est pas cochée (un
**draft** peut encore avoir des cases ouvertes). Avec les règles de branche (Settings → Rules → Rulesets), on ne peut
fusionner dans `developer`, `qa`, `acc` et `main` que via une pull request avec **Alle tests** et **Ticket** au vert. Un
dépôt privé nécessite GitHub Pro. En poussant, la CLI crée aussi la branche `developer` et les labels `functie` et
`fout`.
