---
title: Anmeldung bei anderen Apps (OIDC)
description:
    Pasport ist ein OpenID-Connect-Server. Andere Apps melden über Pasport an; registrieren können Sie sich nur bei
    Pasport.
---

## So funktioniert es

Pasport ist der einzige Ort, an dem Sie ein Konto anlegen und Ihre Identität nachweisen (eID, E-Mail, 2FA). Jede andere
App meldet über Pasport an, mit OpenID Connect (Authorization Code mit PKCE):

1. In der App klicken Sie auf **Anmelden**. Die App schickt Sie zu Pasport.
2. Sind Sie noch nicht angemeldet, melden Sie sich bei Pasport an (eID + PIN oder E-Mail + Passwort + 2FA). Pasport
   zeigt, für welche App: „Sie melden sich bei Notizen an."
3. Pasport schickt Sie mit einem Code zurück zur App. Der Server der App tauscht diesen Code gegen Tokens und weiß, wer
   Sie sind, mit Ihrer Praxis und Ihrer Rolle.

Sind Sie bei Pasport bereits angemeldet (eine Sitzung dauert 8 Stunden), kommen Sie ohne Formular direkt zurück in die
App. Eine Anmeldung genügt für alle Apps.

Klicken Sie in der App auf **Registrieren**, landen Sie auf dem Registrierungsbildschirm von Pasport. Nach der
Registrierung (eID, E-Mail bestätigen, 2FA) geht es weiter zur App.

## Eine App mit einem Verknüpfungscode verbinden

`davey@itworxs.be` ist immer Superadmin (weitere Superadmins: `PASPORT_SUPERADMINS=a@b.be,c@d.be` in `backend/.env`).
Nach der Anmeldung landen alle auf dem Dashboard (`/dashboard`) mit einer Seitenleiste links. **Übersicht** zeigt Ihre
Daten; ein Superadmin sieht dort auch die Zahlen und die letzten Codes und hat zusätzlich **Apps**,
**Verknüpfungscodes**, **Benutzer** (alle Konten, mit eID, 2FA und der letzten Anmeldung) und **Mandanten** (die
Organisationen mit ihren Administratoren und Mitgliedern; ein Klick auf einen Mandanten zeigt seine Mitglieder). Auf der
Seite eines Mandanten kann ein Superadmin ihn **sperren** (nach Bestätigung) und wieder **freigeben**. Wer nur zu
gesperrten Mandanten gehört, kann sich nicht mehr anmelden (mit Passwort oder eID) und wird sofort überall abgemeldet;
Apps erhalten einen gesperrten Mandanten nicht mehr im Scope `organizations`. Superadmins werden nie ausgesperrt. Auf
dem Smartphone liegt die Seitenleiste hinter dem Menü oben links. Das **Suchfeld** oben (oder Strg K, ⌘K auf einem Mac)
findet jede Seite und für einen Superadmin auch Benutzer, Mandanten und Apps. Oben rechts zeigt eine **Glocke** Ihre
Benachrichtigungen (sie läutet bei einer neuen Benachrichtigung) (die Zahl ist, was Sie noch nicht gelesen haben): eine
Begrüßung, eine Anmeldung mit einem Wiederherstellungscode und für einen Superadmin jede App, die sich verknüpft. Ein
Klick auf eine Benachrichtigung öffnet die zugehörige Seite; **Alle als gelesen markieren** setzt die Zahl auf null.
Daneben steht Ihr Name: Sein Menü öffnet die **Einstellungen** (ein Fenster mit Darstellung, hell, dunkel oder wie Ihr
System, und Sprache) und meldet Sie ab. Mit der Hamburger-Schaltfläche oben links bleiben nur die Symbole; Ihr Browser
merkt sich das. So verbinden Sie eine App:

