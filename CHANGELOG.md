# Änderungen
## 0.1.0 – 09.12.2026
- Phase 1: Grundgerüst, fünf Ansichten, Hash-Navigation, Farbpalette, vorläufige Katze und App-Icons.
- Beispielkarte umdrehbar; nicht verfügbare Funktionen gekennzeichnet.
- Manifest, versionierter App-Cache, drei bestandene Navigationstests.
- Bekannte Einschränkungen: Browserprüfung durch Umgebungsrichtlinie blockiert, iPhone und Offline nicht bestätigt, keine Speicherung, keine echte Lernlogik. Details in docs/IMPLEMENTATION.md.

## 0.2.0 – 16.12.2026 (Testversion)
- IndexedDB-Schema 1, Fächer mit Symbolen, Bearbeiten, Papierkorb und Wiederherstellung.
- Einstellungen über Zahnrad; Cache-Version aktualisiert.
- Sechs zusätzliche Logiktests; Browserprüfung noch offen.

## 0.2.1 – Themenverwaltung
- Themen anlegen, bearbeiten, verschieben, löschen und wiederherstellen; Fachansicht mit Alle Karten und Ohne Thema.
- Navigation Fächer, Klassenarbeiten am Ende der Startseite.
- Datenbankversion bleibt 1; vorhandene Stores werden weiterverwendet. Fachlöschung blendet Themen aus, endgültige Fachlöschung entfernt auch separat gelöschte Themen nach Bestätigung.
- 16 Node-Tests bestanden; Browserprüfung durch Administratorrichtlinie blockiert. iPhone, Update und Offline praktisch prüfen.
- Kartenansichten noch Platzhalter; Löschvarianten für Themen mit Karten folgen mit Kartenverwaltung. Nur Testdaten.
