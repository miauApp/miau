# Entwicklungsplan – miau.

Dokumentationsversion 0.2.0 | 16.12.2026 (Planung, nicht Softwareversion)

## Meilensteine (Vorschlag)

| Phase | Ergebnis | Prüfung |
|---|---|---|
| 0 | Anforderungen, Design und Architektur abstimmen | Nutzerin bestätigt Dokumentation |
| 1 | Grundgerüst, Navigation, Farbschema, PWA-Basis | Ansichten am PC und iPhone erreichbar |
| 2 | Fächer, Themen, Karten, Fotos, Suche, Schnellerfassung; lokale Speicherung | Erstellen, Ändern, Löschen, Neustart; erste Sicherungsmöglichkeit |
| 3 | Lernrunden, Bewertungen, Wiederholungsalgorithmus | Automatisierte Intervalltests und praktische Lernrunde |
| 4 | Klassenarbeitsmodus, Statistik, Prüfung freiwilliger Erinnerungen | Termin- und Fortschrittsberechnungen |
| 5 | Vollständiger Import/Export, Wiederherstellung, Offline- und Migrationstests | Sicherungs-Rundlauf und Update ohne Datenverlust |
| 6 | Katzenanimationen, Bedienkomfort, Barrierearmut | Sichtprüfung, Touch-Bedienung, reduzierte Bewegung |
| 7 | Veröffentlichung und Installation | Test auf echtem iPhone, dokumentierte Einschränkungen |

Datensicherheit wird bereits ab Phase 2 berücksichtigt, nicht erst in Phase 5. Vor Nutzung mit echten Lerndaten muss eine funktionierende Sicherung vorhanden sein.

## Zusammenarbeit
ChatGPT erstellt vollständige Projektdateien, Dokumentation und ausführbare Tests, soweit die Umgebung dies erlaubt. Die Nutzerin prüft Gestaltung und Bedienung und übernimmt Einrichtung des Hostings sowie Tests auf dem iPhone. GitHub Pages und Repository sind laut Nutzerin eingerichtet.

## Versionsführung
App 0.1.0 veröffentlicht; Dokumentationsstand 0.2.0 separat. Änderungen und bekannte Fehler im CHANGELOG.md festhalten. Keine grundlegenden Funktions- oder Designänderungen ohne Abstimmung.

## Phase 2 – geplante Teilversionen
| Version | Umfang | Abnahme |
|---|---|---|
| 0.2.0 | Datenbank, Fächer, Symbole | Anlegen, Umbenennen, Papierkorb, Neustart |
| 0.2.1 | Themen | Zuordnung, Verschieben, beide Löschvarianten |
| 0.2.2 | Textkarten | Erstellen, Bearbeiten, Kopieren, Verschieben, Papierkorb |
| 0.2.3 | Fotos | Kamera/Galerie, Neustart, Kopieren, Löschen |
| 0.2.4 | Suche, Schnellerfassung, Mehrfachauswahl | Suchbereiche, Sammelaktionen, letzte Zuordnung |
| 0.2.5 | Sicherung, Wiederherstellung, Erinnerung | Rundlauf, fehlerhafte Datei, Vorsicherung |
| 0.2.6 | Abschlussprüfung | Offline, Update, Migration, iPhone, Datenintegrität |

Bis zur erfolgreichen Sicherungsprüfung ausschließlich Testdaten. Phase 5 vertieft Import und Regressionstests; vollständige Sicherung bereits in Phase 2. Phase 1: erneuter iPhone-Test positiv gemeldet; Offline-Kaltstart ausdrücklich bestätigen, ggf. 0.1.1 für Korrekturen. Vor Implementierung tatsächlichen Repository-Stand prüfen.


## Fortschreibung 0.2.2 – 17.12.2026
0.2.1 am 17.12.2026 laut Nutzerin vollständig abgenommen (16/16 praktische Tests, iPhone, offline). 0.2.2 implementiert, automatisierte Logiktests bestanden, praktische Abnahme offen. Nächster Meilenstein nach Abnahme: 0.2.3 Fotos.

Korrekturstand 0.2.2.2 vor 0.2.3: Update, Nummerierung, Design und iPhone-Abnahme. Fotofunktion unverändert ausstehend.

## Korrekturstand 0.2.2.3
Reines UI-Update; Datenbankschema, Datenoperationen und Update-Mechanismus unverändert (nur Versionsreferenzen erneuert). Einzelansicht verwendet CSS-Flex/Grid, dynamische Viewport-Einheiten und :has(); moderne Safari-Version erforderlich (ab iOS 15.4). Kartenmenü als überlagerndes, scrollbar begrenztes Menü. Formulare behalten Seiten-Scrolling. 41 Node-Tests und isolierte CSS-Layoutprüfungen bei 320×568, 390×844, 1280×900 bestanden. Vollständige Browserintegration scheitert an ERR_BLOCKED_BY_ADMINISTRATOR bei lokalem HTTP. Praktische iPhone-Abnahme und Aktualisierung 0.2.2.2 → 0.2.2.3 offen. Laut Nutzerin acht von neun praktischen Prüfbereichen des Vorgängers bestanden.

## Ergänzung 0.2.2.4
Katzenlabor 06 integriert: `js/cat-art.js` (SVG), `js/cat-motion.js` (Bewegungen), `js/cat.js` (Lebenszyklus), `js/content/messages.js` (81 Sprüche). Startseite, lokale Ressourcen, keine Datenbankmigration. Abnahme und offene Prüfungen: docs/ABNAHME-0.2.2.4.md.

## Aktualisierung 0.2.2.5
0.2.2.5: Katzenanpassungen und Sicherung/Wiederherstellung für Textkarten. Danach 0.3 Lernfunktion, 0.4 Klassenarbeiten, 0.5 Statistik, 0.6 Kartenimport, 1.0 Alltagsversion. Fotos, gesonderte Spracheingabe, erweiterte Suche, Sammelbearbeitung und Erinnerungen zurückgestellt.

## Aktualisierung 0.2.2.6 – 21.12.2026
0.2.2.5: 10/10 Praxistests bestanden. 0.2.2.6: Katzenposition, Dauer, Sicherungsnamen; praktische Abschlussprüfung offen. Anschließend 0.3.0 mit Lernfunktion. Foto- und gesonderte Spracheingabe vorerst zurückgestellt.
