---
title: Het eID-programma
description: Het programma dafke-eid op de pc: installeren, de testpagina, het icoontje en toestellen testen.
---

## Wat doet het?

Een website kan niet zelf met een kaartlezer praten. Daarom draait op de pc een klein programma, **dafke-eid**. Het
leest de kaart en geeft ze alleen door aan websites die in zijn lijst staan. Je PIN en je kaartgegevens worden niet
bewaard en komen niet in het logboek.

## De testpagina

Open de snelkoppeling **DafkeDD eID testen** of ga naar `http://127.0.0.1:47820`. Je ziet er of het programma draait,
welke websites het mogen gebruiken, en of je kaart gelezen wordt.

![De testpagina met een gelezen virtuele kaart.](/screenshots/pasport/eid-testpagina.jpg 'De testpagina, met de virtuele kaart')

Bij **Platform** zie je welke versie draait: `Rust` (vanaf 0.2.1) of `Node` (ouder).

## Installeren of bijwerken

1. Download de setup op de [downloadpagina](https://prod.dafkedd.be/download) of bij de
   [laatste release](https://github.com/DafkeDD/ProjectX-eID/releases/latest).
2. Open ze. Je hebt geen beheerdersrechten nodig. Windows kan waarschuwen omdat de setup niet ondertekend is: kies
   **Meer informatie** en dan **Toch uitvoeren**.
3. Had je al een versie? Die wordt bijgewerkt en je instellingen blijven staan.

Sinds versie 0.1.4 van de setup is het programma herschreven in Rust. Het doet hetzelfde, maar de setup is 2 MB in
plaats van 23 MB en het gebruikt minder geheugen.

## Het icoontje naast de klok

Het programma toont op Windows een icoontje naast de klok. Zie je het niet, klik dan op het pijltje **^**. Klik op het
icoontje voor het menu:

- of het programma draait, welke kaartlezer er is en of er een kaart in zit
- per toestel of het verbonden is
- knoppen voor **eID testen**, **Toestellen testen** en **Logbestand openen**
- **Stoppen**: het programma start weer als je je de volgende keer aanmeldt in Windows

![Het icoontje met een groen en een oranje bolletje.](/screenshots/pasport/eid-icoontje.png 'Groen: het programma draait. Oranje: een toestel is niet verbonden')

Werkt het icoontje niet, dan blijft het programma gewoon draaien.

## Toestellen testen

Het programma heeft ook een testpagina voor medische toestellen, zoals een autorefractor: ga naar
`http://127.0.0.1:47820/toestellen`. Je hebt er geen andere software voor nodig.

1. Voeg een toestel toe. Kies **COM-poort** als het met een kabel aan de pc hangt, of **Map met bestanden** als het zijn
   metingen als bestand wegschrijft.
2. Kijk of er **verbonden** staat. Zo niet, dan staat eronder waarom.
3. Druk op het toestel op afdrukken of verzenden. De meting verschijnt onderaan.

![De testpagina voor toestellen.](/screenshots/pasport/toestellen-testpagina.jpg 'Een toestel op een COM-poort, een map met XML-bestanden en een nagebootste meting')

Geen toestel bij de hand? Met **Meting nabootsen** test je de pagina zonder. Metingen worden niet bewaard: sluit je de
pagina, dan zijn ze weg.

### Nidek Tonoref II of III

Kies bij **Soort toestel** de Tonoref en zet op het toestel I/F MODE op `NCP10`, met 9600 baud en 8 bits. Je ziet dan de
waarden per oog. Een afgebroken meting of een meting met een fout controlegetal wordt volledig geweigerd.

![Een gelezen meting van een Tonoref.](/screenshots/pasport/eid-toestellen-tonoref.png 'Een nagebootste meting: refractie, keratometrie en oogdruk per oog')

### Metingen in een website

Een website krijgt metingen van een COM-poort pas als je haar adres toevoegt bij **Websites die metingen krijgen**. Dat
staat los van de websites die je eID mogen lezen.

![Een website toelaten voor metingen.](/screenshots/pasport/eid-toestellen-websites.png 'Alleen de websites in deze lijst krijgen metingen')