1. Klicken Sie auf **Neuer Verknüpfungscode** (bei Verknüpfungscodes oder Apps). Geben Sie im Fenster optional den Namen
   der App ein und klicken Sie auf **Verknüpfungscode erstellen**. Sie sehen den Code (z. B. `PSP-ABCD-EFGH-JKMN-PQRS`)
   nur einmal, zusammen mit der Adresse des Anmeldeservers; das Kopiersymbol legt ihn in die Zwischenablage. Er ist 24
   Stunden gültig. **Neuen Code erstellen** erstellt sofort einen weiteren, **Fertig** schließt das Fenster.
2. Geben Sie den Code der App. Die ProjectX CLI fragt ihn unter **Anschluss an einen OIDC-Server** ab; eine andere App
   sendet ihn selbst an `POST /oidc/register`:

```json
{
    "code": "PSP-ABCD-EFGH-JKMN-PQRS",
    "client_name": "Notizen",
    "redirect_uris": ["https://notizen.dafkedd.be/callback"],
    "post_logout_redirect_uris": ["https://notizen.dafkedd.be/"]
}
```

3. Pasport antwortet mit der `client_id` und dem `client_secret` (mit `"token_endpoint_auth_method": "none"` eine
   öffentliche App, ohne Geheimnis). Ab dann ist der Code **Verwendet** und unbrauchbar, und die App steht unter
   **Verknüpfte Apps**.

Unter **Verknüpfungscodes** können Sie jeden Code **löschen**, auch einen verwendeten oder abgelaufenen. Ein offener
Code funktioniert dann sofort nicht mehr; die App eines verwendeten Codes bleibt verknüpft. Existiert diese App nicht
mehr, steht das beim Code.

![Jeder Verknüpfungscode lässt sich löschen.](/screenshots/pasport/koppelcodes-verwijderen.jpg 'Verknüpfungscodes löschen')

![Verknüpfungscodes auf dem Smartphone löschen.](/screenshots/pasport/koppelcodes-verwijderen-gsm.jpg 'Verknüpfungscodes auf dem Smartphone löschen')

Unter **Apps** löschen Sie eine App: Niemand kann sich mehr über Pasport bei ihr anmelden, und ihre Tokens verfallen.
Haben Mandanten eine Lizenz oder Demo für die App, nennt das Fenster die Anzahl, und Sie geben zuerst den Namen der App
ein. Lizenzen, Zahlungen und Rabattcodes der App werden mitgelöscht; Rechnungen bleiben erhalten. Die Datenbanken der
App selbst löscht Pasport nicht. Über die API gehört dann `?licenses=delete` dazu, sonst kommt `409 app-has-licenses`.

![Eine App mit Lizenz löschen: zuerst den Namen eingeben.](/screenshots/pasport/app-verwijderen.jpg 'Eine App löschen')

![Eine App auf dem Smartphone löschen.](/screenshots/pasport/app-verwijderen-gsm.jpg 'Eine App auf dem Smartphone löschen')

Ein falscher Code ergibt `401 invalid_link_code`; nach 10 falschen Codes in 15 Minuten verweigert Pasport eine Weile
(`429`).

## Mandanten erstellen und Personen einladen

Ein Superadmin erstellt einen Mandanten mit **Neuer Mandant** bei Mandanten: ein Fenster mit dem Namen und darunter den
Personen, die Sie gleich einladen. Suchen Sie ein bestehendes Konto nach Name oder E-Mail-Adresse oder geben Sie eine
neue Adresse ein, und wählen Sie für jede Person **Benutzer** oder **Administrator**; mindestens ein Administrator ist
erforderlich. Auf der Seite eines Mandanten öffnet **Jemanden einladen** (neben Sperren) dieselbe Liste, sodass Sie
mehrere Personen gleichzeitig einladen. Pasport sendet jeder Person eine E-Mail mit einem Link (7 Tage gültig, einmal
verwendbar). Wer bereits ein Konto hat, meldet sich an und klickt auf **Einladung annehmen**. Wer noch keines hat,
erstellt eines, mit seiner eID oder zuerst ohne (dann liest er sie innerhalb von 30 Tagen ein, siehe Registrieren), ohne
eigene Praxis, und ist sofort Mitglied (die E-Mail hat die Adresse bereits bestätigt). Die offenen Einladungen stehen
unter den Mitgliedern; **Widerrufen** macht den Link ungültig. **Erneut senden** schickt eine neue E-Mail mit einem
neuen Link (gleiche Rolle, wieder 7 Tage gültig); der alte Link funktioniert dann nicht mehr.

