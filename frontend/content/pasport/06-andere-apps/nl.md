---
title: Andere apps aanmelden (OIDC)
description:
    Pasport is een OpenID Connect-server. Andere apps melden aan via Pasport; registreren kan alleen bij Pasport.
---

## Hoe het werkt

Pasport is de enige plek waar je een account maakt en je identiteit bewijst (eID, e-mail, 2FA). Elke andere app meldt
aan via Pasport, met OpenID Connect (Authorization Code met PKCE):

1. In de app klik je op **Aanmelden**. De app stuurt je naar Pasport.
2. Ben je nog niet aangemeld, dan meld je je aan bij Pasport (eID + PIN, of e-mail + wachtwoord + 2FA). Pasport toont
   voor welke app: "Je meldt je aan voor Notities."
3. Pasport stuurt je terug naar de app, met een code. De server van de app ruilt die code voor tokens en weet wie je
   bent, met je praktijk en je rol.

Ben je al aangemeld bij Pasport (een sessie duurt 8 uur), dan kom je meteen terug in de app, zonder formulier. Zo is één
aanmelding genoeg voor alle apps.

Klik je in de app op **Registreren**, dan kom je op het registratiescherm van Pasport. Na het registreren (eID, e-mail
bevestigen, 2FA) ga je verder naar de app.

## Een app koppelen met een koppelcode

`davey@itworxs.be` is altijd superadmin (meer superadmins: `PASPORT_SUPERADMINS=a@b.be,c@d.be` in `backend/.env`). Een
Na het aanmelden komt iedereen op het dashboard (`/dashboard`), met links een zijbalk. **Overzicht** toont je gegevens;
een superadmin ziet daar ook de aantallen en de laatste codes, en heeft daarnaast **Apps**, **Koppelcodes**,
**Gebruikers** (alle accounts, met eID, 2FA en de laatste aanmelding) en **Tenants** (de organisaties met hun beheerders
en leden; klik op een tenant voor zijn leden). Op de pagina van een tenant kan een superadmin hem **blokkeren** (na
bevestigen) en weer **vrijgeven**. Wie alleen in geblokkeerde tenants zit, kan niet meer aanmelden (met wachtwoord of
eID) en wordt meteen overal afgemeld; apps krijgen een geblokkeerde tenant niet meer door in de scope `organizations`.
Superadmins worden nooit buitengesloten. Op de gsm zit de zijbalk achter het menu linksboven. Het **zoekveld** bovenaan
(of Ctrl K, ⌘K op een Mac) vindt elke pagina, en voor een superadmin ook gebruikers, tenants en apps. Rechtsboven staat
een **belletje** met je meldingen (het rinkelt bij een nieuwe melding) (het getal is wat je nog niet las): een welkom,
aanmelden met een herstelcode, en voor een superadmin elke app die zich koppelt. Een melding aanklikken opent de pagina
die erbij hoort; **Alles gelezen** zet het getal op nul. Daarnaast staat je naam: dat menu opent **Instellingen** (één
venster met Weergave, licht, donker of zoals je systeem, en Taal) en meldt je af. Met de hamburgerknop links bovenaan
hou je alleen de iconen over; je browser onthoudt dat. Zo koppel je een app:

1. Klik op **Nieuwe koppelcode** (bij Koppelcodes of Apps). Vul in de popup eventueel de naam van de app in en klik op
   **Koppelcode maken**. Je ziet de code (bv. `PSP-ABCD-EFGH-JKMN-PQRS`) maar één keer, met het adres van de inlogserver
   erbij; met het kopieericoon zet je hem op het klembord. Hij is 24 uur geldig. **Nieuwe code maken** maakt er meteen
   nog een, **Klaar** sluit de popup.
2. Geef de code aan de app. De ProjectX CLI vraagt hem bij **Aansluiten op een OIDC-server**; een andere app stuurt hem
   zelf naar `POST /oidc/register`:

