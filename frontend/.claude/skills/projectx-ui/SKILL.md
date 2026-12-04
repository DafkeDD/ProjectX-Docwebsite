---
name: projectx-ui
description: Gebruik bij UI-werk in dit project: schermen of componenten bouwen met ProjectX UI, componenten toevoegen of bijwerken met de projectx-ui CLI, thema's en conventies.
---

# ProjectX UI in dit project

Dit project gebruikt **ProjectX UI** (v0.2.1), onze eigen component library in shadcn-stijl.
De CLI kopieert de broncode naar het project; daarna is het gewoon projectcode.

<!-- Dit bestand is gemaakt door `npx projectx-ui init` en wordt bijgewerkt door `npx projectx-ui update`,
     zolang je het niet zelf aanpast. Eigen aanpassingen blijven staan (de CLI slaat het dan over). -->

## Instellingen van dit project

| | |
| --- | --- |
| Stijl | **plain CSS** |
| Map met componenten | `src/components/ui` |
| Importeren | `import { Button, Card } from "@/components/ui";` |

## Werkwijze

1. Zoek eerst in de lijst hieronder of er al een component is. Bouw niets na dat er al is.
2. Staat het nog niet in `src/components/ui`? Voeg het toe met de CLI (afhankelijkheden komen mee):
   ```bash
   npx projectx-ui add <naam> [<naam> …] --yes
   ```
3. Lees de props in `src/components/ui/<naam>.tsx` voor je het gebruikt.
4. Componenten bijwerken naar de nieuwste versie: `npx projectx-ui update --dry-run`, dan `npx projectx-ui update`.
   Zelf aangepaste bestanden slaat de CLI over (`--force` overschrijft ze).

## Stijl

Dit project gebruikt **plain CSS**: elk component heeft een `.css` met klassen die met `lui-` beginnen,
verzameld in `src/components/ui/ui.css`. Pas de look aan met eigen klassen of tokens, niet in de `lui-`-klassen zelf.

## Thema's en tokens

- Kleurthema via `data-palette` op `<html>`: `dafkedd` (standaard), `neutraal`, `oceaan`, `roos`, `bos`.
  Licht/donker via `data-theme`; dichtheid (`compact`, `regular`, `comfy`) via `ThemeProvider`.
- Gebruik `ThemeProvider` rond de app, `ThemeScript` in `<head>` (geen flits bij het laden) en `ThemeToggle`.
- Kleuren altijd uit de tokens, nooit hex-waarden: `var(--accent)`, `var(--text-2)`, `var(--border)` …
- Afstanden en radii ook uit de tokens: `var(--r-md)`, `var(--sh-sm)`.

## Beschikbare componenten

### Basis

- `button` — Knop met zes varianten, drie maten, iconen en laadstatus.
- `badge` — Compact label voor status, categorie of telling.
- `card` — Basiscontainer met kop, inhoud en voettekst.
- `spinner` — Ronddraaiende laadindicator die de tekstkleur erft.
- `icon` — Eigen icon set: één stroke-based glyph per naam.
- `separator` — Scheidingslijn, horizontaal of verticaal, met optioneel label.
- `kbd` — Toetsaanslag of sneltoets tonen.
- `skeleton` — Laadplaceholder met shimmer.
- `avatar` — Foto of initialen, met statusstip en groepsweergave.
- `chip` — Klikbaar filterlabel, of een verwijderbare tag.
- `copy-button` — Kopieert een waarde en bevestigt dat kort met een vinkje.
- `split-button` — Hoofdactie links, de varianten achter een pijltje rechts.
- `fx-button` — Knop met één van tien hover-effecten, van typemachine tot warp.
- `logout-button` — Uitlogknop met een mannetje dat door een deur wegwandelt.
- `text` — Eén component voor alle tekst: variant, toon, gewicht, uitlijning en afkappen.

### Formulieren