![Erneut senden oder widerrufen.](/screenshots/pasport/uitnodiging-opnieuw.jpg 'Erneut senden oder widerrufen')

![Dasselbe auf einem Handy.](/screenshots/pasport/uitnodiging-opnieuw-gsm.jpg 'Dasselbe auf einem Handy')

Ein Administrator eines Mandanten (kein Superadmin) sieht ebenfalls **Mandanten**, nur mit seinen eigenen Mandanten, und
lädt dort seine Kollegen ein; er gibt deren E-Mail-Adresse ein, denn die Liste der Konten sieht nur ein Superadmin.

Personen einladen oder einen Mandanten erstellen kann nur, wer seine eID bereits eingelesen hat. Eine E-Mail-Adresse
kann in mehrere Mandanten eingeladen werden; eine neue Einladung ersetzt nur eine ältere für denselben Mandanten.

## Mitglieder, Rollen und wer Lizenzen kaufen darf

Auf der Seite eines Mandanten verwaltet ein Administrator die Mitglieder. Für jedes Mitglied wählt er die Rolle,
**Administrator** oder **Benutzer**, und mit dem Schalter **Darf kaufen**, ob ein Administrator Lizenzen kaufen darf.
Nur ein Administrator, der es darf, sieht **Apps kaufen** und die Schaltflächen zum Kaufen; das Backend lehnt alle
anderen ab (`403 not-buyer`). Der erste Administrator eines Mandanten darf sofort kaufen; wer später Administrator wird,
darf es erst, wenn ein Administrator es einschaltet. Wer Benutzer wird, darf nicht mehr kaufen. Ein Mandant behält immer
mindestens einen Administrator (`409 last-admin`) und mindestens einen Administrator, der kaufen darf
(`409 last-buyer`). Ein Superadmin darf immer kaufen. Unter dem Namen oben rechts steht **Superadmin**,
**Administrator** oder **Benutzer**.

## Benutzer verwalten (Superadmin)

Unter **Benutzer** klickt ein Superadmin auf einen Namen. Die Seite dieses Benutzers zeigt, ob die eID eingelesen ist
(und wann), ob 2FA aktiv ist, ob die E-Mail-Adresse bestätigt ist, wann er sich zuletzt angemeldet hat, wie viele
Sitzungen offen sind und in welchen Mandanten er mit welcher Rolle ist. Jede Aktion fragt zuerst nach einer Bestätigung:

- **Passwort zurücksetzen:** eine E-Mail mit einem Link zum Wählen eines neuen Passworts (1 Stunde gültig), wie bei
  Passwort vergessen.
- **2FA zurücksetzen:** für jemanden, der seine Authenticator-App verloren hat. Die 2FA wird entfernt, er wird überall
  abgemeldet und richtet die 2FA bei der nächsten Anmeldung neu ein.
- **Sperren:** er kann sich nicht mehr bei Pasport und den Apps anmelden (mit Passwort oder eID: `403 account-blocked`)
  und wird sofort überall abgemeldet. In der Liste steht **Gesperrt** neben seinem Namen. **Freigeben** macht es
  rückgängig. Ein Superadmin kann nicht gesperrt werden.

## Lizenzen und Rabattcodes

Jede App ist mandantenfähig: Jeder Mandant hat eine eigene Datenbank, pro App. Pasport hält fest, welcher Mandant welche
App hat, wie viele Lizenzen und wie die Datenbank heißt.

- **Einen Preis festlegen.** Unter **Apps** klickt ein Superadmin auf **Preis**: ein Preis pro Lizenz pro Monat, exkl.
  MwSt. (z. B. `12,50`) und eine kurze Beschreibung. Ohne Preis ist die App kostenlos und jeder darf sie nutzen, ohne
  Lizenz.
