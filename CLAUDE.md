# erictimmer.ch

Persönliche Webseite von Eric Timmer, Karateka (Kumite −60 kg, Schweizer Nationalkader). Sie richtet sich an Sponsoren, Gönner, Medien und Fans.

Diese Datei liegt in einem öffentlichen Repo. Keine privaten Angaben, Passwörter oder internen Notizen hineinschreiben.

## Zusammenarbeit mit Eric

- Eric programmiert nicht selbst. Antworte auf Deutsch, kurz und ohne Fachbegriffe. Beschreibe, was man auf der Seite sieht, nicht den Code.
- Zeige neue Inhalte und Design-Änderungen zuerst als Vorschau (Screenshots von Desktop und Handy). Erst nach Erics OK live stellen.
- Ist unklar, was gemeint ist (z. B. Webseite oder Mediadaten-PDF), frag nach, bevor du etwas änderst.
- Erfinde nichts. Resultate, Daten, Partner und Zitate kommen von Eric oder aus den Quellen unten. Fehlt etwas, frag nach.
- Ändere nur, worum es geht. Den Rest der Seite in Ruhe lassen.

## Technik

Reines HTML, CSS und JavaScript. Kein Framework, kein Build-Schritt, keine Pakete. Gehostet mit GitHub Pages.

- **Live ist der Branch `main`.** Was dort landet, steht kurz darauf auf erictimmer.ch.
- **Automatische Abgleiche schreiben selbst auf `main`** (bis zu stündlich). Vor dem Start und vor jedem Push `git pull --rebase origin main`.
- Commit-Nachrichten auf Deutsch, z. B. `Galerie: Fotos Series A Tbilisi ergänzt`.
- Vorschau: `python3 -m http.server 8000`, dann http://localhost:8000. Direktes Öffnen der HTML-Datei reicht nicht, weil die JSON-Daten sonst nicht laden.
- `CNAME` und `googlea4aae5dabf463bdb.html` nicht löschen (Domain und Google Search Console).

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Hero, Zahlen, «Was kommt», Neuigkeiten, Film, Weltrang, Instagram, Kontakt |
| `ueber-mich.html` | Steckbrief, Geschichte, Team, Mentaltraining, Physio, Privates |
| `erfolge.html` | Highlights, Weltrangliste, SKF-Bilanz, Karriere-Zeitstrahl |
| `kalender.html` | Turnierkalender mit Weltkarte |
| `galerie.html` | Fotos, ein Tab pro Turnier |
| `partner.html` | Partner und Sponsoring-Angebot |
| `goennerclub.html` | Gönnerstufen und Anmeldung |
| `medien.html` | Biografie, Fakten, Pressefotos, Mediadaten-PDF |
| `impressum.html`, `datenschutz.html` | Rechtliches |
| `karriere.html`, `team.html` | Nur Weiterleitungen, nicht löschen |
| `assets/site.css`, `assets/site.js` | Design und Funktionen für alle Seiten |

Menü, Fusszeile und Kontaktfenster stehen **einzeln in jeder HTML-Datei**. Änderungen daran überall nachziehen. Neue Seiten auch in `sitemap.xml` eintragen.

Nach jeder Änderung an `site.css` oder `site.js` die Versionsnummer `?v=JJJJMMTTHHMM` in **allen** HTML-Dateien erhöhen, sonst sehen Besucher die alte Version.

## Drei Sprachen

Deutsch ist das Original und steht im HTML. Englisch und Französisch stehen in `assets/site.js`:

- `D`: Schlüssel ist der **exakte** deutsche Text aus dem HTML (samt Tags), Wert ist `[Englisch, Französisch]`.
- `UI`: Texte, die JavaScript selbst erzeugt.

Wer einen deutschen Text ändert, muss den Schlüssel in `D` genau gleich ändern und beide Übersetzungen anpassen. Sonst bleibt der Text auf EN und FR ohne Fehlermeldung deutsch. Das gilt auch für `alt`, `aria-label`, `placeholder` und `data-sub`. Das Statement auf der Startseite steht zusätzlich in `UI.statement`.

## Automatische Daten

| Was | Datei | Skript | Takt |
|---|---|---|---|
| WKF-Weltrang | `assets/ranking.json` und Texte | `update_ranking.py` | täglich |
| Turnierkalender | `assets/calendar.json` | `update_calendar.py` | täglich |
| Medaillen und Resultate (karate.ch) | `assets/skf.json` | `update_skf.py` | täglich |
| Instagram (über Behold), auch Reels im Bereich «Film» | `assets/instagram.json`, `images/instagram/`, `images/reels/` | `update_instagram.py` | stündlich |