```json
{
    "code": "PSP-ABCD-EFGH-JKMN-PQRS",
    "client_name": "Notities",
    "redirect_uris": ["https://notities.dafkedd.be/callback"],
    "post_logout_redirect_uris": ["https://notities.dafkedd.be/"]
}
```

3. Pasport antwoordt met de `client_id` en het `client_secret` (met `"token_endpoint_auth_method": "none"` een publieke
   app, zonder geheim). Vanaf dan is de code **Gebruikt** en onbruikbaar, en staat de app bij **Gekoppelde apps**.

Bij **Koppelcodes** kan je elke code **verwijderen**, ook een gebruikte of verlopen. Een open code werkt dan meteen niet
meer; de app van een gebruikte code blijft gewoon gekoppeld. Bestaat die app niet meer, dan staat dat bij de code.

![Elke koppelcode kan je verwijderen.](/screenshots/pasport/koppelcodes-verwijderen.jpg 'Koppelcodes verwijderen')

![Koppelcodes verwijderen op een gsm.](/screenshots/pasport/koppelcodes-verwijderen-gsm.jpg 'Koppelcodes verwijderen op een gsm')

Bij **Apps** verwijder je een app: niemand kan er nog in aanmelden via Pasport en zijn tokens vervallen. Hebben tenants
een licentie of demo voor de app, dan zegt het venster hoeveel, en typ je eerst de naam van de app. De licenties,
betalingen en kortingscodes van de app gaan mee weg; facturen blijven bestaan. De databases bij de app zelf wist Pasport
niet. Via de API moet er dan `?licenses=delete` bij, anders krijg je `409 app-has-licenses`.

![Een app met een licentie verwijderen: eerst de naam typen.](/screenshots/pasport/app-verwijderen.jpg 'Een app verwijderen')

![Een app verwijderen op een gsm.](/screenshots/pasport/app-verwijderen-gsm.jpg 'Een app verwijderen op een gsm')

Een foute code geeft `401 invalid_link_code`; na 10 foute codes in 15 minuten weigert Pasport even (`429`).

## Tenants aanmaken en mensen uitnodigen

Een superadmin maakt een tenant met **Nieuwe tenant** bij Tenants: een popup met de naam en daaronder wie je meteen
uitnodigt. Zoek een bestaand account op naam of e-mailadres, of typ een nieuw adres, en kies per persoon **Gebruiker**
of **Beheerder**; minstens één beheerder is nodig. Op de pagina van een tenant opent **Iemand uitnodigen** (naast
Blokkeren) dezelfde lijst, zodat je meerdere mensen tegelijk uitnodigt. Pasport stuurt elk een mail met een link (7
dagen geldig, één keer). Wie al een account heeft, meldt aan en klikt **Uitnodiging aanvaarden**. Wie nog geen heeft,
maakt er een, met zijn eID of eerst zonder (dan leest hij ze binnen 30 dagen in, zie Registreren), zonder eigen
praktijk, en is meteen lid (de mail bevestigde het adres al). De open uitnodigingen staan onder de leden; **Intrekken**
maakt de link ongeldig. **Opnieuw versturen** stuurt een nieuwe mail met een nieuwe link (dezelfde rol, weer 7 dagen
geldig); de oude link werkt dan niet meer.

![Opnieuw versturen of intrekken.](/screenshots/pasport/uitnodiging-opnieuw.jpg 'Opnieuw versturen of intrekken')

![Hetzelfde op een gsm.](/screenshots/pasport/uitnodiging-opnieuw-gsm.jpg 'Hetzelfde op een gsm')

Een beheerder van een tenant (geen superadmin) ziet ook **Tenants**, met alleen zijn eigen tenants, en nodigt daar zijn
collega's uit; hij typt hun e-mailadres, want de lijst met accounts ziet alleen een superadmin.

Uitnodigen en een tenant aanmaken kan alleen wie zijn eID al ingelezen heeft. Eén e-mailadres kan in meerdere tenants
uitgenodigd worden; een nieuwe uitnodiging vervangt alleen een oudere voor dezelfde tenant.

