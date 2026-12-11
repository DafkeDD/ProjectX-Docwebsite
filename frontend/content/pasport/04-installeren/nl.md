---
title: Installeren en starten
description: Pasport op je eigen pc laten draaien. Database, geheimen, backend, frontend en een virtuele eID-kaart.
---

## Wat je nodig hebt

- Node.js 24.7 of later (voor argon2 in `node:crypto`)
- Docker Desktop (voor PostgreSQL)
- Voor een echte eID: een kaartlezer en het programma **dafke-eid** (zie ProjectX-eID). Zonder kaartlezer kan je een
  virtuele kaart gebruiken.

## De eerste keer

```bash
cd backend
npm install
npm run setup          # maakt de geheimen in backend/.env
npm run db:seed:test   # de testgebruiker voor Playwright
cd ../frontend
npm install
```

`npm run setup` vult `backend/.env` aan met wat er nog ontbreekt en overschrijft niets:

| Sleutel                                                     | Wat                                                  |
| ----------------------------------------------------------- | ---------------------------------------------------- |
| `TOTP_KEY`                                                  | versleutelt de 2FA-sleutels (32 bytes)               |
| `EID_HMAC_KEY`                                              | voor de HMAC van het rijksregisternummer (32 bytes)  |
| `E2E_USER_EMAIL`, `E2E_USER_PASSWORD`, `E2E_TOTP_SECRET`    | de testgebruiker (wachtwoord van 32 tekens)          |
| `EID_TEST_ROOTS=true`                                       | vertrouwt de virtuele testkaart (nooit in productie) |
| `PASPORT_SMTP_HOST`, `_PORT`, `_USER`, `_PASSWORD`, `_FROM` | leeg: vul ze zelf in                                 |

Geheimen staan nooit in de code, alleen in `backend/.env` (en dat bestand staat in `.gitignore`).

## Starten

In drie terminals:

```bash
cd backend && npm run dev        # database, migraties en de backend op 4001
cd backend && npm run eid:mock   # alleen zonder kaartlezer: virtuele kaart op 47821
cd frontend && npm run dev       # de frontend op http://localhost:4000
```

Met de virtuele kaart start je de frontend met `NEXT_PUBLIC_EID_BRIDGE_URL=http://127.0.0.1:47821`. De virtuele kaart is
van Jan Pieter Specimen, met PIN 1234.

## In Docker (Terraform)

Lokaal starten blijft zoals hierboven. Wil je Pasport helemaal in containers draaien, op je pc of op een server, dan
staat dat klaar in de map `terraform/`: PostgreSQL, de backend en de frontend in één Docker-netwerk.

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars   # vul je mailserver in
terraform init
terraform apply
```

Pasport staat dan op [http://localhost:8090](http://localhost:8090), met een eigen database (los van die van
`npm run dev`). Alleen de frontend is bereikbaar: hij stuurt `/api`, `/oidc` en `/.well-known` door naar de backend.

- Het wachtwoord van de database en de sleutels (`TOTP_KEY`, `EID_HMAC_KEY`) maakt Terraform zelf aan. Ze staan in
  `terraform.tfstate`, niet in git.
- **Online op een server** (bv. een Linux-VPS): installeer Docker op de server
  (`curl -fsSL https://get.docker.com | sh`), zet een A-record van je domein naar de server, en zet in
  `terraform.tfvars` `docker_host = "ssh://jij@server"` en `domain = "pasport.voorbeeld.be"`. `terraform apply` op je pc
  bouwt alles op de server, en Caddy zet er https op met een gratis certificaat van Let's Encrypt. Op de server hoeven
  alleen poort 80 en 443 open.
- In containers draait Pasport in productie: zonder mailserver start hij niet.
- Alles weer weg: `terraform destroy` (ook de database).
- Alleen de images, zonder Terraform: `docker build -f backend/Dockerfile .` en `docker build -f frontend/Dockerfile .`
  vanuit de hoofdmap.

## Aanmelden zonder eID

Heb je al een account, maar geen kaartlezer bij de hand? Maak dan een wachtwoord in de map `backend`:

```bash
npm run user:password -- jij@voorbeeld.be
```

Je krijgt een nieuw, willekeurig wachtwoord van 20 tekens. Je ziet het alleen nu: bewaar het in je wachtwoordbeheerder.
Pasport bewaart alleen de hash. Daarna meld je je aan met je e-mail en dat wachtwoord. Pasport vraagt altijd ook een
code uit je authenticator-app, of laat je 2FA de eerste keer instellen.

Nog geen account, en kan je niet registreren met een eID (een eID hoort maar bij één account)? Maak dan een account
zonder eID:

```bash
npm run user:create -- jij@voorbeeld.be --first Jan --last Janssens --practice "Mijn praktijk"
```

Het adres is meteen bevestigd en je bent beheerder van de praktijk (zonder `--practice` heet ze zoals het domein van je
adres). Ook hier zie je het wachtwoord maar één keer, en de eerste keer stel je 2FA in. Aanmelden gaat met e-mail en
wachtwoord, want er hangt geen eID aan het account.

## Mail

Zonder `PASPORT_SMTP_HOST` verstuurt Pasport (alleen buiten productie) geen mails maar bewaart ze in de database. Je
leest ze op [http://localhost:4000/dev/mail](http://localhost:4000/dev/mail), met klikbare links.

Voor echte mails: een eigen mailbox (bv. `noreply@...`), altijd TLS (poort 465, of 587 met STARTTLS), en SPF, DKIM en
DMARC ingesteld bij je domein. In productie weigert Pasport te starten zonder `PASPORT_SMTP_HOST`. De naam begint met
`PASPORT_`, zodat een `SMTP_HOST` van een ander project op je pc Pasport nooit laat mailen.

![De testmailbox op /dev/mail, met klikbare links.](/screenshots/pasport/testmailbox.jpg 'De testmailbox op /dev/mail, met klikbare links')

![Na een klik op de link is je e-mailadres bevestigd.](/screenshots/pasport/bevestigd.jpg 'Na een klik op de link is je e-mailadres bevestigd')

## De database wissen

```bash
cd backend
npm run db:reset
```

Wist alle gegevens van Pasport: gebruikers, praktijken, sessies, mails, de apps (OIDC) en de sleutel van de tokens.
Daarna zet hij de testgebruiker van Playwright terug, zodat de tests meteen weer werken. Hij vraagt eerst om `WISSEN` te
typen (of `npm run db:reset -- --yes`) en weigert in productie. De tabellen blijven, de migraties hoeven niet opnieuw.
Apps die je registreerde, registreer je daarna opnieuw met `npm run oidc:client -- add ...`.
