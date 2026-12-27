---
title: The eID program
description: The dafke-eid program on the PC: what it does, the test page, and testing the new Rust version.
---

## What does it do?

A website cannot talk to a card reader by itself. That is why a small program, **dafke-eid**, runs on the PC. It reads
the card and passes it only to websites on its list. Your PIN and card data are not stored and never appear in the log.

## The test page

Open the **DafkeDD eID testen** shortcut or go to `http://127.0.0.1:47820`. It shows whether the program is running,
which websites may use it, and whether your card can be read. The page itself is in Dutch.

![The test page after reading a virtual card.](/screenshots/pasport/eid-testpagina.jpg 'The test page, with the virtual card')

**Platform** tells you which version is running: `Node` (the regular one) or `Rust` (the new test version).

## The new version in Rust

The program is being rewritten in Rust. It does the same thing, but is much smaller and uses less memory. The regular
setup keeps using the Node version until the new one has been tested with a real card.

To test the new version:

1. On GitHub, in **ProjectX-eID**, open the **Actions** tab and choose the latest successful **CI** run.
2. Download **windows-setup-rust** at the bottom, unzip it and open `projectx-eid-setup-rust.exe`. It installs over the
   regular version; your settings are kept.
3. Check that the test page shows `Rust` next to **Platform**.
4. Click **Test lezen**, take your card out and put it back in.
5. Sign in to Pasport with your eID and PIN.

Something not working? Just run the regular setup again: it puts the Node version back.

## The icon next to the clock

On Windows, the Rust version shows an icon next to the clock. If you don’t see it, click the **^** arrow. Click the icon
to open the menu (in Dutch):

- whether the program is running, which card reader is connected and whether it holds a card
- whether each device is connected
- buttons for the eID test page (**eID testen**), the device page (**Toestellen testen**) and the log file (**Logbestand
  openen**)
- **Stoppen** (stop): the program starts again the next time you sign in to Windows

![The icon with a green and an orange dot.](/screenshots/pasport/eid-icoontje.png 'Green: the program is running. Orange: a device is not connected')

If the icon can’t be shown, the program simply keeps running.

## Testing devices

The Rust version also has a test page for medical devices, such as an autorefractor: go to
`http://127.0.0.1:47820/toestellen`. You need no other software. The page itself is in Dutch.

1. Add a device. Choose **COM-poort** if it is connected to the PC with a cable, or **Map met bestanden** if it saves
   its measurements as files in a folder.
2. Check that it says **verbonden** (connected). If not, the reason is shown below it.
3. Press print or send on the device. The measurement appears at the bottom.

![The test page for devices.](/screenshots/pasport/toestellen-testpagina.jpg 'A device on a COM port, a folder with XML files and a simulated measurement')

No device at hand? Use **Meting nabootsen** to simulate one. Measurements are not stored: close the page and they are
gone.
