---
title: Zu GitHub pushen
description: Lege dein neues Projekt direkt in einem privaten GitHub-Repo ab, mit einem Namen, den du selbst wählst.
---

## Die Fragen

Nach den Fragen zu Backend, Datenbank und Terraform fragt die CLI, ob du das Projekt in ein Repo pushen willst:

- **GitHub**: ein neues privates Repo auf deinem eigenen Konto
- **Nicht pushen**: alles bleibt nur auf deinem Rechner

Wählst du GitHub, tippst du den Namen des Repos ein. Der Name deines Projektordners ist als Vorschlag schon ausgefüllt.
Ein Name mit Leerzeichen oder Sonderzeichen, oder einer, der auf deinem Konto schon existiert, wird abgelehnt: Dann
wählst du einen anderen.

## Erst nach der Installation

Während der Installation passiert auf GitHub noch nichts. Am Ende fragt die CLI:

> Willst du jetzt zu GitHub pushen (dein-name/repo, privat)?

Sagst du **ja**, dann:

1. richtet die CLI git in deinem Projektordner ein (Branch `main`)
2. legt sie eine `.gitignore` an, damit `node_modules`, Builds, Testberichte und die Build-Dateien von TypeScript
   (`*.tsbuildinfo`) draußen bleiben
3. macht sie den ersten Commit, mit Frontend und Backend zusammen
4. legt sie das Repo auf GitHub an und pusht alles

Sagst du **nein**, bleibt alles auf deinem Rechner, und du kannst später selbst pushen.

## Was du brauchst

Die [GitHub CLI](https://cli.github.com) (`gh`), angemeldet mit:

```bash
gh auth login
```

Ist `gh` nicht auf deinem Rechner, oder bist du nicht angemeldet, sagt dir die CLI, was zu tun ist, und installiert dein
Projekt ohne Push.

## Nach dem Push

Die CLI legt auch den Branch `developer` (neuer Standard-Branch) und die Labels `functie` und `fout` an, damit Sie
sofort mit [Tickets](/projectx-cli/tickets) arbeiten können.
