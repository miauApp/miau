# Implementierungsstand 0.1.0

## Entscheidungen
- Native HTML/CSS/ES-Module ohne Laufzeitabhängigkeiten. Hash-Navigation für statisches Hosting auch in Unterordnern; unbekannte Routen fallen auf Start zurück.
- Statische Ansichten in js/ui/views.js, Navigation separat, app.js verbindet DOM und Ereignisse. Noch keine Datenbank oder Lernlogik; keine leeren Scheinmodule. Bei späteren Nutzereingaben DOM-Text statt ungesicherter HTML-Interpolation verwenden.
- Alle acht vereinbarten Farben in theme.css. Zusätzlich dunkleres Schiefergrau #586574 für lesbare Sekundärtexte und Fehlerfarbe #9B3030 als Reserve. Systemschrift, 48px Mindesthöhe für Aktionen, mobile Navigation und Safe-Area-Abstände. Maße, Schrift, Katze und App-Icons sind vorläufige Entscheidungen zur Sichtprüfung.
- Statische schwarze SVG-Katze mit Halsband und Korallendetail; PNG-Icons aus SVG. Keine Animationen. Beispielkarte Frankreich/Paris ohne Speicherung oder Bewertung.
- Cache enthält nur App-Ressourcen. Neue Releases müssen Cache-Namen und Ressourcenliste aktualisieren; neuer Worker wartet regulär auf Schließen alter Clients. Keine IndexedDB-Operationen. Hosting-Origin später beibehalten; keine Garantie gegen Browser-Speicherbereinigung.

## Noch offen
F01–F05: Fächer, Themen, Karten, Fotos, Diktat, Suche, Bearbeitung, Schnellerfassung und Speicherung in Phase 2. F06 nur Demonstration; F07–F11 Lernlogik, Runden, Filter und Fälligkeiten in Phase 3. F12–F13 Statistik und Prüfungen in Phase 4. F14 Animationen in Phase 6. F15 Erinnerungen prüfen in Phase 4. F16–F17 Import und Sicherung, erste Sicherung bereits Phase 2, vollständig Phase 5. F18 Manifest und Offline-Basis implementiert, Browser-/iOS-Prüfung offen. F19 keine Konten/Werbung/Abos, lokale Lerndatenhaltung noch offen. F20 Datenmigration und Update-Schutz noch nicht testbar. Datenmodell und Löschregeln vor Phase 2 spezifizieren.

## Prüfstatus
Drei automatisierte Node-Tests bestanden. Browser-Integrationstest vorhanden, aber nicht erfolgreich ausführbar: Chromium blockiert lokale HTTP-Navigation per Administratorrichtlinie; alternativer Playwright-Browser nicht installiert. Daher keine bestätigte Sichtprüfung, Offline-Funktion oder iPhone-Installation. GitHub und Hosting noch nicht eingerichtet. Keine Freigabe für echte Lerndaten. Vor Freigabe Kontrast, Touch-Bedienung und Browser-Kompatibilität prüfen.

## 0.2.0
IndexedDB `miau`, Schema 1, sechs Stores ohne optionale Indizes. Fächeroperationen transaktional; Papierkorb nur für Fächer. Vor Themen/Karten müssen Kaskaden und endgültiges Löschen erweitert werden. Namen maximal 80 Zeichen, aktive Namen ohne Beachtung der Großschreibung eindeutig, alphabetische Sortierung, elf feste SVG-Symbole. Wiederherstellung erlaubt Umbenennung bei Konflikt. Einstellungen über Zahnrad. Keine Änderung der Katze oder Lernvorschau. Neun Node-Tests bestanden; Syntaxprüfung bestanden. Browser-/IndexedDB-Integration, Offline und iOS nicht bestätigt. Nur Testdaten, keine Sicherung vorhanden. Themen, Karten, Mehrfachauswahl und weitere Einstellungen folgen später. Keine Warnung bei Verlassen eines ungespeicherten Fachformulars. 

## 0.2.1
0.2.0: Nutzerin bestätigte alle sieben praktischen Tests einschließlich iPhone und Offline am 16.12.2026. Gestaltung mit zwei Änderungswünschen abgenommen.
0.2.1: Themenverwaltung nutzt vorhandene IndexedDB-Stores ohne Schemaänderung. Schreibtransaktionen umfassen Fächer, Themen, Karten und Papierkorb. Themennamen maximal 80 Zeichen, alphabetische Sortierung, keine aktiven Dubletten im selben Fach. Wiederherstellung mit expliziter Zielwahl bei fehlendem Fach. Separat gelöschte Themen bleiben bei Wiederherstellung des Fachs gelöscht. Endgültige Fachlöschung umfasst auch diese Themen. Kartenbezogene Löschregeln sind noch nicht implementiert; Schutzabfrage verhindert Löschen bei vorhandenen Karten. Kartenanzahlen sind bis 0.2.2 null, Schnellzugriff führt zur bestehenden Vorschau. Ungespeicherte Formulare noch ohne Warnung. 16 Node-Tests bestanden, Browserintegration durch ERR_BLOCKED_BY_ADMINISTRATOR blockiert; keine bestätigte Sichtprüfung oder Updateprüfung dieser Version. Nur Testdaten bis Sicherungsprüfung.


