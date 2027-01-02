---
title: Sign in
description: Two ways to sign in. Email and password with a code from your app, or your eID with PIN.
---

## With email and password

1. The **Email** tab is already open: enter your email address and password.
2. Enter the 6-digit code from your authenticator app.

Phone not with you? Click **Use a recovery code** and enter one of your recovery codes. Each code works only once; the
home page shows how many you have left.

If your email address or password is wrong, Pasport only says the combination is wrong (not which of the two). After 5
wrong attempts you have to wait a quarter of an hour.

![Signing in with email and password.](/screenshots/pasport/aanmelden-wachtwoord-en.jpg 'Signing in with email and password')

![Then the code from your authenticator app.](/screenshots/pasport/2fa-code-en.jpg 'Then the code from your authenticator app')

## With your eID

1. Choose the **eID** tab at the top and insert your card into the reader. If you chose the eID last time, that tab is
   already open.
2. Enter your PIN and click **Sign in with eID**.

You enter the PIN in 4 boxes, just like the 6-digit 2FA code: after each digit you jump to the next box, backspace takes
you back and a pasted PIN is spread over the boxes. The digits are shown as dots.

An eID with PIN is already a second step by itself (something you have and something you know), so no code from the app
is needed. Your email address does have to be confirmed.

![Signing in with your eID and PIN.](/screenshots/pasport/aanmelden-eid-en.jpg 'Signing in with your eID and PIN')

## After signing in

The home page shows your name, your email address, whether your eID is verified, your practice and your role
(administrator or user), and how many recovery codes you have left. **Sign out** ends the session. A session stays valid
for 8 hours.

At the top right of every screen you choose the language and light or dark.

![Signed in: your details, your practice and your recovery codes.](/screenshots/pasport/aangemeld-en.jpg 'Signed in: your details, your practice and your recovery codes')

![And this is what it looks like on a phone.](/screenshots/pasport/aanmelden-gsm.jpg 'And this is what it looks like on a phone')

## The tour

The first time you reach the Overview, a short tour starts by itself. It moves from page to page and highlights what
each step is about, with an explanation next to it. You only see steps about what you can use: a user gets fewer than an
admin or superadmin.

1. Use **Next** and **Back** to go through the steps, and **Get started** to finish.
2. Not interested? Click **Skip**, click the cross, or press Escape.

After that it no longer starts by itself, not even in another browser. To see it again, click your name at the top right
and choose **Tour**.

![The tour starts when you first sign in.](/screenshots/pasport/rondleiding-welkom-en.jpg 'The tour starts when you first sign in')

![Each step highlights what it is about.](/screenshots/pasport/rondleiding-stap-en.jpg 'Each step highlights what it is about')

![Start it again through your name at the top right.](/screenshots/pasport/rondleiding-menu-en.jpg 'Start it again through your name at the top right')

![The tour on a phone.](/screenshots/pasport/rondleiding-gsm.jpg 'The tour on a phone')

If the explanation does not fit beside it, as with a very long card, it appears over it at the bottom.

![The step about your details.](/screenshots/pasport/rondleiding-gegevens.jpg 'The step about your details')

![The step about your details on a phone.](/screenshots/pasport/rondleiding-gegevens-gsm.jpg 'The step about your details on a phone')

## Forgot your password

When signing in with email, click **Forgot your password?** and enter your email address. You get a link that is valid
for 1 hour and works only once. With it you choose a new password (at least 12 characters). All your sessions are signed
out, and when you sign in Pasport still asks for your 2FA code. Pasport always gives the same answer, also for an
address without an account: that way nobody can find out who has an account.

## Your account

Click your name at the top right and choose **Account**. You see your email address and your password, each with a
**Change** button that opens its own window. You confirm every change with the code from your authenticator app (2FA):

- **Change email address**: enter the new address and your 2FA code. The new address gets a link to confirm it (valid
  for 24 hours); only then do you sign in with it. Your old address gets a notice.
- **Change password**: with your current password. Your other sessions are signed out, and you get a notice by email.
  Forgot your current password? Use the link **Forgot your current password?**.