- Diese Dateien nicht von Hand ändern, sie werden überschrieben.
- `update_ranking.py` sucht feste Formulierungen wie «Nummer 50 der WKF-Weltrangliste» und ersetzt die Zahl in HTML, JS und CSS. Wer einen solchen Satz umformuliert, muss das Muster im Skript anpassen.
- Das Mediadaten-PDF in `downloads/` wird **nicht** automatisch aktualisiert.

## Häufige Aufgaben

**WKF-Turnier in den Kalender:** Turnier-Nummer aus der WKF-Adresse in `scripts/eric_am_start.txt` eintragen. Nur Turniere, für die Eric seinen Start bestätigt hat.

**Schweizer oder anderes Turnier:** in `scripts/skf_events.json` eintragen. Danach `python3 scripts/update_calendar.py` laufen lassen oder den nächsten täglichen Lauf abwarten.

**Neuigkeit:** neuer Block zuoberst bei `items` in `assets/news.json`, mit `de`, `en` und `fr`. Die Erklärung der Felder steht dort unter `_hilfe`.

**Fotos in die Galerie:** Ordner `images/<turnier>-<jahr>/` mit zwei Grössen pro Bild: `01.jpg` (lange Seite ca. 2000 px) und `01-sm.jpg` (lange Seite ca. 820 px). Danach in `galerie.html` Tab und Bereich nach dem Muster der bestehenden anlegen, mit `alt`-Text. Für Direktlinks den Eintrag in `hashTab` in `site.js` ergänzen.

**Neues Resultat:** prüfen, ob es an mehreren Orten hingehört: Highlights und Zeitstrahl (`erfolge.html`), Über mich, Medien-Biografie, Neuigkeiten, Galerie.

**Partner hinzu oder weg:** `partner.html`, Logos auf der Startseite und Danke-Liste in `goennerclub.html` prüfen, bei Teammitgliedern auch `ueber-mich.html`.

**Gönner-Namen:** `assets/goenner.json`. Nur Namen eintragen, die Eric nennt.

## Design

- Grundlage ist der ruhige Apple-Stil: viel Weissraum, grosse Titel, wenige Farben, sanfte Animationen. Nicht zu futuristisch.
- Dazu kräftige Grossbuchstaben-Titel (Archivo), eckige rote Knöpfe und ein Vollbild-Foto auf der Startseite.
- Farben und Schriften immer über die Variablen in `:root` (`--red`, `--bg`, `--fg`, `--display` usw.), keine neuen Einzelfarben.
- Hell- **und** Dunkelmodus prüfen, ebenso die Handy-Breite (ca. 390 px).
- Animationen müssen bei `prefers-reduced-motion` aus sein. Elemente mit der Klasse `r` blenden beim Scrollen ein.

Von Eric schon entschieden, nicht ohne Auftrag zurückändern:

- Das Laufband «Breaking News» bleibt aus (zu störend).
- Das Startseiten-Foto ist in Farbe (`images/hero/eric-blick.jpg`).
- Die helle Fläche mit den roten Lichtflecken bleibt. Ein rein weisser Hintergrund wurde ausprobiert und rückgängig gemacht.

## Texte

- Schweizer Rechtschreibung: «ss» statt «ß», Anführungszeichen «so», Beträge als `CHF 50`.
- Ich-Form, Besucher per Du. Kurze, klare Sätze.
- Gewicht mit Minuszeichen: `−60 kg`.
- Leitsatz: «Präzision statt Kraft.»

## Regeln

- Fotos von Kjetil Waber immer mit dem Vermerk «Foto: Kjetil Waber». Ausnahmen sind in der Galerie mit `data-credit` markiert.
- Erics Strassenadresse gehört nicht auf die Seite. Im Impressum stehen nur Name, 4334 Sisseln und E-Mail.
- Kontaktadresse ist `eric@timmer.org`.
- TWINT-Nummer und IBAN in `goennerclub.html` nie ohne ausdrücklichen Auftrag ändern.
- Keine Gönnerbedingungen oder AGB ergänzen, ausser Eric verlangt es.
- Neue externe Dienste (Schriften, Videos, Statistik, Formulare) nur nach Rücksprache, und dann `datenschutz.html` anpassen. Schriften liegen bewusst lokal, Reels werden nur verlinkt.

## Vor dem Live-Stellen

1. Seite auf Desktop und Handy angeschaut, hell und dunkel?
2. DE, EN und FR umgeschaltet, nichts bleibt auf Deutsch stehen?
3. Versionsnummer `?v=` erhöht, falls CSS oder JS geändert?
4. Links und Bilder funktionieren, keine Fehler in der Browser-Konsole?
5. Eric hat die Vorschau gesehen und OK gesagt?
