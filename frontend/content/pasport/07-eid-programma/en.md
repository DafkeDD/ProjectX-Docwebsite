---
title: The eID program
description: The dafke-eid program on the PC: installing it, the test page, the icon and testing devices.
---

## What does it do?

A website cannot talk to a card reader by itself. That is why a small program, **dafke-eid**, runs on the PC. It reads
the card and passes it only to websites on its list. Your PIN and card data are not stored and never appear in the log.

## The test page

Open the **DafkeDD eID testen** shortcut or go to `http://127.0.0.1:47820`. It shows whether the program is running,
which websites may use it, and whether your card can be read. The page itself is in Dutch.

![The test page after reading a virtual card.](/screenshots/pasport/eid-testpagina.jpg 'The test page, with the virtual card')

**Platform** tells you which version is running: `Rust` (from 0.2.1) or `Node` (older).

## Installing or updating

1. Download the setup from the [download page](https://prod.dafkedd.be/download) or the
   [latest release](https://github.com/DafkeDD/ProjectX-eID/releases/latest).
2. Open it. You need no administrator rights. Windows may show a warning because the setup is not signed: choose **More
   info**, then **Run anyway**.
3. Already have a version? It is updated and your settings are kept.

Since setup version 0.1.4 the program has been rewritten in Rust. It does the same thing, but the setup is 2 MB instead
of 23 MB and it uses less memory.

If the program is not running on your computer, or is out of date, Pasport says so where you read your eID. Below it is
a **Download the eID program** button that downloads the setup of the Rust version. On a phone or tablet there is no
button, but an explanation that you can only read your eID on a computer, with a card reader and the dafke-eid program.

![Pasport shows a button to download the program.](/screenshots/pasport/eid-download.jpg 'Pasport shows a button to download the program')

![The same on a phone.](/screenshots/pasport/eid-download-gsm.jpg 'On a phone: only the explanation')

## The icon next to the clock

On Windows, the program shows an icon next to the clock. If you don’t see it, click the **^** arrow. Click the icon to
open the menu (in Dutch):

- whether the program is running, which card reader is connected and whether it holds a card
- whether each device is connected
- buttons for the eID test page (**eID testen**), the device page (**Toestellen testen**), the printer page
  (**Printers**) and the log file (**Logbestand openen**)
- **Stoppen** (stop): the program starts again the next time you sign in to Windows

![The icon with a green and an orange dot.](/screenshots/pasport/eid-icoontje.png 'Green: the program is running. Orange: a device is not connected')

If the icon can’t be shown, the program simply keeps running.

## Testing devices

The program also has a test page for medical devices, such as an autorefractor: go to
`http://127.0.0.1:47820/toestellen`. You need no other software. The page itself is in Dutch.

1. Add a device. Choose **COM-poort** if it is connected to the PC with a cable, or **Map met bestanden** if it saves
   its measurements as files in a folder.
2. Check that it says **verbonden** (connected). If not, the reason is shown below it.
3. Press print or send on the device. The measurement appears at the bottom.

![The test page for devices.](/screenshots/pasport/toestellen-testpagina.jpg 'A device on a COM port, a folder with XML files and a simulated measurement')

No device at hand? Use **Meting nabootsen** to simulate one. Measurements are not stored: close the page and they are
gone.

### Nidek Tonoref II or III

Choose the Tonoref under **Soort toestel** (type of device) and set I/F MODE on the device to `NCP10`, with 9600 baud
and 8 bits. You then see the values for each eye. An incomplete measurement, or one with a wrong checksum, is rejected
entirely.

![A measurement read from a Tonoref.](/screenshots/pasport/eid-toestellen-tonoref.png 'A simulated measurement: refraction, keratometry and eye pressure for each eye')

### Files in a folder

With **Map met bestanden** you choose the folder with **Bladeren…** (browse).

![Choosing a folder.](/screenshots/pasport/eid-toestellen-verkenner.png 'Browse to the folder where the device saves its measurements')

Only new files come through by themselves. With **Bestanden** (files) you view older ones, fetch them as a measurement
after all, or open the folder in Explorer. For XML files from a Tonoref you see the values for each eye. The program
changes nothing in the folder.

![The files in a folder.](/screenshots/pasport/eid-toestellen-bestanden.png 'Viewing a Tonoref file without fetching it')

### Measurements in a website

A website only receives measurements once you add its address under **Websites die metingen krijgen**. This is separate
from the websites that may read your eID.

![Allowing a website to receive measurements.](/screenshots/pasport/eid-toestellen-websites.png 'Only the websites in this list receive measurements')

## Printing without a dialog

On `http://127.0.0.1:47820/printers` you give each type of document a fixed printer. Websites you allow there then print
without a print dialog. This works on Windows, with any printer installed on your PC. The page itself is in Dutch.

1. Give the type of document a name, such as **Voorschrift** (prescription), and choose **Document (PDF)**, **Etiket**
   (label) or **Ticket** (receipt).
2. Choose the printer and, if you like, the tray, the paper and single- or double-sided. For a label, enter its size.
3. Click **Test afdrukken** (print test) to check that it comes out correctly.
4. Add the address of the website under **Websites die mogen afdrukken**.

![The printer page.](/screenshots/pasport/eid-printers.png 'A fixed printer and tray for prescriptions, and a label printer for frame labels')

A receipt printer cuts the paper if you turn that on in Windows, in the printing preferences of the printer.
