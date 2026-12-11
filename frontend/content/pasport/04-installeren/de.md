---
title: Installieren und starten
description:
    Pasport auf deinem eigenen PC laufen lassen. Datenbank, Geheimnisse, Backend, Frontend und eine virtuelle eID-Karte.
---

## Was du brauchst

- Node.js 24.7 oder neuer (für argon2 in `node:crypto`)
- Docker Desktop (für PostgreSQL)
- Für eine echte eID: einen Kartenleser und das Programm **dafke-eid** (siehe ProjectX-eID). Ohne Kartenleser kannst du
  eine virtuelle Karte verwenden.

## Beim ersten Mal

```bash
cd backend
npm install
npm run setup          # erstellt die Geheimnisse in backend/.env
npm run db:seed:test   # der Testbenutzer für Playwright
cd ../frontend
npm install
```

`npm run setup` ergänzt in `backend/.env`, was noch fehlt, und überschreibt nichts:

| Schlüssel                                                   | Was                                                   |
| ----------------------------------------------------------- | ----------------------------------------------------- |
| `TOTP_KEY`                                                  | verschlüsselt die 2FA-Schlüssel (32 Bytes)            |
| `EID_HMAC_KEY`                                              | für den HMAC der Nationalregisternummer (32 Bytes)    |
| `E2E_USER_EMAIL`, `E2E_USER_PASSWORD`, `E2E_TOTP_SECRET`    | der Testbenutzer (Passwort mit 32 Zeichen)            |
| `EID_TEST_ROOTS=true`                                       | vertraut der virtuellen Testkarte (nie in Produktion) |
| `PASPORT_SMTP_HOST`, `_PORT`, `_USER`, `_PASSWORD`, `_FROM` | leer: fülle sie selbst aus                            |

Geheimnisse stehen nie im Code, nur in `backend/.env` (und diese Datei steht in `.gitignore`).

## Starten

In drei Terminals:

```bash
cd backend && npm run dev        # Datenbank, Migrationen und das Backend auf 4001
cd backend && npm run eid:mock   # nur ohne Kartenleser: virtuelle Karte auf 47821
cd frontend && npm run dev       # das Frontend auf http://localhost:4000
```

Mit der virtuellen Karte startest du das Frontend mit `NEXT_PUBLIC_EID_BRIDGE_URL=http://127.0.0.1:47821`. Die virtuelle
Karte gehört Jan Pieter Specimen, mit PIN 1234.

## In Docker (Terraform)

Das lokale Starten bleibt wie oben. Möchten Sie Pasport vollständig in Containern betreiben, auf Ihrem PC oder auf
einem Server, dann liegt alles im Ordner `terraform/` bereit: PostgreSQL, das Backend und das Frontend in einem
Docker-Netzwerk.

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars   # tragen Sie Ihren Mailserver ein
terraform init
terraform apply
```

Pasport läuft dann auf [http://localhost:8090](http://localhost:8090), mit einer eigenen Datenbank (getrennt von der
von `npm run dev`). Nur das Frontend ist erreichbar: Es leitet `/api`, `/oidc` und `/.well-known` an das Backend weiter.

- Das Datenbankpasswort und die Schlüssel (`TOTP_KEY`, `EID_HMAC_KEY`) erstellt Terraform selbst. Sie stehen in
  `terraform.tfstate`, nicht in git.
- **Online auf einem Server** (z. B. einem Linux-VPS): Installieren Sie Docker auf dem Server
  (`curl -fsSL https://get.docker.com | sh`), richten Sie einen A-Record Ihrer Domain auf den Server und setzen Sie in
  `terraform.tfvars` `docker_host = "ssh://sie@server"` und `domain = "pasport.beispiel.de"`. `terraform apply` auf
  Ihrem PC baut alles auf dem Server, und Caddy richtet https mit einem kostenlosen Let's-Encrypt-Zertifikat ein. Auf
  dem Server müssen nur die Ports 80 und 443 offen sein.
- In Containern läuft Pasport im Produktionsmodus: Ohne Mailserver startet es nicht.
- Alles wieder entfernen: `terraform destroy` (auch die Datenbank).
- Nur die Images, ohne Terraform: `docker build -f backend/Dockerfile .` und `docker build -f frontend/Dockerfile .`
  aus dem Hauptordner.

## Anmelden ohne eID

Sie haben schon ein Konto, aber keinen Kartenleser zur Hand? Erstellen Sie ein Passwort im Ordner `backend`:

```bash
npm run user:password -- sie@beispiel.de
```

Sie erhalten ein neues, zufälliges Passwort mit 20 Zeichen. Sie sehen es nur jetzt: Bewahren Sie es in Ihrem
Passwortmanager auf. Pasport speichert nur den Hash. Danach melden Sie sich mit Ihrer E-Mail und diesem Passwort an.
Pasport fragt immer auch nach einem Code aus Ihrer Authenticator-App oder lässt Sie beim ersten Mal 2FA einrichten.

Noch kein Konto, und Sie können sich nicht mit einer eID registrieren (eine eID gehört nur zu einem Konto)? Erstellen
Sie ein Konto ohne eID:

```bash
npm run user:create -- sie@beispiel.de --first Jan --last Janssens --practice "Meine Praxis"
```

Die Adresse ist sofort bestätigt und Sie sind Administrator der Praxis (ohne `--practice` heißt sie wie die Domain Ihrer
Adresse). Auch hier sehen Sie das Passwort nur einmal, und beim ersten Mal richten Sie 2FA ein. Sie melden sich mit
E-Mail und Passwort an, denn am Konto hängt keine eID.

## Mail

Ohne `PASPORT_SMTP_HOST` verschickt Pasport (nur außerhalb der Produktion) keine E-Mails, sondern speichert sie in der
Datenbank. Du liest sie unter [http://localhost:4000/dev/mail](http://localhost:4000/dev/mail), mit klickbaren Links.

Für echte E-Mails: ein eigenes Postfach (z. B. `noreply@...`), immer TLS (Port 465, oder 587 mit STARTTLS), und SPF,
DKIM und DMARC für deine Domain eingerichtet. In Produktion startet Pasport nicht ohne `PASPORT_SMTP_HOST`. Der Name
beginnt mit `PASPORT_`, damit ein `SMTP_HOST` eines anderen Projekts auf deinem PC Pasport nie mailen lässt.

![Das Test-Postfach unter /dev/mail, mit klickbaren Links.](/screenshots/pasport/testmailbox-de.jpg 'Das Test-Postfach unter /dev/mail, mit klickbaren Links')

![Nach einem Klick auf den Link ist deine E-Mail-Adresse bestätigt.](/screenshots/pasport/bevestigd-de.jpg 'Nach einem Klick auf den Link ist deine E-Mail-Adresse bestätigt')

## Die Datenbank leeren

```bash
cd backend
npm run db:reset
```

Löscht alle Daten von Pasport: Benutzer, Praxen, Sitzungen, Mails, die Apps (OIDC) und den Schlüssel der Tokens. Danach
wird der Playwright-Testbenutzer wiederhergestellt, sodass die Tests sofort wieder funktionieren. Zuerst müssen Sie
`WISSEN` eintippen (oder `npm run db:reset -- --yes`), und in Produktion verweigert der Befehl. Die Tabellen bleiben,
die Migrationen müssen nicht erneut laufen. Registrierte Apps registrieren Sie danach erneut mit
`npm run oidc:client -- add ...`.