- `label` — Bijschrift voor een formulierveld, met verplicht-markering.
- `input` — Tekstveld met iconen, addon, maten en foutstatus.
- `textarea` — Meerregelig tekstveld, optioneel meegroeiend.
- `field` — Koppelt label, hint en foutmelding aan één invoerveld.
- `fieldset` — Groepje bij elkaar horende velden met een gedeelde titel.
- `checkbox` — Aanvinkvakje met derde staat en beschrijving.
- `radio-group` — Groep keuzerondjes, ook als klikbare kaarten.
- `rating` — Sterren om iets te beoordelen of een score te tonen.
- `switch` — Aan/uit-schakelaar met label en beschrijving.
- `toggle` — Knop die ingedrukt blijft staan, los of in een groep.
- `select` — Eigen keuzelijst — geen native select, volledig stijlbaar.
- `combobox` — Zoekbare keuzelijst met toetsenbordnavigatie.
- `form` — Formulierstatus, validatieregels en foutmeldingen zonder externe library.
- `editable` — Tekst die je ter plekke bewerkt, met Enter bevestigen en Escape annuleren.
- `phone-input` — Telefoonnummer met landkiezer; de waarde komt er als E.164 uit.
- `signature` — Vlak om met muis, vinger of pen een handtekening te zetten.
- `search-field` — Zoekveld met voorstellen, recente zoekopdrachten en een sneltoets.
- `slider` — Schuifregelaar met waardeweergave en tonen.
- `otp-input` — Invoer van een verificatiecode, één teken per vakje.
- `file-drop` — Sleepzone voor bestanden, met bestandslijst.
- `swatch-picker` — Kleur kiezen uit een rij stalen, met optionele eigen kleur.
- `avatar-upload` — Profielfoto kiezen, bijsnijden en verkleinen in de browser.
- `composer` — Invoerbalk om snel iets toe te voegen, met microfoon en snelkeuzes.
- `rich-editor` — Tekstvak met opmaakknoppen: vet, cursief, markeren en lijsten.
- `voice-button` — Microfoonknop op de spraakherkenning van de browser.
- `number-field` — Numeriek veld met stappers, grenzen, eenheid en opmaak.
- `input-group` — Plakt velden, selects, knoppen en vaste teksten aan elkaar tot één controle.
- `tags-input` — Getypte waarden worden verwijderbare chips, met suggesties en validatie.
- `autocomplete` — Tekstveld met voorstellen: vrije invoer blijft toegestaan.
- `color-picker` — Kleurvlak met tint, doorzichtigheid, hexveld en vaste kleuren.

### Feedback

- `alert` — Inline melding met toon, titel en actie.
- `empty-state` — Lege lijst, geen resultaten of nog niets ingesteld.
- `indicator` — Telbadge of stip op de hoek van een knop, avatar of tab.
- `confetti` — Kleine explosie van snippers bij iets dat af is.
- `pulse-dot` — Statusbolletje met kloppende halo, voor live of bezet.
- `meter` — Meterbalk voor een meetwaarde binnen een bereik, met drempelkleuren.

### Data

- `progress` — Voortgangsbalk en ronde variant, ook onbepaald.
- `table` — Datatabel met sorteerbare koppen, dichte modus en toolbar.
- `stat` — KPI-tegel met waarde, icoon, trend en grafiekje.
- `data-pill` — Compacte meetwaarde: label, waarde en eenheid op één regel.
- `list-row` — Rij in een lijst: afspraak, document, gebruiker of melding.
- `task-item` — Eén taak in een lijst: afvinken, prioriteit, labels en deeltaken.
- `chart` — Sparkline, staaf-, lijn- en donutgrafiek — eigen SVG, geen bibliotheek.
- `area-chart` — Gevuld vlak per reeks, met assen, hulplijnen en tooltip.
- `combo-chart` — Staven en lijnen in één beeld, elk met een eigen as.
- `scatter-chart` — Punten op twee doorlopende assen, met optionele bubbelgrootte.
- `bar-list` — Rangschikking als horizontale balken met het label erin.
- `category-bar` — Eén balk in gekleurde stukken, met een wijzer op een waarde.
- `tracker` — Eén blokje per periode, gekleurd naar status — de uptimestrook.
- `contribution-graph` — Kalenderraster met één vakje per dag, donkerder bij meer activiteit.
- `gauge` — Boog met één waarde in het midden en drempelkleuren.
- `radar-chart` — Spinnenweb waarin elke reeks een veelhoek over de assen vormt.
- `data-table` — Tabel met sorteren, zoeken, selecteren en paginering in één component.
- `kanban` — Kolommen met kaarten die je sleept of met de pijltjes verplaatst.
- `image-compare` — Twee afbeeldingen over elkaar met een schuif ertussen.
- `selectable-grid` — Raster van kaarten met vinkjes en een balk voor bulkacties.
- `step-tracker` — Live stappentijdlijn voor een bestelling, uitrol of onboarding, met status en acties.
- `countdown` — Telt af naar een moment en stopt vanzelf op nul.
- `carousel` — Reeks kaarten of beelden met scroll-snap, knoppen en stippen.
- `feature-tile` — Tegel voor één functie met een schakelaar: aan in kleur, uit neutraal.
- `timeline` — Verticale lijn met gebeurtenissen: audit-log, dossierverloop, statuswissels.
- `chat` — Berichtenapp: gesprekken, bellen met vinkjes, typindicator en invoer, in vier looks.
- `message-thread` — Verloop van een gesprek: ticket, interne notities of chat.
- `qr-code` — Echte, scanbare QR-code; zelf geschreven encoder zonder dependencies.
- `key-value` — Labels met hun waarde, zoals in een dossierkop of detailpaneel.
- `tree` — Hiërarchische boom met in- en uitklapbare takken en toetsenbordnavigatie.
- `code-block` — Code met kleuring, taallabel, regelnummers, oplichtende regels en een kopieerknop.

