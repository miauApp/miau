## 0.4.0-beta.1 – 22.12.2026

- Dateiübertragung von Fächern und Themen unter Einstellungen. Vorschau und Schutz bestehender Karten bei Änderungen.
- Tests, Grenzen und offene iPhone-Prüfung siehe docs/IMPORT-1.md. Vorgänger 0.3.0-beta.5 ohne vollständige Praxisabnahme.

## 0.3.0-beta.5 – 22.12.2026

- Freiwillige Zusatzrunden mit gemischter Auswahl und Vorrang für reguläre Karten.
- Separate Zusatzbewertungen mit Rücknahme, Lernzeit und Lucys Tagesmarken.
- Prüfungen und offene Geräteabnahme siehe docs/BETA-5.md.

## 0.3.0-beta.4 – 22.12.2026

- Lucy auf der Startseite mit 17 wechselnden Sprüchen. Nullangaben entfallen.
- Kurze Empfehlung, „Los geht’s“ und kompakter Abschluss mit größerer Lucy.
- Unveränderte Lernregeln und Datenspeicherung. Tests und Hinweise in docs/BETA-4.md.

## 0.3.0-beta.3 – 22.12.2026

- Aktive Lernzeit, Empfehlungen nach Thema, freiwillige Pausen und Tagesabschluss.
- Bestehende Katzenanimationen bei Fortschritten und Meilensteinen.
- Offline-Cache und Sicherungsprüfung erweitert. Datenbankschema 2 bleibt erhalten.
- Abnahme und Grenzen in docs/BETA-3.md.

## 0.3.0-beta.2 – 21.12.2026

- Lernansicht gemäß Studie 02 anstelle der Beispielkarte. Getrennte Anzeige neuer Karten und fälliger Wiederholungen.
- Auswahl von Fach, Thema und Rundengröße mit optionalem Fokus auf schwierige Karten.
- Sofortiges Speichern, Rücknahme einschließlich letzter Bewertung, Abbruch und freiwillige Folgerunde.
- Regeln und Sicherungsprüfung um die Rundengröße ergänzt. Datenbankschema 2 bleibt erhalten.
- Neue Module und CSS im Offline-Cache. 71 Node-Tests, Chromium-Integration und Update bestanden. iPhone-Prüfung offen.

## 0.3.0-beta.1 – 21.12.2026

- Lernplanung, zentrale Parameter, lokale Historie und Prüfungstermin als optionaler Eingang.
- Schema und Sicherungsformat 2 mit Übernahme von Version 1. Vor dem Update sichern.
- Offline-Cache erweitert, Browserprüfungen aktualisiert. Details in docs/BETA-1.md.
- Lernansicht weiterhin Demo. Abnahme am echten iPhone offen.

## 0.2.2.6 – 21.12.2026
- Katzenauftritt nach jeder fünften neuen Karte unten rechts, oberhalb der Navigation, unabhängig von Seiten-Scrolling; sichtbarer Viewport berücksichtigt.
- Auftrittsdauer drei Sekunden; Startkatze und Bewegungsdefinitionen unverändert.
- Sicherung und Vorsicherung mit lokalem Datum und Uhrzeit am Anfang; Sekunden und Millisekunden bleiben zur Unterscheidung erhalten.
- Cache und Modulreferenzen aktualisiert; Datenbankschema und Sicherungsformat unverändert.
- Vorgänger 0.2.2.5: 10/10 Praxistests bestanden. 53 Node-Tests und drei isolierte Layoutprüfungen für 0.2.2.6 bestanden; Browserintegration blockiert, iPhone-Abnahme offen.
- Danach 0.3.0 Lernfunktion; Foto- und Spracheingabe zurückgestellt.

## 0.2.2.4 – 19.12.2026
- Freigegebene Katze mit 14 Bewegungen, Ruhephasen, Antippen und 81 Sprüchen integriert.
- Hintergrund und reduzierte Bewegung berücksichtigt; Offline-Cache erweitert.
- 43 Node-Tests und drei bestehende Layoutprüfungen bestanden; HTTP-Integration und iPhone-Abnahme offen.

## 0.2.2.3 – 19.12.2026
- Fachnavigation: hellgrauer Rücksprung und korallfarbener Fachname nebeneinander.
- Fächerübersicht: weiße Kacheln, hellkorallfarbene Symbolflächen, pflaumenfarbene Icons.
- Einzelkarte: verfügbare dynamische Fensterhöhe, interne Scrollfläche, separate Pfeile; Kartenmenü über der Karte.
- Datenmodell, Kartennummerierung und Update-Logik unverändert; Ressourcen und Cache versioniert.
- 41 Node-Tests und drei isolierte Chromium-Layoutprüfungen bestanden. HTTP-Integration blockiert; iPhone und echter Versionswechsel offen.

## 0.2.2.2 – 18.12.2026
- Updateprüfung bei Start, Rückkehr und Online-Verbindung; Hinweis mit Zustimmung, Schutz offener Formulare und vollständiger Cache-Installation.
- Farbige kompakte Fach-/Themenauswahl, Fachansicht und korrekte Mengenangaben.
- Beständige Kartennummern, atomare Migration und dezente Signatur auf beiden Seiten.
- 40 Node-Tests erfolgreich; Browserprüfung durch Umgebung blockiert, iPhone-Abnahme offen.

## 0.2.2.1 – 17.12.2026
- Kompakte Zuordnung, große Einzelkartenansicht, Pfote in aktiver Navigation.
- Leerzeichenmeldung, Verschiebe-Regressionstest und abgewartete Ansichtsaktualisierung.
- Tastaturabhängige Navigation und Scrollen; iPhone-Nachprüfung erforderlich.
- 30 Node-Tests bestanden; Browserprüfung blockiert. Schema unverändert.

## 0.2.2 – 17.12.2026
- Textkarten erstellen, bearbeiten, kopieren, verschieben, löschen und wiederherstellen.
- Variante C, echte Kartenzähler, Kartenlisten und Elternkaskaden.
- Cache aktualisiert, Datenbankschema unverändert.
- 28 Node-Tests bestanden; Browserprüfung blockiert, praktische Abnahme offen.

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

## 0.2.2.5
- Alle 14 Katzenbewegungen per Antippen, ohne direkte Wiederholung.
- Jede fünfte neu erstellte Textkarte: fünf Sekunden Katzenauftritt; Zähler atomar mit Karte gespeichert, beginnt bei null ab diesem Update.
- JSON-Sicherung und atomare Wiederherstellung aller aktuellen Speicher, mit Dateiprüfung und bestätigter Vorsicherung. Keine Schemaänderung.
- Fotos und gesonderte Spracheingabe zurückgestellt. Lernfunktion als nächster Schwerpunkt.
- iPhone-Dateidownload, Wiederherstellung und visuelle Prüfung noch offen; keine automatische Sicherungserinnerung in dieser Version.