## Leden, rollen en wie licenties mag kopen

Op de pagina van een tenant beheert een beheerder zijn leden. Bij elk lid kiest hij de rol, **Beheerder** of
**Gebruiker**, en met de schakelaar **Mag kopen** of een beheerder licenties mag kopen. Alleen een beheerder die het
mag, ziet **Apps kopen** en de knoppen om licenties te kopen; de backend weigert het voor iedereen anders
(`403 not-buyer`). De eerste beheerder van een tenant mag het meteen; wie later beheerder wordt, mag het pas als een
beheerder het aanzet. Wie gebruiker wordt, mag niet meer kopen. Een tenant houdt altijd minstens één beheerder
(`409 last-admin`) en minstens één beheerder die mag kopen (`409 last-buyer`). Een superadmin mag altijd kopen. Onder de
naam rechtsboven staat **Superadmin**, **Beheerder** of **Gebruiker**.

## Gebruikers beheren (superadmin)

Bij **Gebruikers** klikt een superadmin op een naam. De pagina van die gebruiker toont of de eID ingelezen is (en
wanneer), of 2FA aan staat, of het e-mailadres bevestigd is, wanneer hij laatst aanmeldde, hoeveel sessies open staan,
en in welke tenants hij zit met welke rol. Elke actie vraagt eerst een bevestiging:

- **Wachtwoord resetten:** een mail met een link om een nieuw wachtwoord te kiezen (1 uur geldig), zoals bij Wachtwoord
  vergeten.
- **2FA resetten:** voor wie zijn authenticator-app kwijt is. De 2FA vervalt, hij wordt overal afgemeld en stelt 2FA
  opnieuw in bij het volgende aanmelden.
- **Blokkeren:** hij kan niet meer aanmelden in Pasport en de apps (met wachtwoord of eID: `403 account-blocked`) en
  wordt meteen overal afgemeld. In de lijst staat **Geblokkeerd** bij zijn naam. **Vrijgeven** zet het terug. Een
  superadmin kan je niet blokkeren.

## Licenties en kortingscodes

Elke app is multitenant: per tenant een eigen database, per app. Pasport houdt bij welke tenant welke app heeft, hoeveel
licenties en hoe de database heet.

- **Een prijs geven.** Bij **Apps** klikt een superadmin op **Prijs**: een prijs per licentie per maand, excl. btw (bv.
  `12,50`) en een korte beschrijving. Zonder prijs is de app gratis en mag iedereen erin, zonder licentie.
- **Publiceren.** Een app met een prijs staat pas in **Apps kopen** als een superadmin hem publiceert: bij **Apps** de
  schakelaar in de kolom **In de winkel**. Pas dan kan een tenant hem kopen of een demo aanvragen. Een gratis app kan je
  niet publiceren (de schakelaar staat uit, met de uitleg). Haal je een app uit de winkel, dan kan niemand nieuw hem nog
  kopen; een tenant die al een licentie heeft, houdt ze en kan verlengen of het aantal wijzigen. Apps die al een prijs
  hadden vóór deze schakelaar er was, staan gepubliceerd.
- **Testers.** Wil je een app laten testen voor hij gepubliceerd is, klik dan bij **Apps** op **Testers** en voeg iemand
  toe met het e-mailadres van zijn account (een onbekend adres geeft een fout). Voor een tester is de app alsof hij
  gepubliceerd is: hij staat in **Apps kopen**, en de tester kan een demo aanvragen of licenties kopen voor een tenant
  waar hij mag kopen. Opent hij de app zonder licentie, dan kan hij op het scherm **Geen licentie** een demo aanvragen.
  **Weghalen** haalt hem van de lijst; een licentie of demo die zijn tenant al heeft, blijft.
