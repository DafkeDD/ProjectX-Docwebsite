---
title: Change the style
description: Pick another style on the page, or change your project's default style with one command.
---

## On the page

The start page has a dropdown with the six styles: DafkeDD, Neutraal, Oceaan, Roos, Bos and Terra. When you pick another
style, the colours and the font change right away. The browser remembers your choice, also after a reload.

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
