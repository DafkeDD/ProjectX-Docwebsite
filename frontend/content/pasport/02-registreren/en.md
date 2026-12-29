---
title: Register
description:
    Create an account in three steps. First your eID with PIN, then email, password and practice, then the confirmation
    email.
---

## Step 1: your eID

Insert your eID into the card reader. Pasport shows straight away whose card it is ("eID of ..."). Enter your PIN and
click **Read eID**. The card signs a one-time challenge from Pasport; Pasport checks that signature and the card's
certificate.

You enter the PIN in 4 boxes, just like the 6-digit 2FA code: after each digit you jump to the next box, backspace takes
you back and a pasted PIN is spread over the boxes. The digits are shown as dots.

Your PIN only goes to your card reader, through the dafke-eid program on your computer. If dafke-eid is not running,
there is no card in the reader or the PIN is wrong, Pasport says so in plain words (with the attempts you have left).

If this eID already belongs to an account, it stops here: one eID, one account.

![Step 1: the eID is found, you enter your PIN.](/screenshots/pasport/registreren-eid-en.jpg 'Step 1: the eID is found, you enter your PIN')

## Step 2: your account

Pasport greets you by your first name and asks for:

- **Email address**
- **Password**: at least 12 characters, twice
- **Name of your practice**: Pasport creates it and you become its administrator

![Step 2: email, password and practice.](/screenshots/pasport/registreren-account-en.jpg 'Step 2: email, password and practice')

## Step 3: confirm your email

You get an email with a link that is valid for 24 hours. Click it and your email address is confirmed. Only then can you
sign in. No email? The sign-in screen has a button to send it again.

If the email address already exists, Pasport does not say so on screen (so nobody can find out who has an account). The
owner of that address does get an email.

![Step 3: check your inbox.](/screenshots/pasport/registreren-mail-en.jpg 'Step 3: check your inbox')

## At your first sign-in: 2FA

The first time you sign in, you set up two-step verification:

1. Scan the QR code with an authenticator app (Microsoft Authenticator, Google Authenticator, ...). If scanning does not
   work, the key is shown as text too.
2. Enter the 6-digit code from the app.
3. You get **10 recovery codes**. Keep them safe: you only see them once. Each code works once, for when you don't have
   your phone.

![Setting up 2FA: scan the QR code and enter the first code.](/screenshots/pasport/2fa-instellen-en.jpg 'Setting up 2FA: scan the QR code and enter the first code')

![The 10 recovery codes, shown only once.](/screenshots/pasport/herstelcodes-en.jpg 'The 10 recovery codes, shown only once')

## An account without eID: only with an invitation

An app with a licence, such as KidiCare, can admit someone as a **guest**, for example a parent. Pasport sends them an
email with a personal link: valid for 7 days, usable once. Your email address is fixed; you only choose a password and
check your name. No eID or practice is needed, but 2FA is: you set it up when you first sign in.

A guest can only use the app that invited them, for as long as that app allows it. If you later become a member of a
practice, Pasport first asks you to read your eID once.

![A guest creates an account without eID.](/screenshots/pasport/gast-account.jpg 'A guest creates an account without eID')

![The same screen on a phone.](/screenshots/pasport/gast-account-gsm.jpg 'The same screen on a phone')