### Navigatie

- `tabs` — Tabbladen in drie stijlen, met pijltjesnavigatie.
- `segmented` — Compacte keuzeschakelaar voor weergaven en filters.
- `accordion` — In- en uitklapbare secties, enkel of meervoudig.
- `collapsible` — Eén stuk inhoud dat open- en dichtklapt, met echte hoogte-animatie.
- `menubar` — Vaste menubalk zoals in een desktop-app: Dossier, Bewerken, Beeld.
- `breadcrumb` — Kruimelpad met scheidingstekens.
- `pagination` — Paginanavigatie met ellipsis en samenvatting.
- `stepper` — Voortgang door een meerstapsflow.
- `icon-rail` — Smalle verticale pil met ronde icoonknoppen, tooltips en badges.
- `floating-tab-bar` — Zwevende pil onderaan met tekstlinks en een ronde actieknop.
- `toolbar` — Knoppenrij met groepen, scheidingslijnen en aan/uit-knoppen.
- `sidebar` — Navigatiekolom met secties, badges en inklapstand.
- `bottom-nav` — Vaste navigatiebalk onderaan op mobiel, met iconen, labels en tellers.
- `fab` — Zwevende hoofdactie, met SpeedDial voor een waaier aan acties.
- `filter-panel` — Filterkolom met groepen, tellers, avatars, \
- `navigation-menu` — Horizontale hoofdnavigatie met dropdowns en een megamenu in kolommen.
- `scrollspy` — Inhoudsopgave die meeloopt met de sectie die in beeld staat.

### Overlays

- `dialog` — Modaal venster met focus-trap, Escape en overlay.
- `alert-dialog` — Bevestiging voor een actie die je niet zomaar terugdraait.
- `drawer` — Paneel dat vanaf een zijkant inschuift.
- `popover` — Zwevend paneel dat automatisch flipt bij weinig ruimte.
- `hover-card` — Kaartje met extra context bij hoveren, groter dan een tooltip.
- `tooltip` — Korte uitleg bij hover én toetsenbordfocus.
- `dropdown-menu` — Actiemenu met pijltjesnavigatie, sneltoetsen en secties.
- `context-menu` — Menu op de rechtermuisknop, op de plek van de cursor.
- `toast` — Tijdelijke melding met toon, actie en automatische sluiting.
- `command` — Zoek- en actiepalet dat midden op het scherm opent met Ctrl+K, of ⌘K op een Mac.
- `modal-manager` — Dialogs imperatief openen vanuit één register, met useModal().
- `lightbox` — Afbeeldingen schermvullend bekijken, met bladeren, miniaturen en zoom.
- `tour` — Rondleiding die stap voor stap een element uitlicht met een kaartje ernaast.
- `cookie-consent` — Toestemmingsbalk met categorieën, zoals de GDPR ze verlangt.

### Datum & planning

- `calendar` — Maandkalender met enkelvoudige, bereik- en meervoudige selectie.
- `date-picker` — Datum of periode kiezen in een popover, met snelkeuzes.
- `time-field` — Tijd invoeren met slimme parsing, stappen en tijdslotsuggesties.
- `period-nav` — Vorige en volgende door weken, maanden of elke andere periode.
- `week-schedule` — Weekplanning met uurraster, overlappende blokken en drag & drop.
- `resource-columns` — Dagagenda met een kolom per arts, kamer of medewerker.
- `swimlanes` — De agenda op zijn kant: een baan per resource, tijd van links naar rechts.
- `time-slot-list` — De dag als verticale tijdlijn, met kaartjes per tijdstip.
- `relative-time` — \

### Layout

