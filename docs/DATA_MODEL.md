# Datenmodell – miau.
Dokumentationsversion 0.2.0 | 16.12.2026 (Planung, nicht Softwareversion)
## Geplantes IndexedDB-Schema
Technischer Entwurf, noch nicht implementiert. Datenbankname und Ausgangsschema mit Repository abgleichen. Schema-Version unabhängig von App-Version; erste neue Datenbank Version 1, falls noch keine existiert. IDs als UUID, Zeitpunkte ISO-8601 UTC, optionale Referenzen null.

| Store | Schlüssel und Felder | Indizes (Vorschlag) |
|---|---|---|
| subjects | id, name, icon, createdAt, updatedAt | name |
| topics | id, subjectId, name, createdAt, updatedAt | subjectId |
| cards | id, subjectId, topicId, frontText, backText, frontImageId, backImageId, createdAt, updatedAt | subjectId, topicId |
| images | id, blob, mimeType | — |
| trash | id, rootType, rootId, deletedAt, affectedIds, previousAssignments | rootId |
| learningStates (Phase 3) | cardId, dueAt, interval, algorithmVersion, algorithmData | dueAt |
| learningEvents (Phase 3) | id, cardId, occurredAt, rating | cardId, occurredAt |
| exams (Phase 4) | id, subjectIds, topicIds, date | date |
| settings | key, value | — |

## Integrität und Lebenszyklus
- Jede Karte gehört genau einem existierenden Fach; Thema optional und muss zum selben Fach gehören. Keine tiefere Hierarchie. IDs bleiben beim Verschieben erhalten.
- Vorschlag: Namen trimmen, leere Namen ablehnen, gleichnamige aktive Fächer bzw. Themen im selben Fach verhindern; Konflikte bei Wiederherstellung ausdrücklich lösen.
- Vorschlag: jede Kartenseite enthält Text oder ein Bild. Bilder unveränderlich speichern; Kopien dürfen dieselbe Bild-ID referenzieren. Bildersatz erzeugt neue ID. Erst endgültig unreferenzierte Bilder entfernen, auch Papierkorb berücksichtigen.
- Kopieren erzeugt neue Karten-ID und Zeitpunkte, keine Lernhistorie. Verschieben eines Themas aktualisiert alle zugehörigen Karten atomar, einschließlich relevanter Papierkorbreferenzen.
- Papierkorb als logische Löschung: betroffene Datensätze bleiben erhalten, aktive Abfragen schließen sie aus. Fachlöschung umfasst aktive Themen/Karten; Thema entweder samt Karten löschen oder Karten ohne Thema behalten. Bereits separat gelöschte Inhalte bleiben separat gelöscht. Wiederherstellung prüft Eltern und Konflikte; fehlendes Ziel ausdrücklich wählen, keine stillen Überschreibungen. Bei Themenlöschung ohne Karten bleiben Karten bei Wiederherstellung standardmäßig ohne Thema (Vorschlag).
- Endgültiges Löschen entfernt betroffene Daten und zugehörige Lernhistorie atomar; Prüfungsreferenzen bereinigen. Keine automatische Leerung.

## Sicherung und Migration
JSON-Hülle: format (miau-backup), formatVersion, schemaVersion, exportedAt, data (alle fachlichen Stores, Bilder mit MIME und Base64 statt Blob). Unbekannte zukünftige Versionen ablehnen. Pflichtfelder, Typen, IDs, Referenzen, Bilddaten und Größen vor Schreiben prüfen. Keine Ausführung importierter Inhalte; Text als Text rendern. Vollständiges Ersetzen in einer Transaktion über alle betroffenen Stores, nach Vorsicherung und Bestätigung. Fehler führen zum Abbruch ohne Teilbestand. Export konsistent aus einer Lesetransaktion. Sicherungsstatus lokal separat führen (letzter bestätigter Export, Datenrevision); Export nicht als erfolgreich melden, wenn Dateispeicherung nicht bestätigt werden kann. Erinnerung nach 14 Tagen bei Änderungen; erster Erinnerungszeitpunkt ab erster Änderung als Vorschlag. Migrationen schrittweise und transaktional, niemals Datenbank zur Fehlerbehebung automatisch löschen.

## Prüfungen und offene technische Details
CRUD, optionale Themen, Kopieren ohne Historie, Verschieben mit Historie, Sammelaktionen, Papierkorb-Kaskaden und Konflikte, Bildreferenzen, Backup-Rundlauf, beschädigte Dateien, Transaktionsabbruch, Migration und Offline-Neustart. Bildgrößen, Kompression, Speichergrenzen, konkrete Konfliktdialoge und spätere Lernalgorithmusfelder noch festlegen. Kein echter Gerätetest oder Code in diesem Dokument.


## Fortschreibung 0.2.2 – 17.12.2026
Textkarten nutzen vorhandenen cards-Store; beide Texte nach Trimmen nicht leer, Bildreferenzen null. Logische Löschung über Papierkorbeintrag oder gelöschte Eltern. Themenverschiebung und Wiederherstellung aktualisieren zugehörige Karten atomar. Bei Themenlöschung mit Behalten wird topicId null, auch für separat gelöschte Karten. Endgültige Elternlöschung entfernt zugehörige Karten und Papierkorbeinträge.

## Ergänzung 0.2.2.2
Karten erhalten `number` (positive Ganzzahl). Nummernkreis: Themen-ID, sonst Fach-ID. `settings` speichert je Kreis den höchsten vergebenen Wert unter `card-number:topic:<id>` bzw. `card-number:subject:<id>`. Bestehende Karten einschließlich Papierkorb werden bei der ersten Datentransaktion chronologisch nach createdAt, bei Gleichstand nach ID nummeriert. Migration, Zähler und Kartenänderungen laufen in derselben IndexedDB-Transaktion; keine Löschung und keine neue Object Store-Struktur (Schema bleibt 1). Kopieren und Wechsel des Nummernkreises vergeben neue Nummern, Bearbeiten und Wiederherstellen im selben Kreis behalten sie. Verschieben eines gesamten Themas behält dessen Nummernkreis. Zähler bleiben nach endgültiger Löschung erhalten. Künftige Sicherungen müssen settings einschließen.

## Stand 0.3.0-beta.1
Die konkrete Speicherung in docs/BETA-1.md hat Vorrang vor den früheren Entwürfen. Lernzustand und Ereignisse liegen gemeinsam im Speicher learning.

## Beta 2
Die Einstellung round-size wird beim Rundenstart im Speicher settings abgelegt und mit Format 2 gesichert. Zulässig sind die in rules.sizes aufgeführten Werte. Fehlt der Eintrag, gilt rules.defaultSize. Der Lernstand bleibt beim Verschieben erhalten und wird bei einer Kopie nicht übernommen.
