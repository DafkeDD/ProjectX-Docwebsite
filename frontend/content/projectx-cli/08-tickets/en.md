---
title: Working with tickets
description: Every change starts with a ticket with acceptance criteria, so Claude and you can check every result.
---

## Why

An AI checks itself best when "done" is agreed up front. That is why everything in a project made by the CLI goes
through a ticket (a GitHub Issue). Every ticket has **acceptance criteria**, and the tests are written for those first.
The CLI always sets this up, without asking.

## What your project gets

| File                                 | What it does                                                                                     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `CLAUDE.md`                          | The rules for Claude (and you): ticket first, one ticket = one branch = one PR, everything green |
| `.github/ISSUE_TEMPLATE/functie.yml` | **Feature** template: what, why, acceptance criteria (required), tests                           |
| `.github/ISSUE_TEMPLATE/fout.yml`    | **Bug** template: what happens, what you expect, steps, acceptance criteria (required)           |
| `.github/pull_request_template.md`   | `Closes #` and a checklist: tests, `check:tests`, `check:api`, `check:design`, docs, screenshots |
| `.github/workflows/ticket.yml`       | The **Ticket** check on every pull request                                                       |

An existing `CLAUDE.md` keeps its content: the rules are added below it.

## How you work

1. **Create a ticket**: GitHub → Issues → New issue → Functie or Fout. Write acceptance criteria as checkboxes:
   `- [ ] Done when …`. Empty tickets are not allowed.
2. **Branch** from `developer`, named after the ticket, e.g. `12-forgot-password`.
3. **Test first**: a failing test for every criterion, then the code until it passes.
4. **Everything green**: `npm test` in the project root passes before every commit.
5. **Pull request** to `developer` with `Closes #12` and the checklist ticked ("n.v.t." for what does not apply).
6. **Merge**: the ticket closes by itself.

## The Ticket check

On every pull request GitHub checks that the description has `Closes #<number>` pointing at an existing ticket, that the
ticket has acceptance criteria, and that the checklist is fully ticked (a **draft** may still have open boxes). After
the merge the check closes the ticket, also when the pull request went to `developer`. A release (`developer` → `qa` →
`acc` → `main`) needs no ticket.

## Branch rules

Turn on the rules in GitHub (Settings → Rules → Rulesets): merging into `developer`, `qa`, `acc` and `main` is then only
possible through a pull request with **Alle tests** and **Ticket** green. On a private repository this needs GitHub Pro.

## When pushing

When the CLI pushes to GitHub, it also creates the `developer` branch (the default branch) and the labels `functie` and
`fout`.
