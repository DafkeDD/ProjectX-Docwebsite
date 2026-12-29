---
title: Registreren
description:
    Een account maken in drie stappen. Eerst je eID met PIN, dan e-mail, wachtwoord en praktijk, dan de
    bevestigingsmail.
---

## Stap 1: je eID

Steek je eID in de kaartlezer. Pasport toont meteen wiens kaart het is ("eID van ..."). Geef je PIN en klik op **eID
inlezen**. De kaart ondertekent een eenmalige vraag van Pasport; Pasport controleert die handtekening en het certificaat
van de kaart.

De PIN geef je in 4 vakjes, net als de code van 6 cijfers bij 2FA: na elk cijfer spring je naar het volgende vakje, met
backspace ga je terug en een geplakte PIN wordt over de vakjes verdeeld. De cijfers staan als bolletjes.

Je PIN gaat alleen naar je kaartlezer, via het programma dafke-eid op je pc. Draait dafke-eid niet, zit er geen kaart in
de lezer of is de PIN fout, dan zegt Pasport dat in gewone woorden (met het aantal pogingen dat je nog hebt).

Hoort deze eID al bij een account, dan stopt het hier: één eID, één account.

![Stap 1: de eID is gevonden, je geeft je PIN.](/screenshots/pasport/registreren-eid.jpg 'Stap 1: de eID is gevonden, je geeft je PIN')

## Stap 2: je account

Pasport begroet je met je voornaam en vraagt:

- **E-mailadres**
- **Wachtwoord**: minstens 12 tekens, twee keer
- **Naam van je praktijk**: Pasport maakt ze aan en jij wordt er de beheerder van

![Stap 2: e-mail, wachtwoord en praktijk.](/screenshots/pasport/registreren-account.jpg 'Stap 2: e-mail, wachtwoord en praktijk')

## Stap 3: je e-mail bevestigen

Je krijgt een mail met een link die 24 uur geldig is. Klik erop en je e-mailadres is bevestigd. Pas daarna kan je je
aanmelden. Geen mail gekregen? Op het aanmeldscherm staat een knop om ze opnieuw te sturen.

Bestaat het e-mailadres al, dan zegt Pasport dat niet op het scherm (zo kan niemand uitzoeken wie er een account heeft).
De eigenaar van dat adres krijgt wel een mail.

![Stap 3: kijk in je mailbox.](/screenshots/pasport/registreren-mail.jpg 'Stap 3: kijk in je mailbox')

## Bij je eerste aanmelding: 2FA

De eerste keer dat je je aanmeldt, stel je tweestapsverificatie in:

1. Scan de QR-code met een authenticator-app (Microsoft Authenticator, Google Authenticator, ...). Lukt scannen niet,
   dan staat de sleutel er ook in tekst.
2. Geef de code van 6 cijfers uit de app.
3. Je krijgt **10 herstelcodes**. Bewaar ze goed: je ziet ze maar één keer. Elke code werkt één keer, voor als je je
   telefoon niet bij hebt.

![2FA instellen: scan de QR-code en geef de eerste code.](/screenshots/pasport/2fa-instellen.jpg '2FA instellen: scan de QR-code en geef de eerste code')

![De 10 herstelcodes, die je maar één keer ziet.](/screenshots/pasport/herstelcodes.jpg 'De 10 herstelcodes, die je maar één keer ziet')

## Een account zonder eID: enkel met een uitnodiging

Een app met een licentie, zoals KidiCare, kan iemand als **gast** toelaten, bv. een ouder. Die krijgt van Pasport een
mail met een persoonlijke link: 7 dagen geldig, één keer te gebruiken. Je e-mailadres ligt vast; je kiest enkel een
wachtwoord en kijkt je naam na. Een eID of een praktijk is niet nodig, 2FA wel: die stel je in bij je eerste aanmelding.

Een gast kan enkel in de app die hem uitnodigde, zolang die hem toelaat. Word je later lid van een praktijk, dan vraagt
Pasport eerst om je eID één keer in te lezen.

![Een gast maakt een account zonder eID.](/screenshots/pasport/gast-account.jpg 'Een gast maakt een account zonder eID')

![Hetzelfde scherm op een gsm.](/screenshots/pasport/gast-account-gsm.jpg 'Hetzelfde scherm op een gsm')
