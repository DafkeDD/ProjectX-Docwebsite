---
title: Signing in to other apps (OIDC)
description:
    Pasport is an OpenID Connect server. Other apps sign in through Pasport; registering is only possible at Pasport.
---

## How it works

Pasport is the only place where you create an account and prove your identity (eID, email, 2FA). Every other app signs
in through Pasport, with OpenID Connect (Authorization Code with PKCE):

1. In the app you click **Sign in**. The app sends you to Pasport.
2. If you are not signed in yet, you sign in at Pasport (eID + PIN, or email + password + 2FA). Pasport shows which app
   it is for: "You are signing in to Notes."
3. Pasport sends you back to the app with a code. The app's server exchanges that code for tokens and knows who you are,
   with your practice and your role.

If you are already signed in at Pasport (a session lasts 8 hours), you go straight back to the app without a form. One
sign-in is enough for every app.

If you click **Register** in the app, you land on Pasport's registration screen. After registering (eID, confirming your
email, 2FA) you continue to the app.

## Linking an app with a link code

`davey@itworxs.be` is always a superadmin (more superadmins: `PASPORT_SUPERADMINS=a@b.be,c@d.be` in `backend/.env`).
After signing in, everyone lands on the dashboard (`/dashboard`), with a sidebar on the left. **Overview** shows your
details; a superadmin also sees the counts and the latest codes there, and also has **Apps**, **Link codes**, **Users**
(all accounts, with eID, 2FA and the last sign-in) and **Tenants** (the organisations with their admins and members;
click a tenant to see its members). On a tenant's page a superadmin can **block** it (after confirming) and **unblock**
it again. Anyone who only belongs to blocked tenants can no longer sign in (with a password or eID) and is signed out
everywhere at once; apps no longer receive a blocked tenant in the `organizations` scope. Superadmins are never locked
out. On a phone the sidebar sits behind the menu at the top left. The **search field** at the top (or Ctrl K, ⌘K on a
Mac) finds every page, and for a superadmin also users, tenants and apps. At the top right a **bell** shows your
notifications (it rings when a new one arrives) (the number is what you have not read yet): a welcome, signing in with a
recovery code, and for a superadmin every app that links itself. Clicking a notification opens the page it belongs to;
**Mark all as read** sets the number to zero. Your name sits next to it: its menu opens **Settings** (one window with
Appearance, light, dark or follow your system, and Language) and signs you out. The hamburger button at the top left
leaves only the icons; your browser remembers it. To link an app:

1. Click **New link code** (on Link codes or Apps). In the popup, optionally fill in the app's name and click **Create
   link code**. You see the code (e.g. `PSP-ABCD-EFGH-JKMN-PQRS`) only once, with the address of the sign-in server;
   **Copy** puts it on the clipboard. It is valid for 24 hours. **Make a new code** makes another one right away,
   **Done** closes the popup.
2. Give the code to the app. The ProjectX CLI asks for it under **Connect to an OIDC server**; another app sends it to
   `POST /oidc/register` itself:

```json
{
    "code": "PSP-ABCD-EFGH-JKMN-PQRS",
    "client_name": "Notes",
    "redirect_uris": ["https://notes.dafkedd.be/callback"],
    "post_logout_redirect_uris": ["https://notes.dafkedd.be/"]
}
```

3. Pasport answers with the `client_id` and the `client_secret` (with `"token_endpoint_auth_method": "none"` a public
   app, without a secret). From then on the code is **Used** and unusable, and the app is listed under **Linked apps**.

On the same page you revoke a code that has not been used yet, and you unlink an app: it can no longer sign in and its
tokens expire. A wrong code gives `401 invalid_link_code`; after 10 wrong codes in 15 minutes Pasport refuses for a
while (`429`).

## Creating tenants and inviting people

A superadmin creates a tenant with **New tenant** on Tenants: a popup with the name and, below it, who you invite right
away. Find an existing account by name or email address, or type a new address, and choose **User** or **Admin** for
each person; at least one administrator is required. On a tenant's page, **Invite someone** (next to Block) opens the
same list, so you can invite several people at once. Pasport sends each of them an email with a link (valid for 7 days,
once). Anyone who already has an account signs in and clicks **Accept invitation**. Anyone without one creates one with
their eID, without a practice of their own, and is a member right away (the email already confirmed the address). The
open invitations are listed below the members; **Revoke** makes the link invalid. An administrator of a tenant (not a
superadmin) also sees **Tenants**, with only their own tenants, and invites their colleagues there; they type the email
address, because only a superadmin sees the list of accounts.

