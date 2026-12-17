---
title: Arbeiten mit Tickets
description:
    Jede Änderung beginnt mit einem Ticket mit Akzeptanzkriterien, damit Claude und Sie jedes Ergebnis prüfen können.
---

## Warum

Eine KI prüft sich am besten selbst, wenn „fertig“ vorher feststeht. Deshalb läuft in jedem Projekt der CLI alles über
ein Ticket (ein GitHub Issue). Jedes Ticket hat **Akzeptanzkriterien**, und dafür werden zuerst die Tests geschrieben.
Die CLI richtet das immer ein, ohne Frage.

## Was Ihr Projekt bekommt

| Datei                                | Wozu                                                                                                 |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                          | Die Regeln für Claude (und Sie): zuerst ein Ticket, ein Ticket = ein Branch = ein PR, alles grün     |
| `.github/ISSUE_TEMPLATE/functie.yml` | Vorlage **Funktion**: was, warum, Akzeptanzkriterien (Pflicht), Tests                                |
| `.github/ISSUE_TEMPLATE/fout.yml`    | Vorlage **Fehler**: was passiert, was Sie erwarten, Schritte, Akzeptanzkriterien (Pflicht)           |
| `.github/pull_request_template.md`   | `Closes #` und eine Checkliste: Tests, `check:tests`, `check:api`, `check:design`, Doku, Screenshots |
| `.github/workflows/ticket.yml`       | Die Prüfung **Ticket** bei jedem Pull Request                                                        |

## So arbeiten Sie

1. **Ticket anlegen**: GitHub → Issues → New issue → Functie oder Fout, mit Kriterien `- [ ] Fertig, wenn …`.
2. **Branch** von `developer`, nach dem Ticket benannt, z. B. `12-passwort-vergessen`.
3. **Zuerst der Test**, dann der Code, bis er besteht.
4. **Alles grün**: `npm test` im Projektordner besteht vor jedem Commit.
5. **Pull Request** nach `developer` mit `Closes #12` und abgehakter Checkliste.
6. **Merge**: das Ticket schließt sich selbst.

## Die Prüfung Ticket und Branch-Regeln

Die Prüfung schlägt fehl ohne `Closes #<Nummer>`, wenn das Ticket keine Kriterien hat oder die Checkliste nicht abgehakt
ist (ein **Draft** darf noch offene Kästchen haben). Mit Branch-Regeln (Settings → Rules → Rulesets) kann nur noch per
Pull Request mit **Alle tests** und **Ticket** grün nach `developer`, `qa`, `acc` und `main` gemergt werden. Ein
privates Repository braucht dafür GitHub Pro. Beim Pushen legt die CLI auch den Branch `developer` und die Labels
`functie` und `fout` an.
