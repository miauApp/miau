# miau. 0.3.0-beta.2 · 21.12.2026

## Update

1. In der bisherigen App eine Sicherung erstellen und prüfen, ob die JSON-Datei gespeichert wurde. Sie enthält private Daten und gehört nicht zu GitHub.
2. ZIP entpacken und den gesamten Inhalt im bisherigen GitHub-Projekt hochladen. Die index.html bleibt an ihrem bisherigen Ort.
3. App online öffnen, andere App-Fenster schließen, „Jetzt aktualisieren“ wählen und oben die Versionsnummer prüfen.
4. Vorhandene Fächer, Themen, Karten, Nummern und Papierkorb kontrollieren.

Das direkte Update von 0.2.2.6 ist vorgesehen. Beta 1 kann übersprungen werden. Keine App löschen und keine Websitedaten leeren. Schema 2 ergänzt beim ersten Zugriff die Historie. Die alte App kann dieses Schema nicht öffnen. Sicherungen aus 0.2.2.6 und Beta 1 bleiben lesbar. Das Zurückspielen einer Sicherung ersetzt alle aktuellen Daten einschließlich des Lernstands. Neue Sicherungen mit gespeicherter Rundengröße benötigen mindestens Beta 2.

## Kurzer Praxistest am iPhone

Für die ersten Runden am besten ein eigenes Testthema mit vier Karten anlegen, darunter eine lange Antwort. Bewertungen werden sofort gespeichert.

- [ ] Auf Start stimmen neue Karten und fällige Wiederholungen.
- [ ] Unter „Lernrunde auswählen“ Fach, Thema und 3 Karten wählen. Auch 5, 10, 15 und 20 stehen zur Wahl.
- [ ] Die Frage ist mittig. Nach Antippen steht sie oben, darunter die Antwort. Lange Texte scrollen innerhalb der Karte. Die drei Bewertungen bleiben sichtbar.
- [ ] „Nochmal bitte“, „Teils, teils“ und „Kann ich!“ ausprobieren. Jede Karte erscheint maximal einmal pro Runde.
- [ ] Die vorige Bewertung zurücknehmen und anders bewerten. Dasselbe im Abschlussfenster mit der letzten Karte prüfen.
- [ ] Nach drei Bewertungen endet die Runde. Eine weitere startet nur auf Wunsch. Ohne verfügbare Karte entfällt die Schaltfläche.
- [ ] „Beenden“ ausprobieren. „Weiterlernen“ führt zur gleichen Karte zurück. „Zur Auswahl“ erhält die bisherigen Bewertungen.
- [ ] App im Flugmodus vollständig schließen, öffnen und eine Runde mit den verbleibenden Karten starten. Die gewählte Rundengröße bleibt erhalten.
- [ ] Sicherung erstellen. Mit Testdaten die Wiederherstellung einschließlich Lernfortschritt prüfen.

## Verhalten und Grenzen

Die Startseite zählt aktuell verfügbare Wiederholungen und neue Karten getrennt. Das Rundenlimit und die Begrenzung schwieriger Karten können die tatsächliche Runde verkürzen. „Alle Themen“ umfasst auch Karten ohne Thema. Die gezielte Auswahl berücksichtigt aktuell schwierige Karten und respektiert die Tagespause. Nach drei Fehlversuchen am selben Tag ist die betreffende Karte erst ab dem nächsten lokalen Kalendertag wieder verfügbar.

Bei einem Neustart bleiben bereits gespeicherte Bewertungen erhalten. Die offene Runde selbst und der Zugriff auf „Bewertung zurücknehmen“ enden beim Verlassen der Runde. Die nächste Auswahl wird neu berechnet. Bei parallel geöffneten Fenstern können veraltete Runden abgewiesen werden. Für den Test nur ein Fenster verwenden.

Zeitmessung, Tagesempfehlungen, Pausenhinweise und die neuen Katzenreaktionen folgen in Beta 3. Bisherige Katzenfunktionen bleiben erhalten. Die Prüfungsverwaltung ist separat geplant. Die vorläufigen Algorithmuswerte aus Beta 1 gelten weiterhin.

## Technische Prüfung

71 Node-Tests bestanden. Chromium prüfte Navigation, Kartenverwaltung, Lernrunde, Rücknahme, freiwillige Folgerunde, lange Antworten, Offline-Neustart und Bedienung bei 320 × 568, 390 × 844 und 1280 × 900. Der direkte Wechsel von 0.2.2.6 mit einer Testkarte, Offline-Zugriff, Bewertung, Sicherung und Wiederherstellung wurde zusätzlich in einem temporären Chromium-Profil geprüft. Safari und ein echtes iPhone stehen noch aus.
