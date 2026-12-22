# miau. 0.3.0-beta.3 · 22.12.2026

## Update von Beta 2

1. Sicherung erstellen und privat aufbewahren. Die JSON-Datei gehört nicht zu GitHub.
2. ZIP entpacken. Den gesamten Inhalt wie bisher ins gleiche GitHub-Projekt hochladen. Die index.html bleibt am selben Ort.
3. App online öffnen, weitere Fenster der App schließen und „Jetzt aktualisieren“ wählen. Keine App löschen und keine Websitedaten leeren.

## Kurzer Test auf dem iPhone

- [ ] Oben steht 0.3.0-beta.3. Fächer, Karten und Lernstand sind vorhanden.
- [ ] Bei einer Auswahl mit verfügbaren Karten erscheint eine Empfehlung in Runden.
- [ ] Eine Runde abschließen, letzte Bewertung korrigieren und freiwillig weiterlernen.
- [ ] Im Flugmodus neu öffnen und eine Karte bewerten.

## Beim normalen Lernen beobachten

- [ ] Beim Wechsel in eine andere App läuft die Lernzeit nicht weiter.
- [ ] Nach etwa zehn aktiven Minuten gibt es am Rundenende ein Pausenangebot. „Pause machen“ führt zur Auswahl zurück.
- [ ] Nach rund 30 aktiven Minuten über alle Fächer erscheint einmal der Tagesabschluss. Freiwilliges Weiterlernen bleibt bei verfügbaren Karten möglich.
- [ ] Die Katze erscheint gelegentlich im Abschlussfenster. Sie verdeckt keine Schaltfläche.

## Grenzen

Das Tempo startet bei 30 Sekunden pro Karte. Die Empfehlung ist eine Schätzung für die gewählte Auswahl. Bei wenigen Karten kann das Lernen viel früher enden. Bei langen Runden kommen Hinweise erst nach der letzten Karte. Kein Countdown. Prüfungstermine folgen separat.

Messbar ist nur die Zeit bis zur Bewertung. Nach zwei Minuten ohne Eingabe stoppt die Messung bis zur nächsten Interaktion. Eine abgelegte, sichtbare Karte kann daher bis zu zwei Minuten mitzählen. Eine Bewertung gehört zum lokalen Tag ihres Abschlusses. Die offene Runde überlebt keinen Neustart. Endgültiges Löschen einer Karte entfernt auch deren Zeitbeiträge und Ereignisse.

79 automatisierte Tests bestanden. Chromium prüfte den direkten Wechsel von Beta 2 mit vorhandener Bewertung, Sicherung, Wiederherstellung, Offline-Neustart und Bedienung in drei Fenstergrößen. Für die Hinweise wurden im Browser die Zeitschwellen vorübergehend verkürzt. Ein echtes iPhone und Safari sind noch offen.
