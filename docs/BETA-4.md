# miau. 0.3.0-beta.4 · 22.12.2026

## Update von Beta 3

1. Auf jedem genutzten Gerät eine aktuelle Sicherung erstellen und privat aufbewahren.
2. ZIP entpacken und den Inhalt im bisherigen GitHub-Projekt hochladen. Die index.html bleibt an ihrem bisherigen Ort. Die Sicherungen gehören nicht ins Projekt.
3. App auf jedem Gerät online öffnen, weitere App-Fenster schließen und „Jetzt aktualisieren“ wählen. Keine Neuinstallation und kein Import erforderlich.

## Kurzer Praxistest

- [ ] Beta 4 wird angezeigt. Karten und Lernstand sind da.
- [ ] Auf Start steht die Anzahl der Karten zum Wiederholen groß über einem Lucy-Spruch. Neue Karten stehen separat darunter. Sind nur neue Karten vorhanden, stehen sie oben.
- [ ] „Lernrunde auswählen“ öffnet die Auswahl. „Los geht’s“ startet die Runde.
- [ ] Der Abschluss zeigt die geübten Karten und bei weiterer Empfehlung eine kurze Frage. Beim nächsten Meilenstein steht die Zahl bei Lucy.
- [ ] App im Flugmodus neu öffnen und eine Karte üben.

## Umsetzung und Grenzen

Die Empfehlung nennt die Runden für die aktuelle Einheit. Tagesbudget und Pausenregeln aus Beta 3 gelten weiter. Meilensteine zählen Bewertungen einschließlich Wiederholungen. Bei mehreren Anlässen gelten die bisherigen Prioritäten. Die 17 Texte stehen in js/content/messages.js. Der letzte Spruch bleibt nach Möglichkeit für die aktuelle Browsersitzung gespeichert. Direkte Reaktionen bleiben unverändert.

Lucy wächst im Abschluss von 86 auf 112 Pixel und in der kompakten Ansicht von 64 auf 83 Pixel. Der Dialog bleibt bei großer Systemschrift scrollbar. Datenbank, Sicherungsformat und Lernalgorithmus sind unverändert.

81 Node-Tests bestanden. Chromium prüfte Update von Beta 3 mit Lernstand, Sicherungsrundlauf und Offline-Neustart. tests/lucy_browser.py prüft zehn Bewertungen, Startseite, Auswahl, Text und Dialoggröße bei 320 × 568, 390 × 844 und 1280 × 900. Safari und echte Geräte sind noch offen.
