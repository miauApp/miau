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
