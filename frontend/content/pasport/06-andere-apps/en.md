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
   link code**. You see the code (e.g. `PSP-ABCD-EFGH-JKMN-PQRS`) only once, with the address of the sign-in server; the
   copy icon puts it on the clipboard. It is valid for 24 hours. **Make a new code** makes another one right away,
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

Under **Link codes** you can **delete** any code, including a used or expired one. An open code stops working at once;
the app of a used code stays linked. If that app no longer exists, the code says so.

![Every link code can be deleted.](/screenshots/pasport/koppelcodes-verwijderen.jpg 'Deleting link codes')

![Deleting link codes on a phone.](/screenshots/pasport/koppelcodes-verwijderen-gsm.jpg 'Deleting link codes on a phone')

Under **Apps** you delete an app: nobody can sign in to it through Pasport any more and its tokens expire. If tenants
have a licence or demo for the app, the window says how many, and you type the app's name first. The app's licences,
payments and discount codes are deleted too; invoices are kept. Pasport does not delete the databases held by the app
itself. Through the API you then have to add `?licenses=delete`, otherwise you get `409 app-has-licenses`.

![Deleting an app with a licence: type the name first.](/screenshots/pasport/app-verwijderen.jpg 'Deleting an app')

![Deleting an app on a phone.](/screenshots/pasport/app-verwijderen-gsm.jpg 'Deleting an app on a phone')

A wrong code gives `401 invalid_link_code`; after 10 wrong codes in 15 minutes Pasport refuses for a while (`429`).

## Creating tenants and inviting people

A superadmin creates a tenant with **New tenant** on Tenants: a popup with the name and, below it, who you invite right
away. Find an existing account by name or email address, or type a new address, and choose **User** or **Admin** for
each person; at least one administrator is required. On a tenant's page, **Invite someone** (next to Block) opens the
same list, so you can invite several people at once. Pasport sends each of them an email with a link (valid for 7 days,
once). Anyone who already has an account signs in and clicks **Accept invitation**. Anyone without one creates one, with
their eID or first without it (they then read it within 30 days, see Registering), without a practice of their own, and
is a member right away (the email already confirmed the address). The open invitations are listed below the members;
**Revoke** makes the link invalid. **Send again** sends a new email with a new link (same role, valid for 7 days again);
the old link then stops working.

![Send again or revoke.](/screenshots/pasport/uitnodiging-opnieuw.jpg 'Send again or revoke')

![The same on a phone.](/screenshots/pasport/uitnodiging-opnieuw-gsm.jpg 'The same on a phone')

An administrator of a tenant (not a superadmin) also sees **Tenants**, with only their own tenants, and invites their
colleagues there; they type the email address, because only a superadmin sees the list of accounts.

Only someone who has already read their eID can invite people or create a tenant. One email address can be invited to
several tenants; a new invitation only replaces an older one for the same tenant.

## Members, roles and who may buy licences

On a tenant's page an admin manages the members. For each member they choose the role, **Admin** or **User**, and with
the **Can buy** switch whether an admin may buy licences. Only an admin who may buy sees **Buy apps** and the buttons to
buy licences; the backend refuses everyone else (`403 not-buyer`). The first admin of a tenant may buy right away;
someone who becomes admin later may only buy once an admin turns it on. Someone who becomes a user may no longer buy. A
tenant always keeps at least one admin (`409 last-admin`) and at least one admin who may buy (`409 last-buyer`). A
superadmin may always buy. Under the name at the top right it says **Superadmin**, **Admin** or **User**.

## Managing users (superadmin)

Under **Users** a superadmin clicks a name. That user's page shows whether the eID has been read (and when), whether 2FA
is on, whether the email address is confirmed, when they last signed in, how many sessions are open, and which tenants
they are in with which role. Every action asks for confirmation first:

- **Reset password:** an email with a link to choose a new password (valid for 1 hour), as with Forgot password.
- **Reset 2FA:** for someone who lost their authenticator app. 2FA is removed, they are signed out everywhere and set up
  2FA again at the next sign-in.
