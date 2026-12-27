---
title: Het eID-programma
description: Het programma dafke-eid op de pc: wat het doet, de testpagina, en de nieuwe versie in Rust testen.
---

## Wat doet het?

Een website kan niet zelf met een kaartlezer praten. Daarom draait op de pc een klein programma, **dafke-eid**. Het
leest de kaart en geeft ze alleen door aan websites die in zijn lijst staan. Je PIN en je kaartgegevens worden niet
bewaard en komen niet in het logboek.

## De testpagina

Open de snelkoppeling **DafkeDD eID testen** of ga naar `http://127.0.0.1:47820`. Je ziet er of het programma draait,
welke websites het mogen gebruiken, en of je kaart gelezen wordt.

![De testpagina met een gelezen virtuele kaart.](/screenshots/pasport/eid-testpagina.jpg 'De testpagina, met de virtuele kaart')

Bij **Platform** zie je welke versie draait: `Node` (de gewone) of `Rust` (de nieuwe testversie).

## De nieuwe versie in Rust

Het programma wordt herschreven in Rust. Het doet hetzelfde, maar is veel kleiner en gebruikt minder geheugen. De gewone
setup gebruikt nog de Node-versie, tot de nieuwe met een echte kaart getest is.

Zo test je de nieuwe versie:

1. Open op GitHub, in **ProjectX-eID**, het tabblad **Actions** en kies de laatste geslaagde run van **CI**.
2. Download onderaan **windows-setup-rust**, pak het uit en open `projectx-eid-setup-rust.exe`. Het komt over de gewone
   versie; je instellingen blijven staan.
3. Kijk op de testpagina of bij **Platform** `Rust` staat.
4. Klik op **Test lezen**, haal je kaart eruit en steek ze er weer in.
5. Meld je aan in Pasport met je eID en PIN.

Werkt er iets niet? Installeer gewoon de normale setup opnieuw: die zet de Node-versie terug.

## Het icoontje naast de klok

De Rust-versie toont op Windows een icoontje naast de klok. Zie je het niet, klik dan op het pijltje **^**. Klik op het
icoontje voor het menu:

- of het programma draait, welke kaartlezer er is en of er een kaart in zit
- per toestel of het verbonden is
- knoppen voor **eID testen**, **Toestellen testen** en **Logbestand openen**
- **Stoppen**: het programma start weer als je je de volgende keer aanmeldt in Windows

![Het icoontje met een groen en een oranje bolletje.](/screenshots/pasport/eid-icoontje.png 'Groen: het programma draait. Oranje: een toestel is niet verbonden')

Werkt het icoontje niet, dan blijft het programma gewoon draaien.

## Toestellen testen

De Rust-versie heeft ook een testpagina voor medische toestellen, zoals een autorefractor: ga naar
`http://127.0.0.1:47820/toestellen`. Je hebt er geen andere software voor nodig.

1. Voeg een toestel toe. Kies **COM-poort** als het met een kabel aan de pc hangt, of **Map met bestanden** als het zijn
   metingen als bestand wegschrijft.
2. Kijk of er **verbonden** staat. Zo niet, dan staat eronder waarom.
3. Druk op het toestel op afdrukken of verzenden. De meting verschijnt onderaan.

![De testpagina voor toestellen.](/screenshots/pasport/toestellen-testpagina.jpg 'Een toestel op een COM-poort, een map met XML-bestanden en een nagebootste meting')

Geen toestel bij de hand? Met **Meting nabootsen** test je de pagina zonder. Metingen worden niet bewaard: sluit je de
pagina, dan zijn ze weg.