## Fortschreibung 0.2.2 – 17.12.2026
0.2.1 am 17.12.2026 vollständig abgenommen (16/16 praktische Tests laut Nutzerin). 0.2.2: Textkarten, Variante C, Zähler, Kopieren/Verschieben, Papierkorb und Elternkaskaden. Keine Schemaänderung. 28 Node-Tests und JS-Syntaxprüfung bestanden. Browserintegration nicht ausführbar: Chromium ERR_BLOCKED_BY_ADMINISTRATOR; Playwright-eigener Browser fehlt. Keine bestätigte IndexedDB-Integration, Offline- oder Updateprüfung für 0.2.2. Warnung bei Navigation aus geändertem Kartenformular; iOS kann beforeunload ignorieren. Nur Testdaten bis Sicherungsprüfung. Technische Entscheidungen: 10 px Abstand, Rückseite durch Antippen in Liste, letzte Zuordnung im Arbeitsspeicher, beide Textseiten erforderlich. Katzensprüche unverändert geplant, Speicherbestätigung funktional. Keine neue Laufzeitabhängigkeit.

## Korrekturstand 0.2.2.1 – 17.12.2026
Praktische Prüfung 0.2.2: 12 bestanden, 4 Nachprüfungen (Einzelansicht, Verschiebeanzeige, Leerzeichenmeldung, Tastatur). Korrekturstand mit eigener Cache-Version, unverändertem IndexedDB-Schema 1 und ohne neue Laufzeitabhängigkeiten. Verschieben behält ID; Regressionstest prüft Filter und Identität, nicht echte IndexedDB. Ursache der einmaligen doppelten Anzeige nicht reproduziert; erneutes Laden der Ansicht wird nach Transaktion abgewartet. Tastaturerkennung über VisualViewport ist geräteabhängig; iPhone-Nachprüfung nötig. Browserprüfung blockiert (ERR_BLOCKED_BY_ADMINISTRATOR), Playwright-Browser fehlt. 30 Node-Tests bestanden. Versionsnummer 0.2.2.1 als Zwischenstand vor 0.2.3 gewählt. Nur Testdaten.

## 0.2.2.2 – 18.12.2026
40 Node-Tests bestanden, JavaScript-Syntax geprüft. Browser-Integration mit installiertem Chromium versucht, jedoch ERR_BLOCKED_BY_ADMINISTRATOR. Keine echte IndexedDB-Migration oder Safari-Service-Worker-Integration in dieser Umgebung verifiziert. Update-Tests simulieren Worker-Ereignisse. Erste Migration erfolgt beim nächsten Datenzugriff, nicht beim bloßen Startbildschirm. Keine zusätzlichen Laufzeitabhängigkeiten. Die erste Aktualisierung aus 0.2.2.1 kann keinen neuen Hinweis anzeigen; alle alten Fenster müssen geschlossen werden. Später verschobene Updates können beim natürlichen Schließen aller Fenster automatisch aktiviert werden. Nur Testdaten bis zur geprüften Sicherungsfunktion.

## Korrekturstand 0.2.2.3
Reines UI-Update; Datenbankschema, Datenoperationen und Update-Mechanismus unverändert (nur Versionsreferenzen erneuert). Einzelansicht verwendet CSS-Flex/Grid, dynamische Viewport-Einheiten und :has(); moderne Safari-Version erforderlich (ab iOS 15.4). Kartenmenü als überlagerndes, scrollbar begrenztes Menü. Formulare behalten Seiten-Scrolling. 41 Node-Tests und isolierte CSS-Layoutprüfungen bei 320×568, 390×844, 1280×900 bestanden. Vollständige Browserintegration scheitert an ERR_BLOCKED_BY_ADMINISTRATOR bei lokalem HTTP. Praktische iPhone-Abnahme und Aktualisierung 0.2.2.2 → 0.2.2.3 offen. Laut Nutzerin acht von neun praktischen Prüfbereichen des Vorgängers bestanden.

## Ergänzung 0.2.2.4
Katzenlabor 06 integriert: `js/cat-art.js` (SVG), `js/cat-motion.js` (Bewegungen), `js/cat.js` (Lebenszyklus), `js/content/messages.js` (81 Sprüche). Startseite, lokale Ressourcen, keine Datenbankmigration. Abnahme und offene Prüfungen: docs/ABNAHME-0.2.2.4.md.