- **Block:** they can no longer sign in to Pasport or the apps (with password or eID: `403 account-blocked`) and are
  signed out everywhere right away. The list shows **Blocked** next to their name. **Unblock** reverses it. A superadmin
  cannot be blocked.

## Licences and discount codes

Every app is multitenant: each tenant has its own database, per app. Pasport keeps track of which tenant has which app,
how many licences and what the database is called.

- **Setting a price.** Under **Apps** a superadmin clicks **Price**: a price per licence per month, excl. VAT (e.g.
  `12.50`) and a short description. Without a price the app is free and anyone may use it, without a licence.
- **Publishing.** An app with a price only shows up in **Buy apps** once a superadmin publishes it: under **Apps**, the
  switch in the **In the store** column. Only then can a tenant buy it or request a demo. A free app cannot be published
  (the switch is off, with an explanation). Take an app out of the store and no new tenant can buy it; a tenant that
  already has a licence keeps it and can renew or change the number. Apps that already had a price before this switch
  existed are published.
- **Testers.** To let someone test an app before it is published, click **Testers** under **Apps** and add them with the
  email address of their account (an unknown address gives an error). For a tester the app behaves as if it were
  published: it shows up in **Buy apps**, and the tester can request a demo or buy licences for a tenant where they may
  buy. If they open the app without a licence, they can request a demo on the **No licence** screen. **Remove** takes
  them off the list; a licence or demo their tenant already has stays.
