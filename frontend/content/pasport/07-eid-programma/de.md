---
title: Das eID-Programm
description: Das Programm dafke-eid auf dem PC: was es macht, die Testseite und wie man die neue Rust-Version testet.
---

## Was macht es?

Eine Website kann nicht selbst mit einem Kartenleser sprechen. Deshalb läuft auf dem PC ein kleines Programm,
**dafke-eid**. Es liest die Karte und gibt sie nur an Websites auf seiner Liste weiter. Deine PIN und deine Kartendaten
werden nicht gespeichert und stehen nicht im Protokoll.

## Die Testseite

Öffne die Verknüpfung **DafkeDD eID testen** oder gehe zu `http://127.0.0.1:47820`. Dort siehst du, ob das Programm
läuft, welche Websites es benutzen dürfen und ob deine Karte gelesen wird. Die Seite selbst ist auf Niederländisch.

![Die Testseite nach dem Lesen einer virtuellen Karte.](/screenshots/pasport/eid-testpagina.jpg 'Die Testseite, mit der virtuellen Karte')

Bei **Platform** siehst du, welche Version läuft: `Node` (die normale) oder `Rust` (die neue Testversion).

## Die neue Version in Rust

Das Programm wird in Rust neu geschrieben. Es macht dasselbe, ist aber viel kleiner und braucht weniger Speicher. Das
normale Setup verwendet weiter die Node-Version, bis die neue mit einer echten Karte getestet ist.

So testest du die neue Version:

1. Öffne auf GitHub in **ProjectX-eID** den Tab **Actions** und wähle den letzten erfolgreichen Lauf von **CI**.
2. Lade unten **windows-setup-rust** herunter, entpacke es und öffne `projectx-eid-setup-rust.exe`. Es wird über die
   normale Version installiert; deine Einstellungen bleiben erhalten.
3. Prüfe, ob auf der Testseite bei **Platform** `Rust` steht.
4. Klicke auf **Test lezen**, nimm deine Karte heraus und stecke sie wieder ein.
5. Melde dich in Pasport mit deiner eID und PIN an.

Funktioniert etwas nicht? Führe einfach das normale Setup erneut aus: Es stellt die Node-Version wieder her.

## Das Symbol neben der Uhr

Unter Windows zeigt die Rust-Version ein Symbol neben der Uhr. Siehst du es nicht, klicke auf den Pfeil **^**. Klicke
auf das Symbol, um das Menü (auf Niederländisch) zu öffnen:

- ob das Programm läuft, welcher Kartenleser angeschlossen ist und ob eine Karte steckt
- ob jedes Gerät verbunden ist
- Schaltflächen für die eID-Testseite (**eID testen**), die Geräteseite (**Toestellen testen**) und die Logdatei
  (**Logbestand openen**)
- **Stoppen** (beenden): Das Programm startet bei der nächsten Windows-Anmeldung wieder

![Das Symbol mit einem grünen und einem orangen Punkt.](/screenshots/pasport/eid-icoontje.png 'Grün: Das Programm läuft. Orange: Ein Gerät ist nicht verbunden')

Kann das Symbol nicht angezeigt werden, läuft das Programm einfach weiter.

## Geräte testen

Die Rust-Version hat auch eine Testseite für medizinische Geräte, zum Beispiel einen Autorefraktor: Gehe zu
`http://127.0.0.1:47820/toestellen`. Andere Software brauchst du dafür nicht. Die Seite selbst ist auf Niederländisch.

1. Füge ein Gerät hinzu. Wähle **COM-poort**, wenn es mit einem Kabel am PC hängt, oder **Map met bestanden**, wenn es
   seine Messungen als Dateien in einem Ordner speichert.
2. Prüfe, ob **verbonden** (verbunden) angezeigt wird. Wenn nicht, steht der Grund darunter.
3. Drücke am Gerät auf Drucken oder Senden. Die Messung erscheint unten.

![Die Testseite für Geräte.](/screenshots/pasport/toestellen-testpagina.jpg 'Ein Gerät am COM-Port, ein Ordner mit XML-Dateien und eine simulierte Messung')

Kein Gerät zur Hand? Mit **Meting nabootsen** simulierst du eine Messung. Messungen werden nicht gespeichert: Schließt
du die Seite, sind sie weg.
