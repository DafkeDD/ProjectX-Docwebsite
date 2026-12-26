---
title: Change the style
description: Pick another style on the page, or change your project's default style with one command.
---

## On the page

With Next.js you pick the style in **Settings** (top right), with HTML in the dropdown on the start page. There are six
styles: DafkeDD, Neutraal, Oceaan, Roos, Bos and Terra. When you pick another style, the colours and the font change
right away. The browser remembers your choice, also after a reload.

## Your project's default style

The style you chose during installation is the default: it is what someone sees when they open the site for the first
time. To use another default you don't have to install again. Type in your project folder (or in `frontend` itself):

```bash
npx --allow-git=all github:DafkeDD/ProjectX-CLI stijl dafkedd
```

Without a name you pick the style from a list. `theme` works too, instead of `stijl`.

The CLI changes the default style in the files it created and formats them with Prettier. Afterwards:

- Refresh the screenshots of the Playwright test with `npm run test:e2e:update`
- For HTML with Tailwind: `npm run build`

> The browser shows the new style right away. A choice on the page only counts as long as the style from the CLI stays
> the same: a new project on the same port also starts with the style you picked in the CLI.

## The same design in every app

With Next.js, ProjectX UI is mandatory (the CLI no longer asks), and so is the ProjectX design: every app looks the
same, like Pasport. Every page sits in the same shell (`frontend/src/components/app`):

- a **sidebar** on the left with the pages from `src/lib/nav.ts`; the **hamburger button** collapses it to just the
  icons (the browser remembers; a page's name then appears in the accent colour), on a phone it is a menu;
- the **search field** in the middle of the top bar (also with Ctrl K or ⌘K): it finds every page from `src/lib/nav.ts`,
  and you add your own results in `src/components/app/search-field.tsx`;
- the small **bell** (the one from ProjectX UI, with a red dot) with notifications at the top (connect your own
  notifications in `src/lib/notifications.ts`);
- the **account** on the right: with a backend that knows sign-in your name and email next to your avatar, with Sign out
  in the menu, and always **Settings** with Appearance (light, dark or system), Style and Language in one window.

The content is at most 1400 px wide.

A new page gets a line in `src/lib/nav.ts`, with its name in the four languages. The CLI also adds to your project:

- `frontend/DESIGN.md`: the design guide with the rules. Only components and icons from ProjectX UI, colours only from
  the tokens (`var(--accent)`, `bg-accent`, `text-text-2`), no font of your own, light and dark, desktop and phone, and
  every text in the four languages;
- the skill `projectx-design`: Claude reads the guide before every change to the screen;
- `npm run check:design` in `./frontend`: fails on another component library or icon set, a fixed colour (hex, rgb,
  hsl), a Tailwind colour such as `bg-blue-500` or `text-white`, a font of your own, or a text that is not in all four
  languages, a page outside the shell, or a sidebar or top bar of your own. Every error says what to do instead;
- a Stop hook for Claude Code in `.claude/settings.json`: as long as `check:design` fails, Claude does not stop but
  fixes it first.

A new app passes right away: the CLI runs `check:design` after the installation. If something really cannot be done any
other way (e.g. a brand colour in a logo), put `design-ok: <why>` in a comment on the same line.

### In an existing project

In a project that already exists (Next.js with ProjectX UI) you add the design with one command, in the project folder:

```bash
projectx design
```

This adds `DESIGN.md`, the skill, `npm run check:design` and the Stop hook, and runs the check right away: you see what
does not match yet. Running it again updates the guide, the skill and the check to the latest version.

## Always a tour

Every app gets a tour, without asking. Whoever uses the app for the first time sees it automatically; with sign-in, that
is after the first sign-in. You can always skip it, with the button, the cross or Escape. To restart it: top right,
**Tour**.

Every page in `src/lib/nav.ts` is a step automatically. For a new page you only write the text, in the four languages:

```json
{ "app": { "tour": { "steps": { "clients": { "title": "Clients", "body": "All your clients." } } } } }
```

- This is rule 8 of `DESIGN.md`: `npm run check:design` fails without a tour, or when a page has no step.
- With a database and sign-in, the backend remembers per user who has seen it (`POST /api/auth/tour`), so also on
  another device. Otherwise the browser remembers it.
- `e2e/tour.spec.ts` tests the whole tour in four languages, on desktop and phone.
- An HTML site has no shell and therefore no tour.

![The tour starts automatically.](/screenshots/projectx-cli/rondleiding-welkom.jpg 'The tour starts automatically')

![Each step highlights what it is about.](/screenshots/projectx-cli/rondleiding-stap.jpg 'Each step highlights what it is about')

![Restart from the top right.](/screenshots/projectx-cli/rondleiding-menu.jpg 'Restart from the top right')

![The tour on a phone.](/screenshots/projectx-cli/rondleiding-stap-gsm.jpg 'The tour on a phone')