## 0.2.2.5
Sicherungsformat 1, Schema 1; nur Textkarten, Bilder werden abgelehnt. Alle sechs Stores in einer Transaktion gelesen bzw. ersetzt. JSON-Datei im Klartext, maximal 20 MB beim Import. Download kann nicht als gespeichert verifiziert werden; Nutzerbestätigung erforderlich. Zähler für neue Karten in settings, keine Migration. Katze auf Startseite unverändert, kurzer Auftritt nach jedem fünften erfolgreichen Neuerstellen. Browser-/iPhone- und echter IndexedDB-Rundlauftest noch offen.

## 0.2.2.6
0.2.2.5 vollständig praktisch abgenommen (10/10). Katzenauftritt: fixed, Position aus VisualViewport und tatsächlicher Navigationskante; ResizeObserver sowie Scroll-/Resize-Ereignisse werden beim Entfernen bereinigt. Bei ausgeblendeter Navigation gilt der sichtbare Viewport. Drei Sekunden, unveränderte Bewegungsdefinitionen (längere Animationen können beim Entfernen enden). Dateinamen aus exportedAt in lokaler Zeit, mit Sekunden und Millisekunden; JSON-Zeitpunkt bleibt UTC. 53 Node-Tests und isolierte Layouttests bei 320×568, 390×844, 1280×900 bestanden. Browserintegration blockiert durch ERR_BLOCKED_BY_ADMINISTRATOR; tatsächliches iPhone-Viewport-, Update- und Offline-Verhalten erneut praktisch prüfen. Keine Migration oder neue Laufzeitabhängigkeit.
## 0.3.0-beta.1 – 21.12.2026

- Lernplanung, zentrale Parameter, lokale Historie und Prüfungstermin als optionaler Eingang.
- Schema und Sicherungsformat 2 mit Übernahme von Version 1. Vor dem Update sichern.
- Offline-Cache erweitert, Browserprüfungen aktualisiert. Details in docs/BETA-1.md.
- Lernansicht weiterhin Demo. Abnahme am echten iPhone offen.

## 0.3.0-beta.2 – 21.12.2026

- Lernansicht gemäß Studie 02 anstelle der Beispielkarte. Getrennte Anzeige neuer Karten und fälliger Wiederholungen.
- Auswahl von Fach, Thema und Rundengröße mit optionalem Fokus auf schwierige Karten.
- Sofortiges Speichern, Rücknahme einschließlich letzter Bewertung, Abbruch und freiwillige Folgerunde.
- Regeln und Sicherungsprüfung um die Rundengröße ergänzt. Datenbankschema 2 bleibt erhalten.
- Neue Module und CSS im Offline-Cache. 71 Node-Tests, Chromium-Integration und Update bestanden. iPhone-Prüfung offen.

js/ui/learning-view.js übernimmt die Auswahl, die aktive Ansicht und den Dialog. Dynamische Texte gelangen nur über Textknoten in die Ansicht. CSS liegt in css/learning.css. js/learning/session.js hält die fachlichen Änderungen getrennt. undoRating prüft Runde, Position, Zeitpunkt und Bewertung und entfernt nur den letzten Eintrag in einer Transaktion. Ohne älteren Eintrag wird die Karte wieder neu. Die Konfiguration bleibt in js/learning/config.js.

## 0.3.0-beta.3 – 22.12.2026

Die Zeitmessung in js/learning/motivation.js nutzt eine monotone Uhr. Die Oberfläche pausiert bei Hintergrund, Dialog und Speicherung. Die letzte Bewertung speichert completed, reaction und gegebenenfalls breakOffered oder goalReached im bestehenden Ereignis. Rücknahme entfernt diese Angaben zusammen mit der Bewertung. Kein neues Datenbankschema. Neue Felder sind für alte Sicherungen optional.

js/learning/config.js bündelt die Schwellen. Die Empfehlung gewichtet die letzten 30 Zeitproben je Thema anhand der verfügbaren Karten. Für den Tagesbedarf zählt der beobachtete Anteil noch unsicherer Antworten mit höchstens 50 Prozent Zusatzbedarf. Die aktuelle Einheit ist auf verfügbare Karten begrenzt. Die Auswahlregeln von Beta 2 bleiben unverändert.

Vorrang haben Tagesabschluss und Pausenangebot. Danach folgen Festigung, erster Erfolg, höchster überschrittener Mengenmeilenstein, vollständiger Durchgang und Kartenpause. Zwei vollständige ruhige Runden zwischen regulären Auftritten. Übersprungene Reaktionen werden nicht nachgeholt. Kartenpausen werden unabhängig davon erklärt. Die vorhandenen Animationen verwenden eine Auswahl der Texte aus LANGUAGE.md. Testdetails in BETA-3.md.

## 0.3.0-beta.4

Lucy, Rundenabschluss und Abnahme sind in [BETA-4.md](BETA-4.md) dokumentiert.
