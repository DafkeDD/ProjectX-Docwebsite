---
title: Registrieren
description:
    Ein Konto in drei Schritten. Zuerst deine eID mit PIN, dann E-Mail, Passwort und Praxis, dann die Bestätigungsmail.
---

## Schritt 1: deine eID

Stecke deine eID in den Kartenleser. Pasport zeigt sofort, wem die Karte gehört („eID von ..."). Gib deine PIN ein und
klicke auf **eID einlesen**. Die Karte signiert eine einmalige Anfrage von Pasport; Pasport prüft diese Signatur und das
Zertifikat der Karte.

Die PIN gibst du in 4 Feldern ein, genau wie den 6-stelligen 2FA-Code: Nach jeder Ziffer springst du ins nächste Feld,
mit der Rücktaste gehst du zurück, und eine eingefügte PIN wird auf die Felder verteilt. Die Ziffern erscheinen als
Punkte.

Deine PIN geht nur an deinen Kartenleser, über das Programm dafke-eid auf deinem PC. Läuft dafke-eid nicht, steckt keine
Karte im Leser oder ist die PIN falsch, sagt Pasport das in einfachen Worten (mit den verbleibenden Versuchen).

Gehört diese eID schon zu einem Konto, endet es hier: eine eID, ein Konto.

![Schritt 1: Die eID ist gefunden, du gibst deine PIN ein.](/screenshots/pasport/registreren-eid-de.jpg 'Schritt 1: Die eID ist gefunden, du gibst deine PIN ein')

## Schritt 2: dein Konto

Pasport begrüßt dich mit deinem Vornamen und fragt nach:

- **E-Mail-Adresse**
- **Passwort**: mindestens 12 Zeichen, zweimal
- **Name deiner Praxis**: Pasport legt sie an und du wirst ihr Administrator

![Schritt 2: E-Mail, Passwort und Praxis.](/screenshots/pasport/registreren-account-de.jpg 'Schritt 2: E-Mail, Passwort und Praxis')

## Schritt 3: deine E-Mail bestätigen

Du bekommst eine E-Mail mit einem Link, der 24 Stunden gültig ist. Klicke darauf und deine E-Mail-Adresse ist bestätigt.
Erst danach kannst du dich anmelden. Keine E-Mail bekommen? Auf dem Anmeldebildschirm gibt es einen Knopf, um sie erneut
zu senden.

Existiert die E-Mail-Adresse schon, sagt Pasport das nicht auf dem Bildschirm (so kann niemand herausfinden, wer ein
Konto hat). Der Inhaber dieser Adresse bekommt aber eine E-Mail.

![Schritt 3: Sieh in dein Postfach.](/screenshots/pasport/registreren-mail-de.jpg 'Schritt 3: Sieh in dein Postfach')

## Bei deiner ersten Anmeldung: 2FA

Beim ersten Anmelden richtest du die Zwei-Faktor-Bestätigung ein:

1. Scanne den QR-Code mit einer Authenticator-App (Microsoft Authenticator, Google Authenticator, ...). Klappt das
   Scannen nicht, steht der Schlüssel auch als Text da.
2. Gib den 6-stelligen Code aus der App ein.
3. Du bekommst **10 Wiederherstellungscodes**. Bewahre sie gut auf: Du siehst sie nur einmal. Jeder Code funktioniert
   einmal, für den Fall, dass du dein Telefon nicht dabeihast.

![2FA einrichten: Scanne den QR-Code und gib den ersten Code ein.](/screenshots/pasport/2fa-instellen-de.jpg '2FA einrichten: Scanne den QR-Code und gib den ersten Code ein')

Richtest du 2FA auf einem Handy oder Tablet ein, kannst du den QR-Code nicht mit demselben Gerät scannen. Deshalb steht
dort oben ein Knopf **In Authenticator-App öffnen**: Er öffnet die App mit deinem Konto bereits ausgefüllt.

![2FA auf dem Handy einrichten: Der Knopf öffnet deine Authenticator-App.](/screenshots/pasport/2fa-instellen-gsm.jpg '2FA auf dem Handy einrichten: Der Knopf öffnet deine Authenticator-App')

![Die 10 Wiederherstellungscodes, nur einmal angezeigt.](/screenshots/pasport/herstelcodes-de.jpg 'Die 10 Wiederherstellungscodes, nur einmal angezeigt')

## Ein Konto ohne eID: nur mit Einladung

Eine App mit Lizenz, etwa KidiCare, kann jemanden als **Gast** zulassen, zum Beispiel einen Elternteil. Pasport schickt
ihm eine E-Mail mit einem persönlichen Link: 7 Tage gültig, einmal verwendbar. Ihre E-Mail-Adresse steht fest; Sie
wählen nur ein Passwort und prüfen Ihren Namen. Eine eID oder Praxis ist nicht nötig, 2FA schon: Sie richten sie bei der
ersten Anmeldung ein.

Ein Gast kann nur die App nutzen, die ihn eingeladen hat, solange sie ihn zulässt. Werden Sie später Mitglied einer
Praxis, haben Sie 30 Tage, um Ihre eID einzulesen (siehe unten).

![Ein Gast erstellt ein Konto ohne eID.](/screenshots/pasport/gast-account.jpg 'Ein Gast erstellt ein Konto ohne eID')

![Derselbe Bildschirm auf einem Handy.](/screenshots/pasport/gast-account-gsm.jpg 'Derselbe Bildschirm auf einem Handy')

## In eine Praxis eingeladen: Ihre eID innerhalb von 30 Tagen

Lädt ein Administrator Sie in seine Praxis ein, dürfen Sie Ihr Konto zuerst ohne eID erstellen. Klicken Sie in Schritt 1
auf **Vorerst ohne eID weiter** und geben Sie Ihre Vornamen und Ihren Nachnamen selbst ein. Sie sind sofort Mitglied der
Praxis und stehen in der Liste der Mitglieder. In KidiCare kommen Sie bei Ihrer ersten Anmeldung von selbst ins
**Team**, als Betreuer.

![Registrieren ohne eID, mit einer Einladung.](/screenshots/pasport/registreren-zonder-eid.jpg 'Registrieren ohne eID, mit einer Einladung')

Ab Ihrer ersten Anmeldung haben Sie **30 Tage**, um Ihre eID einzulesen. Das Dashboard zeigt, bis wann. Mit **eID
einlesen** erledigen Sie es sofort.

![Das Dashboard zeigt, wie viel Zeit Sie haben.](/screenshots/pasport/eid-melding.jpg 'Das Dashboard zeigt, wie viel Zeit Sie haben')

![Der Hinweis auf einem Handy.](/screenshots/pasport/eid-melding-gsm.jpg 'Der Hinweis auf einem Handy')

Sind die 30 Tage vorbei, zeigt Pasport nur noch den Bildschirm zum Einlesen Ihrer eID, und die anderen Apps lassen Sie
nicht mehr hinein. Nach dem Einlesen funktioniert sofort wieder alles. Einladen kann nur, wer seine eID bereits
eingelesen hat.

![Nach 30 Tagen: zuerst Ihre eID einlesen.](/screenshots/pasport/eid-verlopen.jpg 'Nach 30 Tagen: zuerst Ihre eID einlesen')
