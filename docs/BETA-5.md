# miau. 0.3.0-beta.5 · 22.12.2026

## Update und Test auf dem iPhone

1. Vor dem Update auf jedem Gerät eine private JSON-Sicherung speichern. Nur das entpackte App-Paket ins bisherige GitHub-Projekt hochladen.
2. Andere App-Fenster schließen, online aktualisieren und Version, vorhandene Karten und Lernstand prüfen. Keine Sicherung für das normale Update einlesen.
3. In einem Testfach fünf neue Karten mit „Kann ich!“ bewerten. Im Abschluss muss „Weiter geht’s!“ erscheinen. Die Runde startet erst beim Antippen.
4. Eine Zusatzbewertung zurücknehmen, erneut bewerten und die Runde abschließen. Auch die letzte Bewertung lässt sich zurücknehmen. Anschließend die Auswahl verlassen und später erneut öffnen.
5. In einem anderen Testfach eine einzelne Karte dreimal regulär mit „Nochmal bitte“ bewerten. Bis morgen darf keine weitere Runde dafür angeboten werden.
6. Im Flugmodus neu öffnen und die Zusatzrunde im ersten Fach wiederholen. Auf abgeschnittene Texte, erreichbare Buttons und Pausenhinweise achten. Wiederherstellung nur mit getrennten Testdaten prüfen, da sie den Bestand ersetzt.

## Umsetzung

Die aktuelle Auswahl einschließlich Fokus bleibt bestehen. Neue und fällige Karten haben vor jeder Runde Vorrang. Sind keine verfügbar, ist freiwilliges Üben auch nach erneutem Öffnen der Auswahl möglich. Der Startwert für unsichere Karten beträgt 60 Prozent, bei fünf Karten also drei. Fehlende Plätze übernimmt die andere Gruppe. Innerhalb der Gruppen wechseln die Karten. Eine unsichere Zusatzantwort kann die nächste Zusatzmischung beeinflussen.

In Schema 2 enthält ein Lerneintrag optional die separate Liste practice. Negative Rundennummern trennen sie von events. Reguläre Stufen, Fehlversuche, Tagespausen und Fälligkeiten werden ausschließlich aus events ermittelt. Zusatzfehler lösen keine neue Tagespause aus. Regelmäßig gesperrte Karten bleiben ausgeschlossen. Zeit, Tagesmarken und Lucys bisherige Auftrittspausen berücksichtigen beide Listen. Gleichzeitige Anlässe bleiben gebündelt. Die Sicherung enthält beide Listen. Zum Einlesen neuer Sicherungen Beta 5 oder neuer verwenden.

## Prüfung und Grenzen

88 Node-Tests bestanden. Chromium prüfte Update von Beta 4 mit Lernstand, Sicherungsrundlauf, Zusatzbewertung, Rücknahme und Offline-Neustart. Der Wechsel zur Zusatzrunde wurde mit 320 × 568, 390 × 844 und 1280 × 900 Pixeln geprüft. Für die Wiederholung der Tests npm ci und npm test ausführen. Die Playwright-Tests tests/update_browser.py (mit Pfad zur entpackten Beta 4) und tests/lucy_browser.py benötigen Chromium.

Safari und echtes iPhone offen. Offene Runden werden nach Neustart neu geplant. Jede Zusatzbewertung erhöht wie eine reguläre Bewertung den lokalen Speicherbedarf.
