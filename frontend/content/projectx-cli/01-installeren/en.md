---
title: Installation
description: Start a new project with one command, straight from GitHub.
---

## What you need

- **Node.js** (the LTS version) with npm
- **Git**, because npx fetches the CLI straight from GitHub

You don't have to install anything up front: npx downloads the CLI, runs it and cleans up afterwards.

## The command

Open a terminal in the folder where your project should go and type:

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI
```

> `--allow-git=all` is needed because the CLI is not on npm (yet) but comes from GitHub.

## The questions

The CLI asks you three questions:

1. **Frontend**: Next.js or plain HTML
2. **Styling**: plain CSS or Tailwind (latest version)
3. **ProjectX UI**: add the components, yes or no

You always get, without asking: next-intl in four languages (NL, FR, EN, DE), Prettier and Playwright.

## Run it

Your app lives in the `frontend` folder:

```bash
cd frontend
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

![This is what your new app looks like on a computer.](/screenshots/projectx-cli/resultaat-desktop-en.png 'Your new app on a computer')

![And on a phone.](/screenshots/projectx-cli/resultaat-gsm.png 'Your new app on a phone')
