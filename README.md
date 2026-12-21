# miau. – 0.3.0-beta.2
Lernrunden mit echten Textkarten. Vor dem direkten Update von 0.2.2.6 eine Sicherung erstellen und prüfen. [Anleitung und iPhone-Prüfliste](docs/BETA-2.md). Die neue Datenbank lässt sich mit 0.2.2.6 nicht mehr öffnen.

## Am PC starten
1. ZIP vollständig entpacken.
2. Falls Python 3 installiert ist: im entpackten Ordner ein Terminal öffnen und `python -m http.server 8000` eingeben (alternativ `python3 -m http.server 8000`).
3. Im Browser http://localhost:8000 öffnen. Mit Strg+C den Server beenden.
Unter Windows kann alternativ `py -m http.server 8000` funktionieren. Ein Doppelklick auf index.html genügt wegen ES-Modulen und Service Worker nicht.

## iPhone
Den Inhalt des Ordners über einen statischen HTTPS-Host bereitstellen, etwa GitHub Pages. In Safari öffnen, Teilen → Zum Home-Bildschirm. Nach erfolgreicher Cache-Installation Flugmodus testen. Kein echtes Lernmaterial eingeben. Der aktuelle Prüfstand steht in docs/BETA-2.md.

## Tests
Node.js (ab 20): `npm ci`, anschließend `npm test`. Optionaler Browser-Test: Python mit Playwright und installiertem Chromium, `python tests/browser_test.py`; alternativ Umgebungsvariable CHROMIUM_PATH setzen. Der Browser-Test ist keine Laufzeitabhängigkeit.

## Dokumentation
Aktualisierte Planungsdateien in docs/. Technische Entscheidungen und Status in docs/IMPLEMENTATION.md, Änderungen in CHANGELOG.md.

## Testversion 0.2.1
Themenverwaltung und vereinbarte Navigationsänderungen. Vollständiges Paket über vorhandene Dateien hochladen, keine App-Deinstallation. Datenbankname und Schema unverändert. Praktische Update-, Offline- und iPhone-Prüfung erforderlich. Nur Testdaten.

## Testversion 0.2.2
Textkarten, Variante C, Kartenzähler und Papierkorb. Schema 1 bleibt unverändert. 28 Node-Tests bestanden; Browserprüfung blockiert. Nur Testdaten.

Aktueller Korrekturstand: siehe [Abnahme 0.2.2.2](docs/ABNAHME-0.2.2.2.md). Beim ersten Wechsel alle alten App- und Safari-Fenster schließen; keine Websitedaten löschen.

## Korrekturstand 0.2.2.3
Drei vereinbarte Designkorrekturen; keine fachlichen Datenänderungen. 41 Node-Tests und drei isolierte Chromium-Layoutprüfungen bestanden. Vollständiger Browser-Test durch lokale HTTP-Sperre blockiert. Siehe [Abnahme 0.2.2.3](docs/ABNAHME-0.2.2.3.md). Layouttest: `python tests/layout_test.py` (Playwright/Chromium).

## Katzenintegration 0.2.2.4
Siehe [Abnahme](docs/ABNAHME-0.2.2.4.md). Katze auf der Startseite; keine Datenbankmigration.

### Version 0.2.2.5
Einstellungen → Datensicherung: JSON herunterladen oder nach bestätigter Vorsicherung wiederherstellen. Sicherungen privat aufbewahren. Vor Nutzung mit echten Daten den Rundlauf auf dem iPhone mit Testkarten prüfen. Fotos und separate Spracheingabe sind zurückgestellt.

## Version 0.2.2.6
Vorgänger 0.2.2.5: 10/10 Praxistests bestanden, einschließlich Offline-Test (Nutzerin, 21.12.2026). Katzenauftritt unten rechts oberhalb der Navigation, drei Sekunden; Sicherungsnamen beginnen mit lokalem Datum und Uhrzeit. Schema und Sicherungsformat unverändert. 53 Node-Tests und drei isolierte Layoutprüfungen bestanden; vollständige Browserintegration blockiert. Neue praktische Abnahme: [Checkliste](docs/ABNAHME-0.2.2.6.md). Nächster Schritt 0.3.0 Lernfunktion; Foto- und Spracheingabe zurückgestellt.