- **Buying apps.** An admin who may buy licences sees **Buy apps** in the menu: every published app, as a card with its
  description and price per seat (with more than one tenant: a tab per tenant). **Buy licences** (or **Change number**)
  opens a dialog: the number and optionally a discount code; monthly or yearly, and Pasport shows the cost right away:
  the amount excl. VAT, the VAT (21%), the total, and until when the licence then runs. The tenant's page has
  **Licences**, with only the apps the tenant has licences for (none yet: a button to Buy apps): how many there are, how
  many are in use, the discount and (behind the eye icon) the database name (`<app>_<tenant>`, e.g.
  `notities_praktijk_de_linde`). Only someone who has read their eID can buy. Paying goes through the payment page (see
  [Billing](#billing)).
- **Who gets in.** Every member of the tenant gets the app automatically, with their tenant role as app role (`admin` or
  `user`), while there are licences: first members first. Anyone without a licence (who is not a superadmin) gets
  `access_denied` when signing in.
- **Blocking.** A superadmin clicks **Block** on a licence (after confirming). Then nobody in that tenant can sign in to
  that app, and a refresh token gives `invalid_grant`. **Unblock** undoes it.
- **Discount codes.** Under **Discount codes** a superadmin creates a code. Pasport always picks the code itself (e.g.
  `K7QM-2XPA`), so the same code never exists twice. You choose a percentage (**Free** sets it to 100%), one app or all
  apps (also an app that is still free), and optionally a maximum and an end date. The dialog then shows the new code,
  with a button to copy it; it's also in the list. A tenant uses a code once. The switch turns a code off or on again.

![Creating a discount code: the percentage, the app, a maximum and an end date.](/screenshots/pasport/kortingscode-maken-en.jpg 'Creating a discount code: the percentage, the app, a maximum and an end date')

![The new discount code Pasport created, with a button to copy it.](/screenshots/pasport/kortingscode-klaar-en.jpg 'The new discount code Pasport created, with a button to copy it')

The app receives the user's tenants in the `tenants` claim, in the ID token and the access token:

```json
"tenants": [
    { "id": "…", "name": "Practice De Linde", "role": "admin", "database": "notes_practice_de_linde" }
]
```

The app then opens the tenant's database (and creates it if it does not exist yet).

## A superadmin in every app

A superadmin can enter every app that signs in through Pasport, even without a licence, and chooses which tenant to work
in. That makes it possible to give support. The ID token then contains `"superadmin": true`; the app does not have to
keep its own list of superadmins. Tenants the superadmin is not a member of are not in `tenants`. The app's server asks
Pasport for them, with its `client_id` and secret:

```bash
curl -u "<client_id>:<client_secret>" https://pasport.dafkedd.be/oidc/tenants
```

```json
{
    "tenants": [{ "id": "…", "name": "Practice De Linde", "database": "notes_practice_de_linde", "blocked": false }]
}
```

You get every tenant with a licence (or demo) for that app, never those of another app. `"blocked": true` means the
tenant or its licence is blocked: its members can no longer enter, a superadmin can. A wrong secret, or a public app
(without a secret), gives `401`.

In **KidiCare** a superadmin sees **Choose a childcare** after signing in: every daycare with a licence, also those
where nobody has signed in yet. One click and you work there as an admin; **All childcares** in the menu under your name
at the top right takes you back to the list. You are not added to the daycare's team. If you belong to a daycare
yourself, you start there.

![The list of daycares for a superadmin in KidiCare](/screenshots/pasport/superadmin-kiezer-en.jpg)

![The same list on a phone](/screenshots/pasport/superadmin-kiezer-gsm.jpg)

## Admitting someone without membership (guests)

A parent in KidiCare is not a member of the tenant but must be able to sign in. The app's server admits them with its
`client_id` and secret:

```bash
curl -X PUT -u "<client_id>:<client_secret>" https://pasport.dafkedd.be/oidc/guests \
    -H "content-type: application/json" \
    -d '{ "database": "kidicare_het_speelnest", "email": "ouder@example.be", "name": "Eva Maes", "locale": "nl", "start_url": "https://kidicare-api.dafkedd.be/api/auth/login" }'
```

`database` is that of a tenant with a valid licence for the app, `start_url` the address where the guest signs in
afterwards (same origin as a `redirect_uri`). The answer: `"status": "invited"` if Pasport sent an email with a personal
link (with `expires_at`), or `"active"` if this address already has an account: Pasport then sends nothing. The link is
never in the answer.

The same request with `DELETE`, `database` and `email` withdraws the access. In a guest's token `tenants` is empty: the
app itself knows what they may see. A blocked tenant or licence also keeps out its guests. Errors: `401` (secret),
`404 unknown_tenant`, `400` (address or `start_url`), `429` after 10 invitations per hour to the same address.

## Billing

The menu has **Billing**, for a tenant admin (and a superadmin). Per tenant:

- **Invoice details.** The name, the company number or the VAT number (either one is enough; the VAT number is optional:
  a practice that only provides exempt care isn't VAT registered), the address and the email address for invoices. A VAT
  number is checked with VIES (the European list of VAT numbers). Pasport also looks up whether the practice is on
  Peppol. You can only buy once these details are filled in; only an admin who may buy licences can change them.

    If VIES can't be reached, the details are saved anyway. The VAT number is then marked **not checked yet**; save
    again later to check it. A VAT number that VIES doesn't know is refused.

    ![VIES can't be reached: saved, but the VAT number hasn't been checked yet.](/screenshots/pasport/btw-niet-nagekeken.jpg 'VAT number not checked yet')

    ![The same on a phone.](/screenshots/pasport/btw-niet-nagekeken-gsm.jpg 'The same on a phone')

- **My licences.** Every app with the number of licences, monthly or yearly, and the end date (or the demo). **Renew or
  change** opens the buy dialog.
- **Invoices.** Every invoice with its number (`2026-0001`, per year without gaps), the amount (and excl. VAT), how it
  was sent, and the invoice as a **pdf** and as **UBL** (for accounting software).

**Buying.** All prices are excl. VAT. You buy for a month or a year: a new licence runs from now, renewing adds a period
to the end date, extra licences cost the price per day until the end date, and fewer licences take effect right away at
no cost (no refund). **Pay** opens the payment page (Bancontact, with a QR code). If it costs nothing (price 0 or a 100%
discount), it's paid straight away. After payment Pasport applies the licence and creates the invoice.

**Sending the invoice.** If the practice is on Peppol, the invoice goes via Peppol to its accounting software (UBL,
Peppol BIS Billing 3.0), with the pdf also by email. Otherwise by email, with the pdf and the UBL file.

**My company (seller).** A superadmin fills in their own company details under **Billing** › **My company**: name,
company number or VAT number (either one is enough, the other follows from it; the VAT number is checked with VIES),
address, email and bank account (IBAN). Without them nobody can buy. All invoices are listed below.

> **Not real yet.** Payment is simulated: the payment page has a **Pay (test)** button and nothing is charged. In
> production you can only buy what costs nothing until a payment provider (e.g. Mollie) is connected. Sending via Peppol
> is also simulated until a Peppol Access Point is chosen: the lookup does work for real, and the UBL is really created.
> Since 1 January 2026 e-invoices via Peppol are mandatory between Belgian businesses.

## A demo

A superadmin sets under **Apps** › **Price** how many days a demo lasts (14 by default, 0 = no demo, at most 90).

- **No licence when signing in.** When someone signs in to an app for which none of their tenants has a licence, Pasport
  shows the **No licence** screen (instead of `access_denied` straight away). Per tenant it shows what's possible:
  **Request a demo (14 days)** for an admin who may buy licences, or a note to ask an admin. There's also a button to
  **Buy apps**, and **Back to the app** (the app then gets `access_denied`). With `prompt=none` the app gets
  `access_denied` straight away, without a screen.
- **The demo.** A demo is a temporary licence for the whole tenant, with its own database. After requesting it, you go
  straight on to the app. A tenant gets one demo per app. **Buy apps** shows **X days of demo left**.
- **After the demo.** Members can still sign in, but only to read: the token has `"readOnly": true` for the tenant (and
  during the demo `"demoEndsAt"` with the end date). An app made with ProjectX CLI then shows a message with **Buy a
  licence** and refuses changes (`403 demo-ended`).
- **Buying after the demo.** When the tenant buys licences, the same database stays: the demo data is kept.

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

| Setting            | Value                                                                  |
| ------------------ | ---------------------------------------------------------------------- |
| Issuer             | Pasport's address, locally `http://localhost:4000`                     |
| Discovery          | `<issuer>/.well-known/openid-configuration`                            |
| `client_id`        | the `--id` from above                                                  |
| `client_secret`    | the secret from `add` (not for a public app)                           |
| `redirect_uri`     | exactly one of the `--redirect` addresses                              |
| Scope              | `openid profile email organizations`                                   |
| PKCE               | required, with `S256`                                                  |
| Register           | the same request with `prompt=create`                                  |
| Signed in recently | `max_age=300`: signed in more than 300 seconds ago, then sign in again |

Any OIDC library (such as `openid-client` or Auth.js) reads the rest from the discovery.

## What the app knows about you

| Scope           | Data                                                                                                      |
| --------------- | --------------------------------------------------------------------------------------------------------- |
| `openid`        | `sub`: your fixed, unique number at Pasport                                                               |
| `profile`       | `name`, `given_name`, `family_name`, `locale`, `eid_verified`                                             |
| `email`         | `email`, `email_verified`                                                                                 |
| `organizations` | `organizations`: your practices with your role, e.g. `[{ "name": "Practice De Linde", "role": "admin" }]` |
| no scope        | `superadmin`: only for a superadmin, always `true`                                                        |

They are in the ID token and in `/oidc/userinfo`. Pasport never passes on your national register number.

## Tokens

- **Access token** and **ID token**: JWTs signed with RS256, valid for 10 minutes. The public key is at `/oidc/jwks`;
  Pasport creates its key itself at the first sign-in (encrypted in the database).
- **Refresh token**: for new tokens without signing in again. A new one at every use (the old one expires), and it lives
  as long as your Pasport session.
- A code lives 60 seconds and works only once, and only with the right `code_verifier` (PKCE). If someone uses it again,
  the tokens from the first time expire too.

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
| `/oidc/tenants`                     | all tenants with a licence for the app                 |
| `/oidc/guests`                      | admit (PUT) or withdraw (DELETE) a guest               |
| `/oidc/end_session`                 | signing out                                            |
| `/oidc/register`                    | an app links itself with a link code                   |

The frontend forwards these routes to the backend, just like `/api`. Tested in `backend/test/oidc.e2e-spec.ts` and in
Playwright (`frontend/e2e/oidc.spec.ts`, with the demo app on port 4300).