- `masonry` — Kolommen waarin kaarten van ongelijke hoogte in elkaar schuiven.
- `marquee` — Rij die eindeloos doorloopt, in pure CSS.
- `in-view` — Inhoud die binnenkomt zodra ze in beeld scrolt, plus een leesbalk.
- `direction` — Zet de leesrichting voor alles eronder; de componenten spiegelen mee.
- `fold-card` — Kaart met een klep die opendraait en de inhoud eronder toont.
- `glass-panel` — Doorschijnend paneel met vervaagde achtergrond (glassmorphism).
- `section-header` — Compacte kop boven een blok, met gekleurd staafje en acties.
- `entity-header` — Kop van een dossier: media, naam, kerngegevens, labels en acties.
- `app-shell` — Layout met vaste zijbalk, bovenbalk en inhoudskolom.
- `aspect-ratio` — Houdt een vaste verhouding aan, zodat niets verspringt tijdens het laden.
- `workspace` — Werkblad met smalle rails links en rechts naast de inhoud.
- `resizable` — Panelen met een sleepbare scheiding ertussen.
- `scroll-area` — Scrollbaar vlak met een smalle balk en vervaging aan de randen.
- `mockup` — Een scherm in een browser-, venster- of telefoonframe zetten.
- `auth-layout` — Aanmeldscherm: merkpaneel, kaart, scheiding en SSO-knoppen.
- `theme` — Licht/donker met ThemeProvider, useTheme en ThemeToggle.
- `layout` — Layout-primitieven: Container, Stack, Row, Grid en Spacer op één afstandsschaal.
- `visually-hidden` — Tekst enkel voor schermlezers, plus een SkipLink naar de inhoud.

### AI

- `prompt-input` — Invoerveld voor een gesprek met een model: groeit mee, bijlagen, stopknop.
- `streaming-text` — Tekst die binnenkomt terwijl je kijkt, met een redeneerblok erbij.
- `tool-call` — Welk gereedschap een model aanriep, met invoer, resultaat en een goedkeuringskaart.
- `citations` — Bronverwijzingen in de tekst met een lijst eronder, plus een verbruiksmeter.

### Motion

- `number-flow` — Getal dat naar zijn nieuwe waarde rolt in plaats van te verspringen.
- `dock` — Rij iconen die opzwelt onder de muis, zoals de dock van macOS, of rond als radiaal menu.
- `animated-list` — Lijst waarin items binnenschuiven en weggaan zonder sprong.
- `multi-step-loader` — Wachtscherm dat vertelt wát er gebeurt in plaats van alleen te draaien.
- `swipe-to-delete` — Rij die je opzij veegt om hem te verwijderen, met een knop om het vast te houden.
- `download-button` — Knop die tijdens het downloaden zelf de voortgang toont.
- `morph-button` — Knop die samentrekt tot een cirkel, draait en als vinkje openklapt.
- `notification-stack` — Meldingen op een stapel; veeg de bovenste weg en de volgende schuift naar voren.
- `publish-button` — Wolkje met een opstijgende pijl en een label dat per stap oprolt.
- `liquid-upload-button` — Uploadknop waarvan het bakje vol vloeistof loopt.
- `swipe-actions` — Veegacties aan beide kanten met twee drempels: kort vegen toont knoppen, lang vegen voert uit.
- `card-carousel` — Grote kleurverloopkaarten naast elkaar, met een Fold- of Dust-overgang.
- `page-transition` — Nieuwe inhoud komt binnen met een korte vervaging, zoals bij een paginawissel.
- `motion-drawer` — Drawer met veerbeweging, uitgaande animatie en wegvegen om te sluiten.
- `otp-verification` — Verificatiekaart die zichzelf controleert: rij, raster, samensmelten, bevestiging.
- `upload-button` — Bestandsveld waarvan de knop over het veld openklapt en zich vult met de voortgang.
- `payment-checkout` — Kaartgegevens invullen met een kaart die meeschrijft, omdraait voor de CVC en de betaling afrondt.
- `send-button` — De knop vouwt zich tot een papieren vliegtuigje dat wegvliegt, en komt terug als \
- `order-button` — Bestelknop waar een bestelwagen doorheen rijdt voor ze op groen \
- `add-to-cart-button` — Knop die samentrekt tot een mandje, het artikel erin laat vallen en de teller optelt.
- `share-button` — Deelknop die openwaaiert naar je kanalen en de link op het klembord zet.
- `delete-button` — De vuilnisbak schuift over het label heen en eet het op, daarna volgt de bevestiging.
- `reorder-list` — Lijst waarvan je de volgorde sleept, met of zonder greepje.
- `motion-segmented` — Segmented waarbij de actieve achtergrond meeschuift in plaats van verspringt.

### eID

- `eid-status` — Waar de eID-flow staat: programma ontbreekt, geen lezer, geen kaart, lezen of klaar.
- `eid-card` — Gegevens van een gelezen eID, met gevoelige velden standaard afgeschermd.
- `eid-pin-dialog` — PIN-venster voor aanmelden met de eID, met resterende pogingen.
- `eid-reader-picker` — Kies tussen meerdere kaartlezers, met per lezer of er een kaart in zit.
