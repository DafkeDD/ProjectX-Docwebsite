---
title: Installation
description: Start a new project with one command, straight from GitHub.
---

## What you need

- **Node.js** 24.7 or newer with npm
- **Git**, because npx fetches the CLI straight from GitHub

You don't have to install anything up front: npx downloads the CLI, runs it and cleans up afterwards.

## The command

Open a terminal in the folder where your project should go and type:

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI
```

> `--allow-git=all` is needed because the CLI is not on npm (yet) but comes from GitHub.

## The questions

The CLI asks you these questions:

1. **Frontend**: Next.js or plain HTML
2. **Styling**: plain CSS or Tailwind (latest version)
3. **Style**: one of the ProjectX UI colour themes (DafkeDD, Neutraal, Oceaan, Roos, Bos or Terra), each with its own
   colours and font
4. **Backend**: NestJS, Node.js with Express or no backend (see [Backend](/projectx-cli/backend))
5. **Database**: with a backend PostgreSQL or none, in Docker or local, and the name of the database (see
   [Database](/projectx-cli/database))
6. **Push**: to GitHub or not, and for GitHub the name of the repo (see [Push to GitHub](/projectx-cli/github))

Then the CLI installs everything in one go, with a single progress bar. If you chose GitHub, it asks at the end whether
you want to push now.

## What you always get

Without asking:

- **ProjectX UI** (with Next.js, always): all components in `src/components/ui`, and every page in the same shell as
  Pasport: a sidebar on the left (collapsible with the hamburger button), the search field (Ctrl K) and the bell with notifications at the top and
  the account on the right with **Settings** (light/dark, the style and the language). See
  [The same design in every app](/projectx-cli/stijl)
- **A start page**: with HTML one card in the middle of the screen, where you switch the language, the style and
  light/dark
- **Light and dark**: follows your system by default, the button remembers your choice
- **Four languages**: NL, FR, EN and DE (with next-intl for Next.js)
- **Prettier** with fixed settings, and **Playwright**, which tests every language on computer and phone

At the end the CLI tests your new app itself: `npm run dev` must start without errors and the Playwright test must pass.
Afterwards it cleans up: Next.js leaves an empty `cache` folder behind during that test, which is removed again (a folder
with contents always stays).

## Run it

Your app lives in the `frontend` folder:

```bash
cd frontend
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). If you chose a backend, start it in a second terminal (see
[Backend](/projectx-cli/backend)).

![This is what your new app looks like on a computer.](/screenshots/projectx-cli/resultaat-desktop-en.png 'Your new app on a computer')

![And on a phone.](/screenshots/projectx-cli/resultaat-gsm.png 'Your new app on a phone')