- **Veröffentlichen.** Eine App mit einem Preis erscheint erst unter **Apps kaufen**, wenn ein Superadmin sie
  veröffentlicht: unter **Apps** der Schalter in der Spalte **Im Shop**. Erst dann kann ein Mandant sie kaufen oder eine
  Demo anfordern. Eine kostenlose App kann nicht veröffentlicht werden (der Schalter ist aus, mit einer Erklärung).
  Nehmen Sie eine App aus dem Shop, kann kein neuer Mandant sie mehr kaufen; ein Mandant mit einer Lizenz behält sie und
  kann verlängern oder die Anzahl ändern. Apps, die schon vor diesem Schalter einen Preis hatten, sind veröffentlicht.
- **Tester.** Um eine App vor der Veröffentlichung testen zu lassen, klicken Sie unter **Apps** auf **Tester** und fügen
  jemanden mit der E-Mail-Adresse seines Kontos hinzu (eine unbekannte Adresse ergibt einen Fehler). Für einen Tester
  verhält sich die App, als wäre sie veröffentlicht: Sie erscheint unter **Apps kaufen**, und der Tester kann eine Demo
  anfordern oder Lizenzen für einen Mandanten kaufen, für den er kaufen darf. Öffnet er die App ohne Lizenz, kann er auf
  dem Bildschirm **Keine Lizenz** eine Demo anfordern. **Entfernen** nimmt ihn von der Liste; eine Lizenz oder Demo, die
  sein Mandant schon hat, bleibt.