- **Apps kopen.** Een beheerder die licenties mag kopen, ziet in het menu **Apps kopen**: elke gepubliceerde app, als
  kaart met de beschrijving en de prijs per stuk (met meer dan één tenant: een tabblad per tenant). **Licenties kopen**
  (of **Aantal wijzigen**) opent een venster: het aantal en eventueel een kortingscode; per maand of per jaar, en
  Pasport toont meteen wat het kost: het bedrag excl. btw, de btw (21%), het totaal, en tot wanneer de licentie dan
  loopt. Op de pagina van de tenant staat **Licenties**, met alleen de apps waarvoor de tenant licenties heeft (nog
  geen: een knop naar Apps kopen): hoeveel er zijn, hoeveel in gebruik, de korting en (achter het oogje) de naam van de
  database (`<app>_<tenant>`, bv. `notities_praktijk_de_linde`). Kopen kan alleen wie zijn eID al ingelezen heeft.
  Betalen gaat via de betaalpagina (zie [Facturatie](#facturatie)).
- **Wie mag erin.** Elk lid van de tenant krijgt de app vanzelf, met zijn rol in de tenant als app-rol (`admin` of
  `user`), zolang er licenties zijn: de eerste leden eerst. Wie geen licentie heeft (en geen superadmin is), krijgt bij
  het aanmelden `access_denied`.
- **Blokkeren.** Een superadmin klikt bij een licentie op **Blokkeren** (na bevestigen). Dan kan niemand van die tenant
  nog aanmelden in die app, en een refresh token geeft `invalid_grant`. **Vrijgeven** zet het terug.
- **Kortingscodes.** Bij **Kortingscodes** maakt een superadmin een code. Pasport kiest de code altijd zelf (bv.
  `K7QM-2XPA`), zodat dezelfde code nooit twee keer bestaat. Je kiest een percentage (**Gratis** zet het op 100%), één
  app of alle apps (ook een app die nog gratis is), en eventueel een maximum en een einddatum. Daarna toont het venster
  de nieuwe code, met een knop om ze te kopiëren; ze staat ook in de lijst. Een tenant gebruikt een code één keer. Met
  de schakelaar zet je een code uit of weer aan.

![Een kortingscode maken: het percentage, de app, een maximum en een einddatum.](/screenshots/pasport/kortingscode-maken.jpg 'Een kortingscode maken: het percentage, de app, een maximum en een einddatum')

![De nieuwe kortingscode die Pasport maakte, met een knop om ze te kopiëren.](/screenshots/pasport/kortingscode-klaar.jpg 'De nieuwe kortingscode die Pasport maakte, met een knop om ze te kopiëren')

De app krijgt de tenants van de gebruiker mee in de claim `tenants`, in het ID-token en in het access token:

```json
"tenants": [
    { "id": "…", "name": "Praktijk De Linde", "role": "admin", "database": "notities_praktijk_de_linde" }
]
```

De app opent dan de database van de tenant (en maakt hem aan als hij nog niet bestaat).

## Een superadmin in elke app

Een superadmin kan in elke app die via Pasport aanmeldt, ook zonder licentie, en kiest daar zelf bij welke tenant hij
werkt. Zo kan hij support geven. In het ID-token staat dan `"superadmin": true`; de app hoeft zelf geen lijst van
superadmins bij te houden. De tenants waar hij geen lid van is, staan niet in `tenants`. De server van de app vraagt ze
op bij Pasport, met zijn `client_id` en geheim:

```bash
curl -u "<client_id>:<client_secret>" https://pasport.dafkedd.be/oidc/tenants
```

```json
{
    "tenants": [{ "id": "…", "name": "Praktijk De Linde", "database": "notities_praktijk_de_linde", "blocked": false }]
}
```

Je krijgt elke tenant met een licentie (of demo) voor die app, nooit die van een andere app. Met `"blocked": true` is de
tenant of zijn licentie geblokkeerd: de leden kunnen niet meer binnen, een superadmin wel. Een fout geheim, of een
publieke app (zonder geheim), geeft `401`.

In **KidiCare** ziet een superadmin na het aanmelden **Kies een opvang**: alle opvangen met een licentie, ook waar nog
niemand aangemeld is. Een klik en je werkt er als beheerder; via je naam rechtsboven brengt **Alle opvangen** je terug
naar de lijst. Je komt niet in het team van de opvang te staan. Zit je zelf ook in een opvang, dan start je daar.

![De lijst van opvangen voor een superadmin in KidiCare](/screenshots/pasport/superadmin-kiezer.jpg)

![Dezelfde lijst op een gsm](/screenshots/pasport/superadmin-kiezer-gsm.jpg)

## Iemand toelaten zonder lidmaatschap (gasten)

Een ouder in KidiCare is geen lid van de tenant, maar moet wel kunnen aanmelden. De server van de app laat hem toe met
zijn `client_id` en geheim:

```bash
curl -X PUT -u "<client_id>:<client_secret>" https://pasport.dafkedd.be/oidc/guests \
    -H "content-type: application/json" \
    -d '{ "database": "kidicare_het_speelnest", "email": "ouder@example.be", "name": "Eva Maes", "locale": "nl", "start_url": "https://kidicare-api.dafkedd.be/api/auth/login" }'
```

`database` is die van een tenant met een geldige licentie voor de app, `start_url` het adres waar de gast nadien
aanmeldt (zelfde herkomst als een `redirect_uri`). Het antwoord: `"status": "invited"` als Pasport een mail met een
persoonlijke link stuurde (met `expires_at`), of `"active"` als dit adres al een account heeft: dan stuurt Pasport
niets. De link staat nooit in het antwoord.

Dezelfde aanvraag met `DELETE` en `database` en `email` trekt de toegang in. In het token van een gast is `tenants`
leeg: de app weet zelf wat hij mag zien. Een geblokkeerde tenant of licentie laat ook zijn gasten niet door. Fouten:
`401` (geheim), `404 unknown_tenant`, `400` (adres of `start_url`), `429` na 10 uitnodigingen per uur naar hetzelfde
adres.

## Facturatie

In het menu staat **Facturatie**, voor een beheerder van een tenant (en een superadmin). Per tenant:

- **Gegevens voor de factuur.** De naam, het ondernemingsnummer of het btw-nummer (één van beide volstaat; het
  btw-nummer is optioneel: een praktijk met alleen vrijgestelde zorg is niet btw-plichtig), het adres en het e-mailadres
  voor facturen. Een btw-nummer wordt nagekeken bij VIES (de Europese lijst van btw-nummers). Pasport kijkt ook of de
  praktijk op Peppol staat. Kopen kan pas als deze gegevens er zijn; alleen een beheerder die licenties mag kopen, kan
  ze wijzigen.

    Is VIES even niet bereikbaar, dan worden de gegevens toch bewaard. Bij het btw-nummer staat dan **nog niet
    nagekeken**; sla later opnieuw op om het na te kijken. Een btw-nummer dat VIES niet kent, wordt geweigerd.

    ![VIES is niet bereikbaar: opgeslagen, maar het btw-nummer is nog niet nagekeken.](/screenshots/pasport/btw-niet-nagekeken.jpg 'Btw-nummer nog niet nagekeken')

    ![Hetzelfde op een gsm.](/screenshots/pasport/btw-niet-nagekeken-gsm.jpg 'Hetzelfde op een gsm')

- **Mijn licenties.** Elke app met het aantal, per maand of per jaar, en de einddatum (of de demo). **Verlengen of
  wijzigen** opent het koopvenster.
- **Facturen.** Elke factuur met haar nummer (`2026-0001`, per jaar zonder gaten), het bedrag (en excl. btw), hoe ze
  verstuurd is, en de factuur als **pdf** en als **UBL** (voor een boekhoudprogramma).

**Kopen.** Alle prijzen zijn excl. btw. Kopen kan voor een maand of een jaar: een nieuwe licentie loopt vanaf nu,
verlengen telt een periode bij de einddatum, extra licenties kosten de prijs per dag tot de einddatum, en minder
licenties gaat meteen en gratis (zonder terugbetaling). **Betalen** opent de betaalpagina (Bancontact, met een QR-code).
Kost het niets (prijs 0 of 100% korting), dan is het meteen betaald. Na de betaling past Pasport de licentie toe en
maakt de factuur.

**De factuur versturen.** Staat de praktijk op Peppol, dan gaat de factuur via Peppol naar haar boekhoudprogramma (UBL,
Peppol BIS Billing 3.0), met de pdf ook per mail. Anders per mail, met de pdf en het UBL-bestand.

**Mijn bedrijf (verkoper).** Een superadmin vult bij **Facturatie** › **Mijn bedrijf** zijn eigen bedrijfsgegevens in:
naam, ondernemingsnummer of btw-nummer (één van beide volstaat, het andere volgt eruit; het btw-nummer wordt nagekeken
bij VIES), adres, e-mail en rekeningnummer (IBAN). Zonder kan niemand kopen. Daaronder staan alle facturen.

> **Nog niet echt.** De betaling is nagebootst: de betaalpagina heeft een knop **Betalen (test)** en er wordt niets
> aangerekend. In productie kan je zo alleen kopen wat niets kost, tot er een betaalprovider (bv. Mollie) gekoppeld is.
> Ook het versturen via Peppol is nagebootst tot er een Peppol Access Point gekozen is: het opzoeken werkt wel echt, en
> de UBL wordt echt gemaakt. Sinds 1 januari 2026 zijn e-facturen via Peppol verplicht tussen Belgische bedrijven.

## Een demo

Een superadmin zet bij **Apps** › **Prijs** hoeveel dagen een demo duurt (standaard 14, 0 = geen demo, hoogstens 90).

- **Geen licentie bij het aanmelden.** Meldt iemand zich aan in een app waarvoor geen van zijn tenants een licentie
  heeft, dan toont Pasport het scherm **Geen licentie** (in plaats van meteen `access_denied`). Per tenant staat er wat
  kan: **Demo aanvragen (14 dagen)** voor een beheerder die licenties mag kopen, of de vraag aan een beheerder. Er is
  ook een knop naar **Apps kopen**, en **Terug naar de app** (dan krijgt de app `access_denied`). Met `prompt=none`
  krijgt de app meteen `access_denied`, zonder scherm.
- **De demo.** Een demo is een tijdelijke licentie voor de hele tenant, met haar eigen database. Na het aanvragen gaat
  het meteen verder naar de app. Een tenant krijgt één demo per app. In **Apps kopen** staat **Nog X dagen demo**.
- **Na de demo.** Wie lid is, kan nog aanmelden, maar alleen om te lezen: in het token staat bij de tenant
  `"readOnly": true` (en tijdens de demo `"demoEndsAt"` met de einddatum). Een app van ProjectX CLI toont dan een
  melding met **Licentie kopen** en weigert wijzigingen (`403 demo-ended`).
- **Kopen na de demo.** Koopt de tenant licenties, dan blijft dezelfde database: de gegevens van de demo blijven.

## Een app toevoegen met de opdrachtregel

Een app mag alleen aanmelden als Pasport hem kent:

```bash
cd backend
npm run oidc:client -- add --id notities --name "Notities" \
    --redirect https://notities.dafkedd.be/callback --logout https://notities.dafkedd.be/
npm run oidc:client -- list
npm run oidc:client -- remove --id notities
```

`add` toont het geheim (`client_secret`) één keer: zet het in de `.env` van de app. Pasport bewaart alleen de hash.
Dezelfde `add` nog eens geeft een nieuw geheim. Een app zonder server (alleen een browser of gsm) voeg je toe met
`--public`: die heeft geen geheim. `--redirect` en `--logout` mogen meer dan eens; alleen https, of http op localhost.

## Instellingen voor de app

| Instelling       | Waarde                                                                          |
| ---------------- | ------------------------------------------------------------------------------- |
| Issuer           | het adres van Pasport, lokaal `http://localhost:4000`                           |
| Discovery        | `<issuer>/.well-known/openid-configuration`                                     |
| `client_id`      | de `--id` van hierboven                                                         |
| `client_secret`  | het geheim van `add` (niet bij een publieke app)                                |
| `redirect_uri`   | precies een van de `--redirect`-adressen                                        |
| Scope            | `openid profile email organizations`                                            |
| PKCE             | verplicht, met `S256`                                                           |
| Registreren      | dezelfde aanvraag met `prompt=create`                                           |
| Recent aangemeld | `max_age=300`: langer dan 300 seconden geleden aangemeld, dan opnieuw aanmelden |

Elke OIDC-bibliotheek (bv. `openid-client` of Auth.js) leest de rest uit de discovery.

## Wat de app over je weet

| Scope           | Gegevens                                                                                            |
| --------------- | --------------------------------------------------------------------------------------------------- |
| `openid`        | `sub`: je vaste, unieke nummer bij Pasport                                                          |
| `profile`       | `name`, `given_name`, `family_name`, `locale`, `eid_verified`                                       |
| `email`         | `email`, `email_verified`                                                                           |
| `organizations` | `organizations`: je praktijken met je rol, bv. `[{ "name": "Praktijk De Linde", "role": "admin" }]` |
| zonder scope    | `superadmin`: alleen bij een superadmin, altijd `true`                                              |

Ze staan in het ID-token en in `/oidc/userinfo`. Je rijksregisternummer geeft Pasport nooit door.

## Tokens

- **Access token** en **ID-token**: JWT's getekend met RS256, 10 minuten geldig. De publieke sleutel staat op
  `/oidc/jwks`; Pasport maakt zijn sleutel zelf bij de eerste aanmelding (versleuteld in de database).
- **Refresh token**: voor nieuwe tokens zonder opnieuw aan te melden. Bij elk gebruik een nieuw (het oude vervalt), en
  het leeft zo lang als je sessie bij Pasport.
- Een code leeft 60 seconden en werkt maar één keer, alleen met de juiste `code_verifier` (PKCE). Gebruikt iemand hem
  nog eens, dan vervallen ook de tokens van de eerste keer.

## Afmelden

Afmelden in een app stuurt je naar `/oidc/end_session` met `id_token_hint` en `post_logout_redirect_uri` (een van de
`--logout`-adressen). Dan ben je ook bij Pasport afgemeld, en werken de refresh tokens van die sessie niet meer. Zonder
geldig `id_token_hint` meldt Pasport je niet af: zo kan een andere website je niet zomaar afmelden.

## De demo-app

In `examples/demo-app` staat een kleine app zonder één pakket die via Pasport aanmeldt: kijk daar hoe het in code gaat.

```bash
cd backend
npm run oidc:client -- add --id demo --name "Demo-app" \
    --redirect http://localhost:4300/callback --logout http://localhost:4300/
cd ..
DEMO_CLIENT_SECRET=<het geheim> node examples/demo-app/server.mjs
```

Open [http://localhost:4300](http://localhost:4300) en klik op **Aanmelden met Pasport**.

## De routes

| Route                               | Wat                                                    |
| ----------------------------------- | ------------------------------------------------------ |
| `/.well-known/openid-configuration` | de discovery: alle adressen en wat Pasport ondersteunt |
| `/oidc/jwks`                        | de publieke sleutel                                    |
| `/oidc/authorize`                   | de app stuurt de gebruiker hierheen                    |
| `/oidc/token`                       | de app ruilt de code of het refresh token              |
| `/oidc/userinfo`                    | de gegevens, met het access token                      |
| `/oidc/tenants`                     | alle tenants met een licentie voor de app              |
| `/oidc/guests`                      | een gast toelaten (PUT) of intrekken (DELETE)          |
| `/oidc/end_session`                 | afmelden                                               |
| `/oidc/register`                    | een app koppelt zich met een koppelcode                |

De frontend stuurt deze routes door naar de backend, net zoals `/api`. Getest in `backend/test/oidc.e2e-spec.ts` en in
Playwright (`frontend/e2e/oidc.spec.ts`, met de demo-app op poort 4300).