Only someone who has already read their eID can invite people or create a tenant. One email address can be invited to
several tenants; a new invitation only replaces an older one for the same tenant.

## Adding an app from the command line

An app can only sign in if Pasport knows it:

```bash
cd backend
npm run oidc:client -- add --id notes --name "Notes" \
    --redirect https://notes.dafkedd.be/callback --logout https://notes.dafkedd.be/
npm run oidc:client -- list
npm run oidc:client -- remove --id notes
```

`add` shows the secret (`client_secret`) once: put it in the app's `.env`. Pasport only keeps its hash. Running the same
`add` again gives a new secret. An app without a server (only a browser or phone) is added with `--public`: it has no
secret. `--redirect` and `--logout` can be given more than once; https only, or http on localhost.

## Settings for the app

| Setting         | Value                                              |
| --------------- | -------------------------------------------------- |
| Issuer          | Pasport's address, locally `http://localhost:4000` |
| Discovery       | `<issuer>/.well-known/openid-configuration`        |
| `client_id`     | the `--id` from above                              |
| `client_secret` | the secret from `add` (not for a public app)       |
| `redirect_uri`  | exactly one of the `--redirect` addresses          |
| Scope           | `openid profile email organizations`               |
| PKCE            | required, with `S256`                              |
| Register        | the same request with `prompt=create`              |

Any OIDC library (such as `openid-client` or Auth.js) reads the rest from the discovery.

## What the app knows about you

| Scope           | Data                                                                                                      |
| --------------- | --------------------------------------------------------------------------------------------------------- |
| `openid`        | `sub`: your fixed, unique number at Pasport                                                               |
| `profile`       | `name`, `given_name`, `family_name`, `locale`, `eid_verified`                                             |
| `email`         | `email`, `email_verified`                                                                                 |
| `organizations` | `organizations`: your practices with your role, e.g. `[{ "name": "Practice De Linde", "role": "admin" }]` |

They are in the ID token and in `/oidc/userinfo`. Pasport never passes on your national register number.

## Tokens

- **Access token** and **ID token**: JWTs signed with RS256, valid for 10 minutes. The public key is at `/oidc/jwks`;
  Pasport creates its key itself at the first sign-in (encrypted in the database).
- **Refresh token**: for new tokens without signing in again. A new one at every use (the old one expires), and it lives
  as long as your Pasport session.
- A code lives 60 seconds and works only once, and only with the right `code_verifier` (PKCE).

## Signing out

Signing out in an app sends you to `/oidc/end_session` with `id_token_hint` and `post_logout_redirect_uri` (one of the
`--logout` addresses). You are then also signed out at Pasport, and the refresh tokens of that session stop working.
Without a valid `id_token_hint` Pasport does not sign you out: another website cannot simply sign you out.

## The demo app

`examples/demo-app` holds a small app without a single package that signs in through Pasport: look there to see how it
works in code.

```bash
cd backend
npm run oidc:client -- add --id demo --name "Demo-app" \
    --redirect http://localhost:4300/callback --logout http://localhost:4300/
cd ..
DEMO_CLIENT_SECRET=<the secret> node examples/demo-app/server.mjs
```

Open [http://localhost:4300](http://localhost:4300) and click **Aanmelden met Pasport**.

## The routes

| Route                               | What                                                   |
| ----------------------------------- | ------------------------------------------------------ |
| `/.well-known/openid-configuration` | the discovery: every address and what Pasport supports |
| `/oidc/jwks`                        | the public key                                         |
| `/oidc/authorize`                   | the app sends the user here                            |
| `/oidc/token`                       | the app exchanges the code or the refresh token        |
| `/oidc/userinfo`                    | the user's data, with the access token                 |
| `/oidc/end_session`                 | signing out                                            |
| `/oidc/register`                    | an app links itself with a link code                   |

The frontend forwards these routes to the backend, just like `/api`. Tested in `backend/test/oidc.e2e-spec.ts` and in
Playwright (`frontend/e2e/oidc.spec.ts`, with the demo app on port 4300).
