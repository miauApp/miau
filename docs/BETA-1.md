# Technische Beta 1 vom 21.12.2026

Basis ist das abgenommene Originalpaket 0.2.2.6. Diese Zwischenversion kann bis zum gemeinsamen Update mit Beta 2 lokal aufbewahrt werden. Eine echte Lernrunde über die Oberfläche ist erst ab Beta 2 vorgesehen. Zeitmessung, Tagesempfehlung und Katzenereignisse folgen mit Beta 3. Die Prüfungsverwaltung folgt separat.

## Daten und Update

Vor dem Update die Sicherung unter 0.2.2.6 herunterladen und aufbewahren. Beim Veröffentlichen dieselbe Adresse verwenden und keine Website-Daten löschen. Datenbank miau bleibt erhalten. Schema 2 ergänzt beim ersten Datenzugriff den Speicher learning mit der Karten-ID als id und chronologischen events. Ohne Eintrag ist die Karte neu. Der letzte Eintrag enthält den aktuellen Lernstand. Frühere Einträge bleiben bei Rückstufungen erhalten. Verschieben und Papierkorb behalten ihn, Kopien starten neu. Endgültiges Löschen entfernt die Historie in derselben Transaktion.

Sicherungen im Format 2 enthalten alle sieben Speicher. Vollständiges Wiederherstellen von Format 1 ersetzt auch die Lernhistorie durch einen leeren Stand. Vorher die Vorsicherung aufbewahren. Format 2 lässt sich in der alten App nicht öffnen. Nach Umstellung auf Schema 2 kann 0.2.2.6 die Datenbank nicht mehr direkt öffnen. Kein einfaches Zurückkopieren der alten App. Importgrenze weiterhin 20 MB, Klartextdateien privat aufbewahren. Mit wachsender Historie sind Größe und Ladezeit erneut zu prüfen.

## Lernlogik und vorläufige Entscheidungen

Die fachliche Grundlage steht in LEARNING_ALGORITHM.md. Alle Startwerte stehen in js/learning/config.js. scheduler.js berechnet aus lokalen Kalendertagen, Bewertungsverlauf und Rundennummer die nächste Auswahl. session.js grenzt aktive Karten ein und schreibt jede Bewertung einzeln. Die letzte bewertete Runde im gewählten Bestand liefert die Punkte. Runden zählen appweit. Zeiten und Prüfungstag werden als Eingaben übergeben. Neue Abstände greifen bei der nächsten Bewertung.

- Nach „Nochmal bitte“ oder „Teils, teils“ startet der nächste Erfolg wieder mit einem Tag. Nach 60 Tagen bleibt es bei 60 Tagen.
- „Teils, teils“ wartet normalerweise eine weitere Runde. Bei maximal zwei verbleibenden Runden oder ohne andere anschließende Karten ist die Karte ab der nächsten Runde verfügbar.
- Neue Karten werden kaufmännisch gerundet, schwierige abgerundet mit mindestens einem Platz bei Bedarf. Gezieltes Üben darf ausschließlich schwierige Karten enthalten. Die Tagespause gilt immer.
- Vor der Prüfung gelten 80 Prozent des regulären Abstands bei 8 bis 14 Tagen, 60 Prozent bei 4 bis 7 Tagen und 35 Prozent bei 2 bis 3 Tagen. Abgerundet auf ganze Tage, mindestens ein Tag nach Erfolg. Am Vortag und Prüfungstag sind Erfolge früherer Tage wieder verfügbar. Der Prüfungstag bleibt freiwillig.
- Die Mindestmenge nutzt die übergebene Schätzung verbleibender Runden. Die automatische Schätzung folgt in Beta 3. Auch die hinterlegten Motivationsschwellen sind noch inaktiv.

## Prüfung

68 Node-Tests bestanden. Für die Entwicklung npm ci und npm test ausführen. fake-indexeddb ist ausschließlich Testwerkzeug. Keine neuen Laufzeitabhängigkeiten. Die Migrationstests prüfen auch den Transaktionsabbruch bei einem simulierten Schreibfehler.

Mit Python, Playwright und Chromium bestanden die Skripte tests/browser_test.py und tests/layout_test.py bei 320 × 568, 390 × 844 und 1280 × 900. tests/update_browser.py benötigt als Argument den Ordner der entpackten 0.2.2.6. Geprüft wurden der echte Versionswechsel in einem temporären Chromium-Profil, die Übernahme einer Testkarte, Offline-Neustart, interne Bewertung, Sicherung und Wiederherstellung.

## Noch auf dem iPhone prüfen

- [ ] Versionsanzeige, Fächer, Themen, Karten, Nummern und Papierkorb nach dem Update prüfen.
- [ ] Testkarte erstellen, verschieben, kopieren und wiederherstellen.
- [ ] Neue Sicherung speichern und mit Testdaten wiederherstellen.
- [ ] App im Flugmodus vollständig schließen, erneut öffnen und Karten aufrufen.
