---
title: Push to GitHub
description: Put your new project straight into a private GitHub repo, with a name you choose yourself.
---

## The questions

After the backend, database and Terraform questions, the CLI asks whether you want to push the project to a repo:

- **GitHub**: a new private repo on your own account
- **Don't push**: everything stays on your computer only

If you pick GitHub, you type the name of the repo. The name of your project folder is filled in as a suggestion. A name
with spaces or odd characters, or one that already exists on your account, is refused: you then pick another one.

## Only after the installation

Nothing happens on GitHub during the installation. At the end the CLI asks:

> Do you want to push to GitHub now (your-name/repo, private)?

If you say **yes**, the CLI:

1. sets up git in your project folder (branch `main`)
2. creates a `.gitignore`, so `node_modules`, builds, test reports and the TypeScript build files (`*.tsbuildinfo`) stay
   out
3. makes the first commit, with frontend and backend together
4. creates the repo on GitHub and pushes everything

If you say **no**, everything stays on your computer and you can push later yourself.

## What you need

The [GitHub CLI](https://cli.github.com) (`gh`), logged in with:

```bash
gh auth login
```

If `gh` isn't on your computer, or you aren't logged in, the CLI tells you what to do and installs your project without
pushing.

## After the push

The CLI also creates the `developer` branch (the new default branch) and the labels `functie` and `fout`, so you can
work with [tickets](/projectx-cli/tickets) right away.