- **Apps kaufen.** Ein Administrator, der Lizenzen kaufen darf, sieht im Menü **Apps kaufen**: jede veröffentlichte App,
  als Karte mit Beschreibung und Preis pro Lizenz (bei mehreren Mandanten: ein Tab pro Mandant). **Lizenzen kaufen**
  (oder **Anzahl ändern**) öffnet ein Fenster: die Anzahl und optional ein Rabattcode; monatlich oder jährlich, und
  Pasport zeigt sofort die Kosten: den Betrag exkl. MwSt., die MwSt. (21 %), den Gesamtbetrag und bis wann die Lizenz
  dann läuft. Die Seite des Mandanten zeigt **Lizenzen**, nur mit den Apps, für die der Mandant Lizenzen hat (noch
  keine: eine Schaltfläche zu Apps kaufen): wie viele es gibt, wie viele genutzt werden, den Rabatt und (hinter dem
  Augensymbol) den Namen der Datenbank (`<app>_<tenant>`, z. B. `notities_praktijk_de_linde`). Kaufen kann nur, wer
  seine eID bereits eingelesen hat. Bezahlt wird über die Zahlungsseite (siehe [Abrechnung](#abrechnung)).
- **Wer Zugang hat.** Jedes Mitglied des Mandanten erhält die App automatisch, mit seiner Rolle im Mandanten als
  App-Rolle (`admin` oder `user`), solange es Lizenzen gibt: die ersten Mitglieder zuerst. Wer keine Lizenz hat (und
  kein Superadmin ist), erhält bei der Anmeldung `access_denied`.
- **Sperren.** Ein Superadmin klickt bei einer Lizenz auf **Sperren** (nach Bestätigung). Dann kann sich niemand aus
  diesem Mandanten mehr bei der App anmelden, und ein Refresh-Token ergibt `invalid_grant`. **Freigeben** macht das
  rückgängig.
- **Rabattcodes.** Unter **Rabattcodes** erstellt ein Superadmin einen Code. Pasport wählt den Code immer selbst (z. B.
  `K7QM-2XPA`), damit derselbe Code nie zweimal existiert. Sie wählen einen Prozentsatz (**Kostenlos** setzt ihn auf 100
  %), eine App oder alle Apps (auch eine App, die noch kostenlos ist) und optional ein Maximum und ein Enddatum. Danach
  zeigt das Fenster den neuen Code mit einer Schaltfläche zum Kopieren; er steht auch in der Liste. Ein Mandant
  verwendet einen Code einmal. Mit dem Schalter deaktivieren oder aktivieren Sie einen Code.

![Einen Rabattcode erstellen: der Prozentsatz, die App, ein Maximum und ein Enddatum.](/screenshots/pasport/kortingscode-maken-de.jpg 'Einen Rabattcode erstellen: der Prozentsatz, die App, ein Maximum und ein Enddatum')

![Der neue Rabattcode, den Pasport erstellt hat, mit einer Schaltfläche zum Kopieren.](/screenshots/pasport/kortingscode-klaar-de.jpg 'Der neue Rabattcode, den Pasport erstellt hat, mit einer Schaltfläche zum Kopieren')

Die App erhält die Mandanten des Benutzers in der Claim `tenants`, im ID-Token und im Access-Token:

```json
"tenants": [
    { "id": "…", "name": "Praxis De Linde", "role": "admin", "database": "notizen_praxis_de_linde" }
]
```

Die App öffnet dann die Datenbank des Mandanten (und legt sie an, wenn es sie noch nicht gibt).

## Ein Superadmin in jeder App

Ein Superadmin kann jede App öffnen, die über Pasport anmeldet, auch ohne Lizenz, und wählt dort selbst, bei welchem
Mandanten er arbeitet. So kann er Support geben. Im ID-Token steht dann `"superadmin": true`; die App muss keine eigene
Liste von Superadmins führen. Mandanten, in denen er kein Mitglied ist, stehen nicht in `tenants`. Der Server der App
fragt sie bei Pasport ab, mit seiner `client_id` und seinem Geheimnis:

```bash
curl -u "<client_id>:<client_secret>" https://pasport.dafkedd.be/oidc/tenants
```

```json
{
    "tenants": [{ "id": "…", "name": "Praxis De Linde", "database": "notizen_praxis_de_linde", "blocked": false }]
}
```

Sie erhalten jeden Mandanten mit einer Lizenz (oder Demo) für diese App, nie die einer anderen App. Bei
`"blocked": true` ist der Mandant oder seine Lizenz gesperrt: Seine Mitglieder kommen nicht mehr hinein, ein Superadmin
schon. Ein falsches Geheimnis oder eine öffentliche App (ohne Geheimnis) ergibt `401`.

In **KidiCare** sieht ein Superadmin nach der Anmeldung **Kita wählen**: alle Kitas mit einer Lizenz, auch solche, in
denen sich noch niemand angemeldet hat. Ein Klick und Sie arbeiten dort als Administrator; **Alle Kitas** im Menü unter
Ihrem Namen oben rechts bringt Sie zurück zur Liste. Sie werden nicht in das Team der Kita aufgenommen. Gehören Sie
selbst zu einer Kita, starten Sie dort.

![Die Liste der Kitas für einen Superadmin in KidiCare](/screenshots/pasport/superadmin-kiezer-de.jpg)

![Dieselbe Liste auf einem Handy](/screenshots/pasport/superadmin-kiezer-gsm.jpg)

## Jemanden ohne Mitgliedschaft zulassen (Gäste)

Ein Elternteil in KidiCare ist kein Mitglied des Tenants, muss sich aber anmelden können. Der Server der App lässt ihn
mit seiner `client_id` und seinem Geheimnis zu:

```bash
curl -X PUT -u "<client_id>:<client_secret>" https://pasport.dafkedd.be/oidc/guests \
    -H "content-type: application/json" \
    -d '{ "database": "kidicare_het_speelnest", "email": "ouder@example.be", "name": "Eva Maes", "locale": "nl", "start_url": "https://kidicare-api.dafkedd.be/api/auth/login" }'
```

`database` ist die eines Tenants mit gültiger Lizenz für die App, `start_url` die Adresse, an der sich der Gast danach
anmeldet (gleiche Herkunft wie eine `redirect_uri`). Die Antwort: `"status": "invited"`, wenn Pasport eine E-Mail mit
einem persönlichen Link geschickt hat (mit `expires_at`), oder `"active"`, wenn diese Adresse schon ein Konto hat: Dann
schickt Pasport nichts. Der Link steht nie in der Antwort.

Dieselbe Anfrage mit `DELETE`, `database` und `email` entzieht den Zugang. Im Token eines Gasts ist `tenants` leer: Die
App weiß selbst, was er sehen darf. Ein gesperrter Tenant oder eine gesperrte Lizenz lässt auch die Gäste nicht durch.
Fehler: `401` (Geheimnis), `404 unknown_tenant`, `400` (Adresse oder `start_url`), `429` nach 10 Einladungen pro Stunde
an dieselbe Adresse.

## Abrechnung

Im Menü steht **Abrechnung**, für einen Administrator eines Mandanten (und einen Superadmin). Pro Mandant:

- **Rechnungsdaten.** Der Name, die Unternehmensnummer oder die USt-IdNr. (eines von beiden genügt; die USt-IdNr. ist
  optional: Eine Praxis, die nur befreite Pflegeleistungen erbringt, ist nicht mehrwertsteuerpflichtig), die Adresse und
  die E-Mail-Adresse für Rechnungen. Eine USt-IdNr. wird bei VIES geprüft (dem europäischen Verzeichnis der USt-IdNrn.).
  Pasport prüft auch, ob die Praxis auf Peppol ist. Kaufen ist erst möglich, wenn diese Daten ausgefüllt sind; nur ein
  Administrator, der Lizenzen kaufen darf, kann sie ändern.

    Ist VIES gerade nicht erreichbar, werden die Daten trotzdem gespeichert. Die USt-IdNr. ist dann als **noch nicht
    geprüft** markiert; speichern Sie später erneut, um sie zu prüfen. Eine USt-IdNr., die VIES nicht kennt, wird
    abgelehnt.

    ![VIES ist nicht erreichbar: gespeichert, aber die USt-IdNr. ist noch nicht geprüft.](/screenshots/pasport/btw-niet-nagekeken.jpg 'USt-IdNr. noch nicht geprüft')

    ![Dasselbe auf einem Handy.](/screenshots/pasport/btw-niet-nagekeken-gsm.jpg 'Dasselbe auf einem Handy')

- **Meine Lizenzen.** Jede App mit der Anzahl, monatlich oder jährlich, und dem Enddatum (oder der Demo). **Verlängern
  oder ändern** öffnet das Kauffenster.
- **Rechnungen.** Jede Rechnung mit ihrer Nummer (`2026-0001`, pro Jahr lückenlos), dem Betrag (auch exkl. MwSt.), wie
  sie versendet wurde, und die Rechnung als **PDF** und als **UBL** (für eine Buchhaltungssoftware).

**Kaufen.** Alle Preise sind exkl. MwSt. Sie kaufen für einen Monat oder ein Jahr: Eine neue Lizenz läuft ab jetzt,
Verlängern fügt dem Enddatum einen Zeitraum hinzu, zusätzliche Lizenzen kosten den Preis pro Tag bis zum Enddatum, und
weniger Lizenzen gelten sofort und kostenlos (keine Erstattung). **Bezahlen** öffnet die Zahlungsseite (Bancontact, mit
einem QR-Code). Kostet es nichts (Preis 0 oder 100 % Rabatt), ist es sofort bezahlt. Nach der Zahlung wendet Pasport die
Lizenz an und erstellt die Rechnung.

**Die Rechnung versenden.** Ist die Praxis auf Peppol, geht die Rechnung über Peppol an ihre Buchhaltungssoftware (UBL,
Peppol BIS Billing 3.0), mit dem PDF auch per E-Mail. Sonst per E-Mail, mit dem PDF und der UBL-Datei.

**Mein Unternehmen (Verkäufer).** Ein Superadmin füllt unter **Abrechnung** › **Mein Unternehmen** die Daten seines
eigenen Unternehmens aus: Name, Unternehmensnummer oder USt-IdNr. (eines von beiden genügt, das andere ergibt sich
daraus; die USt-IdNr. wird bei VIES geprüft), Adresse, E-Mail und Kontonummer (IBAN). Ohne sie kann niemand kaufen.
Darunter stehen alle Rechnungen.

> **Noch nicht echt.** Die Zahlung ist simuliert: Die Zahlungsseite hat eine Schaltfläche **Bezahlen (Test)**, und es
> wird nichts berechnet. In Produktion können Sie so nur kaufen, was nichts kostet, bis ein Zahlungsanbieter (z. B.
> Mollie) verbunden ist. Auch das Versenden über Peppol ist simuliert, bis ein Peppol Access Point gewählt ist: Die
> Abfrage funktioniert wirklich, und die UBL wird wirklich erstellt. Seit dem 1. Januar 2026 sind E-Rechnungen über
> Peppol zwischen belgischen Unternehmen Pflicht.

## Eine Demo

Ein Superadmin legt unter **Apps** › **Preis** fest, wie viele Tage eine Demo dauert (standardmäßig 14, 0 = keine Demo,
höchstens 90).

- **Keine Lizenz bei der Anmeldung.** Meldet sich jemand bei einer App an, für die keiner seiner Tenants eine Lizenz
  hat, zeigt Pasport den Bildschirm **Keine Lizenz** (statt sofort `access_denied`). Pro Tenant steht dort, was möglich
  ist: **Demo anfordern (14 Tage)** für einen Administrator, der Lizenzen kaufen darf, oder der Hinweis, einen
  Administrator zu fragen. Es gibt auch eine Schaltfläche zu **Apps kaufen** und **Zurück zur App** (die App erhält dann
  `access_denied`). Mit `prompt=none` erhält die App sofort `access_denied`, ohne Bildschirm.
- **Die Demo.** Eine Demo ist eine befristete Lizenz für den ganzen Tenant, mit einer eigenen Datenbank. Nach der
  Anforderung geht es direkt weiter zur App. Ein Tenant erhält eine Demo pro App. **Apps kaufen** zeigt **Noch X Tage
  Demo**.
- **Nach der Demo.** Mitglieder können sich noch anmelden, aber nur zum Lesen: Im Token steht beim Tenant
  `"readOnly": true` (und während der Demo `"demoEndsAt"` mit dem Enddatum). Eine App aus ProjectX CLI zeigt dann einen
  Hinweis mit **Lizenz kaufen** und lehnt Änderungen ab (`403 demo-ended`).
- **Kaufen nach der Demo.** Kauft der Tenant Lizenzen, bleibt dieselbe Datenbank: Die Daten der Demo bleiben erhalten.

## Eine App über die Befehlszeile hinzufügen

Eine App kann sich nur anmelden, wenn Pasport sie kennt:

```bash
cd backend
npm run oidc:client -- add --id notizen --name "Notizen" \
    --redirect https://notizen.dafkedd.be/callback --logout https://notizen.dafkedd.be/
npm run oidc:client -- list
npm run oidc:client -- remove --id notizen
```

`add` zeigt das Geheimnis (`client_secret`) ein einziges Mal: Tragen Sie es in die `.env` der App ein. Pasport speichert
nur den Hash. Dasselbe `add` noch einmal ergibt ein neues Geheimnis. Eine App ohne Server (nur ein Browser oder ein
Handy) fügen Sie mit `--public` hinzu: Sie hat kein Geheimnis. `--redirect` und `--logout` dürfen mehrfach vorkommen;
nur https oder http auf localhost.

## Einstellungen für die App

| Einstellung         | Wert                                                                      |
| ------------------- | ------------------------------------------------------------------------- |
| Issuer              | die Adresse von Pasport, lokal `http://localhost:4000`                    |
| Discovery           | `<issuer>/.well-known/openid-configuration`                               |
| `client_id`         | die `--id` von oben                                                       |
| `client_secret`     | das Geheimnis von `add` (nicht bei einer öffentlichen App)                |
| `redirect_uri`      | genau eine der `--redirect`-Adressen                                      |
| Scope               | `openid profile email organizations`                                      |
| PKCE                | Pflicht, mit `S256`                                                       |
| Registrieren        | dieselbe Anfrage mit `prompt=create`                                      |
| Kürzlich angemeldet | `max_age=300`: vor mehr als 300 Sekunden angemeldet, dann erneut anmelden |

Jede OIDC-Bibliothek (z. B. `openid-client` oder Auth.js) liest den Rest aus der Discovery.

## Was die App über Sie weiß

| Scope           | Daten                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------ |
| `openid`        | `sub`: Ihre feste, eindeutige Nummer bei Pasport                                                       |
| `profile`       | `name`, `given_name`, `family_name`, `locale`, `eid_verified`                                          |
| `email`         | `email`, `email_verified`                                                                              |
| `organizations` | `organizations`: Ihre Praxen mit Ihrer Rolle, z. B. `[{ "name": "Praxis De Linde", "role": "admin" }]` |
| ohne Scope      | `superadmin`: nur bei einem Superadmin, immer `true`                                                   |

Sie stehen im ID-Token und in `/oidc/userinfo`. Ihre Nationalregisternummer gibt Pasport nie weiter.

## Tokens

- **Access-Token** und **ID-Token**: JWTs, signiert mit RS256, 10 Minuten gültig. Der öffentliche Schlüssel steht unter
  `/oidc/jwks`; Pasport erstellt seinen Schlüssel bei der ersten Anmeldung selbst (verschlüsselt in der Datenbank).
- **Refresh-Token**: für neue Tokens ohne erneute Anmeldung. Bei jeder Nutzung ein neues (das alte verfällt), und es
  lebt so lange wie Ihre Sitzung bei Pasport.
- Ein Code lebt 60 Sekunden und funktioniert nur einmal, und nur mit dem richtigen `code_verifier` (PKCE). Verwendet ihn
  jemand noch einmal, verfallen auch die Tokens vom ersten Mal.

## Abmelden

Abmelden in einer App schickt Sie zu `/oidc/end_session` mit `id_token_hint` und `post_logout_redirect_uri` (eine der
`--logout`-Adressen). Dann sind Sie auch bei Pasport abgemeldet, und die Refresh-Tokens dieser Sitzung funktionieren
nicht mehr. Ohne gültiges `id_token_hint` meldet Pasport Sie nicht ab: So kann eine andere Website Sie nicht einfach
abmelden.

## Die Demo-App

In `examples/demo-app` steht eine kleine App ohne ein einziges Paket, die über Pasport anmeldet: Dort sehen Sie, wie es
im Code funktioniert.

```bash
cd backend
npm run oidc:client -- add --id demo --name "Demo-app" \
    --redirect http://localhost:4300/callback --logout http://localhost:4300/
cd ..
DEMO_CLIENT_SECRET=<das Geheimnis> node examples/demo-app/server.mjs
```

Öffnen Sie [http://localhost:4300](http://localhost:4300) und klicken Sie auf **Aanmelden met Pasport**.

## Die Routen

| Route                               | Was                                                      |
| ----------------------------------- | -------------------------------------------------------- |
| `/.well-known/openid-configuration` | die Discovery: alle Adressen und was Pasport unterstützt |
| `/oidc/jwks`                        | der öffentliche Schlüssel                                |
| `/oidc/authorize`                   | die App schickt den Benutzer hierher                     |
| `/oidc/token`                       | die App tauscht den Code oder das Refresh-Token          |
| `/oidc/userinfo`                    | die Daten, mit dem Access-Token                          |
| `/oidc/tenants`                     | alle Mandanten mit einer Lizenz für die App              |
| `/oidc/guests`                      | einen Gast zulassen (PUT) oder entziehen (DELETE)        |
| `/oidc/end_session`                 | abmelden                                                 |
| `/oidc/register`                    | eine App verbindet sich mit einem Verknüpfungscode       |

Das Frontend leitet diese Routen an das Backend weiter, genau wie `/api`. Getestet in `backend/test/oidc.e2e-spec.ts`
und in Playwright (`frontend/e2e/oidc.spec.ts`, mit der Demo-App auf Port 4300).
