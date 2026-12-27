---
title: Das eID-Programm
description: Das Programm dafke-eid auf dem PC: Installation, Testseite, Symbol und Geräte testen.
---

## Was macht es?

Eine Website kann nicht selbst mit einem Kartenleser sprechen. Deshalb läuft auf dem PC ein kleines Programm,
**dafke-eid**. Es liest die Karte und gibt sie nur an Websites auf seiner Liste weiter. Deine PIN und deine Kartendaten
werden nicht gespeichert und stehen nicht im Protokoll.

## Die Testseite

Öffne die Verknüpfung **DafkeDD eID testen** oder gehe zu `http://127.0.0.1:47820`. Dort siehst du, ob das Programm
läuft, welche Websites es benutzen dürfen und ob deine Karte gelesen wird. Die Seite selbst ist auf Niederländisch.

![Die Testseite nach dem Lesen einer virtuellen Karte.](/screenshots/pasport/eid-testpagina.jpg 'Die Testseite, mit der virtuellen Karte')

Bei **Platform** siehst du, welche Version läuft: `Rust` (ab 0.2.1) oder `Node` (älter).

## Installieren oder aktualisieren

1. Lade das Setup von der [Downloadseite](https://prod.dafkedd.be/download) oder beim
   [neuesten Release](https://github.com/DafkeDD/ProjectX-eID/releases/latest) herunter.
2. Öffne es. Du brauchst keine Administratorrechte. Windows kann warnen, weil das Setup nicht signiert ist: Wähle
   **Weitere Informationen** und dann **Trotzdem ausführen**.
3. Hattest du schon eine Version? Sie wird aktualisiert und deine Einstellungen bleiben erhalten.

Seit Setup-Version 0.1.4 ist das Programm in Rust neu geschrieben. Es macht dasselbe, aber das Setup ist 2 MB statt 23
MB groß und es braucht weniger Speicher.

## Das Symbol neben der Uhr

Unter Windows zeigt das Programm ein Symbol neben der Uhr. Siehst du es nicht, klicke auf den Pfeil **^**. Klicke auf
das Symbol, um das Menü (auf Niederländisch) zu öffnen:

- ob das Programm läuft, welcher Kartenleser angeschlossen ist und ob eine Karte steckt
- ob jedes Gerät verbunden ist
- Schaltflächen für die eID-Testseite (**eID testen**), die Geräteseite (**Toestellen testen**) und die Logdatei
  (**Logbestand openen**)
- **Stoppen** (beenden): Das Programm startet bei der nächsten Windows-Anmeldung wieder

![Das Symbol mit einem grünen und einem orangen Punkt.](/screenshots/pasport/eid-icoontje.png 'Grün: Das Programm läuft. Orange: Ein Gerät ist nicht verbunden')

Kann das Symbol nicht angezeigt werden, läuft das Programm einfach weiter.

## Geräte testen

Das Programm hat auch eine Testseite für medizinische Geräte, zum Beispiel einen Autorefraktor: Gehe zu
`http://127.0.0.1:47820/toestellen`. Andere Software brauchst du dafür nicht. Die Seite selbst ist auf Niederländisch.

1. Füge ein Gerät hinzu. Wähle **COM-poort**, wenn es mit einem Kabel am PC hängt, oder **Map met bestanden**, wenn es
   seine Messungen als Dateien in einem Ordner speichert.
2. Prüfe, ob **verbonden** (verbunden) angezeigt wird. Wenn nicht, steht der Grund darunter.
3. Drücke am Gerät auf Drucken oder Senden. Die Messung erscheint unten.

![Die Testseite für Geräte.](/screenshots/pasport/toestellen-testpagina.jpg 'Ein Gerät am COM-Port, ein Ordner mit XML-Dateien und eine simulierte Messung')

Kein Gerät zur Hand? Mit **Meting nabootsen** simulierst du eine Messung. Messungen werden nicht gespeichert: Schließt
du die Seite, sind sie weg.

### Nidek Tonoref II oder III

Wähle unter **Soort toestel** (Gerätetyp) den Tonoref und stelle am Gerät I/F MODE auf `NCP10`, mit 9600 Baud und 8
Bits. Dann siehst du die Werte pro Auge. Eine unvollständige Messung oder eine mit falscher Prüfsumme wird ganz
abgelehnt.

![Eine gelesene Messung eines Tonoref.](/screenshots/pasport/eid-toestellen-tonoref.png 'Eine simulierte Messung: Refraktion, Keratometrie und Augendruck pro Auge')

### Messungen auf einer Website

Eine Website erhält Messungen von einem COM-Port erst, wenn du ihre Adresse unter **Websites die metingen krijgen**
hinzufügst. Das ist unabhängig von den Websites, die deine eID lesen dürfen.

![Eine Website für Messungen zulassen.](/screenshots/pasport/eid-toestellen-websites.png 'Nur die Websites in dieser Liste erhalten Messungen')
