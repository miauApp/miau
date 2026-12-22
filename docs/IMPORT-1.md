# miau. 0.4.0-beta.1 · Karten per Datei übertragen

## Test am PC und iPhone

1. Vor dem Update auf beiden Geräten eine private Sicherung speichern. Beim Update das entpackte App-Paket wie gewohnt hochladen. JSON-Dateien privat behalten.
2. Version und vorhandene Karten prüfen. Auf dem PC unter Einstellungen → Karten übertragen → Exportieren ein Fach oder ein Thema wählen. „Karten exportieren“ antippen.
3. Die Datei miau-Karten-…json privat übertragen und auf dem iPhone in „Dateien“ speichern. Für einen Offline-Test die Datei vollständig herunterladen und die neue App einmal online öffnen.
4. Unter Einstellungen → Karten übertragen → Importieren die Datei auswählen. Frage antippen, um die Antwort zu sehen. Abbrechen und prüfen, dass nichts hinzugekommen ist.
5. Erneut auswählen und die neuen Karten importieren. Fach, Themen, Karten, Lernstand und Neustart im Flugmodus prüfen.
6. Dieselbe Datei nochmals auswählen. Es sollten keine neuen Karten angeboten werden.
7. Am PC eine bereits übertragene Frage bearbeiten und eine neue Karte hinzufügen. Neu exportieren und auf dem iPhone auswählen. Die bearbeitete Karte muss als abweichend erscheinen. Nur die neue Karte darf hinzukommen.

## Regeln und Grenzen

Ein Paket umfasst ein Fach mit aktiven Textkarten. Leere Themen, Lernstände, Papierkorb und Einstellungen bleiben zurück. Gleichnamige aktive Fächer und Themen werden unabhängig von Großschreibung zusammengeführt. Neue Karten erhalten lokale IDs und Nummern. Die Herkunftskennung importId bleibt bei Bearbeitungen und in Sicherungen erhalten. Kopien erhalten eine eigene Herkunft.

Eine bekannte Herkunft mit geänderten Texten gilt als abweichend. Ohne bekannte Herkunft zählt innerhalb desselben Themas auch eine identische Frage mit anderer Antwort als abweichend. Doppelte und abweichende Einträge werden übersprungen. Nur eine Änderung der Zuordnung verschiebt keine lokale Karte. Karten im Papierkorb nehmen am Vergleich nicht teil. Ein erneuter Import kann sie als neue Karte anlegen. Ohne Herkunftskennung kann eine geänderte Frage als neu gelten.

Beim Bestätigen wird die Vorschau erneut geprüft. Alle neuen Daten werden gemeinsam in einer Transaktion gespeichert. Format und Datenbankversion der vollständigen Sicherung bleiben unverändert. Die Wiederherstellung ersetzt den gesamten Bestand und ist für den Kartentransfer ungeeignet.

## Beispiel für selbst erstellte Pakete

UTF-8, JSON, höchstens 20 MB. Für Karten ohne Thema topic auf null setzen. Die optionale sourceId muss pro Karte dauerhaft eindeutig bleiben. Für das Standardsymbol book verwenden.

```json
{"format":"miau-cards","version":1,"subject":"Biologie","icon":"leaf","cards":[
  {"topic":"Vögel","frontText":"Was schützt vor Wärmeverlust?","backText":"Die isolierende Luft zwischen den Daunen."}
]}
```

## Prüfung

92 automatisierte Node-Tests bestanden. Chromium prüfte das Update von 0.3.0-beta.5 mit Lernstand und Offline-Neustart sowie Export und Import zwischen getrennten Profilen, Abbruch, erneutes Öffnen und Dubletten. Die mobile Ansicht wurde für den Import bei 320 × 568 Pixeln geprüft. Safari und echtes iPhone sind offen. Die Vorgängerversion wurde im Praxistest für Abschnitte 1 bis 3 bestätigt. Die Abschnitte 4 bis 8 sind noch nicht vollständig geprüft. QR-Code ist zurückgestellt.
