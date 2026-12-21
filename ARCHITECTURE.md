# Technische Architektur – miau.

Dokumentationsversion 0.2.0 | 16.12.2026 (Planung, nicht Softwareversion)

Alle folgenden technischen Details sind vorgeschlagene Architekturentscheidungen, keine bereits implementierten Eigenschaften.

## Technologien
HTML, CSS, JavaScript mit ES-Modulen, IndexedDB für lokale Daten, Service Worker für Offline-Ressourcen, Web App Manifest für Installation, SVG/CSS für Animationen. Möglichst keine Laufzeitbibliotheken. Git für Versionsverwaltung; GitHub Pages als vorgeschlagenes statisches Hosting über HTTPS.

## Verantwortlichkeiten
Benutzeroberfläche ruft Anwendungsfunktionen auf; Lernlogik bleibt unabhängig von DOM und Datenbank. Datenzugriffe erfolgen über eine zentrale Datenhaltung. Gestaltung über CSS-Variablen. Keine Speicherung persönlicher Lerndaten im öffentlichen Repository.

## Vorgeschlagene Struktur

```text
miau/
  index.html
  manifest.webmanifest
  service-worker.js
  README.md
  CHANGELOG.md
  css/
    theme.css
    layout.css
    components.css
    animations.css
  js/
    app.js
    ui/
    content/
      messages.js
    database.js
    cards.js
    subjects.js
    topics.js
    learning.js
    exams.js
    statistics.js
    backup.js
    cat.js
  assets/
    icons/
    cat/
  docs/
    REQUIREMENTS.md
    DESIGN.md
    ARCHITECTURE.md
    ROADMAP.md
    DATA_MODEL.md
    LANGUAGE.md
  tests/
    learning.test.js
    backup.test.js
```

## Zentrale Textverwaltung (geplant)
Motivierende Sprüche und Katzenreaktionen werden in `js/content/messages.js` als lokale, nach Situationen gruppierte Texte gepflegt. Englische Bezeichner und deutsche Textinhalte bzw. Kommentare entsprechen den Entwicklungsgrundsätzen.

Die Benutzeroberfläche wählt einen zur jeweiligen Situation passenden Spruch aus. Eine abwechslungsreiche Auswahl soll unmittelbare Wiederholungen möglichst vermeiden. Die Lernlogik liefert lediglich fachliche Ergebnisse und bleibt unabhängig von Textauswahl und Tonalität. Funktionale Beschriftungen, Fehlermeldungen und sicherheitsrelevante Hinweise bleiben eindeutig und werden nicht zufällig variiert.

Die Texte sind Teil der statischen App-Ressourcen und sollen auch offline verfügbar sein. Bei der Implementierung ist die Datei in die Offline-Strategie des Service Workers einzubeziehen. Änderungen an Sprüchen erfordern keine Datenbankmigration und verändern keine Lerndaten. Es sind keine externen Dienste erforderlich.

Automatisierte Tests sollen die Zuordnung zu Situationen, gültige Textauswahl und das Verhalten bei fehlenden Texten prüfen. Die sprachliche Eignung wird zusätzlich manuell geprüft. Diese Erweiterung ist geplant und noch nicht implementiert.

## Datenmodell (Entwurf)
- Fach: stabile ID, Name.
- Thema: stabile ID, Fach-ID, Name.
- Karte: stabile ID, Fach-ID, optionale Thema-ID, Vorder-/Rückseitentext, Bildreferenzen, Erstellungs- und Änderungszeitpunkt.
- Bild: stabile ID, Bilddaten und Medientyp.
- Lernstatus: Karten-ID, Fälligkeit, Intervall und algorithmusspezifische Werte.
- Lernereignis: Karten-ID, Zeitpunkt, Bewertung; Grundlage der Statistik.
- Prüfung: ID, zugeordnete Themen oder Fächer, Datum.
- Einstellungen: Rundenlänge und weitere lokale Präferenzen.

Exaktes Schema und Löschregeln werden vor Implementierung spezifiziert.

## Datensicherheit und Updates
Datenbankschema versionieren und Migrationen testen. App-Cache getrennt von Lerndaten verwalten. Keine Datenbanklöschung beim normalen Update. Import vor dem Schreiben validieren; zusammengehörige Änderungen transaktional ausführen. Sicherungen in dokumentiertem, versioniertem Format inklusive Bildern und Lernstatus. Kartenimport und vollständige Wiederherstellung als getrennte Vorgänge behandeln. Vor destruktiven Aktionen bestätigen lassen.

## Grenzen
Browserdaten können durch Löschen, Geräteverlust oder Speicherbereinigung verloren gehen. Lokale Speicherung ersetzt keine externe Sicherung. Ein Wechsel der Hosting-Origin kann den Zugriff auf bestehende Daten verhindern. Offline-Nutzung setzt erfolgreiches erstmaliges Laden voraus. Diktat über iOS-Tastatur bevorzugt; Offline-Verfügbarkeit hängt von Gerät und Einstellungen ab. Kamera, Dateiauswahl, Installation und Updateverhalten müssen auf iOS geprüft werden. Zuverlässige zeitgesteuerte Erinnerungen sind ohne zusätzliche Infrastruktur nicht garantiert.

## Tests und Wartbarkeit
Reine Lernfunktionen automatisiert testen, Datenbankmigrationen und Import/Export mit Integrationstests prüfen, Oberfläche und PWA auf realem Gerät testen. Englische Bezeichner, deutsche Kommentare zu nicht offensichtlichen Entscheidungen, dokumentierte Schnittstellen. Vollständige zusammengehörige Dateien je Version, Git-Historie und Änderungsprotokoll.

## Konkretisierung Phase 2 (technischer Entwurf)
DATA_MODEL.md definiert die geplanten Speicher und Integritätsregeln. Schreiboperationen ausschließlich über zentrale Datenfunktionen; Sammelaktionen atomar. Bilder als Blob in IndexedDB, keine Base64-Daten im normalen Kartenobjekt. Sicherung als versionierte JSON-Datei mit Base64-Bildern; Größenlimits und iOS-Speicherverhalten vor Freigabe prüfen. Sicherungsdateien enthalten persönliche Daten im Klartext; nicht ins öffentliche Repository laden. Wiederherstellung erst nach validierter Datei, exportierter Vorsicherung und ausdrücklicher Bestätigung; kein vorheriges Leeren außerhalb einer Transaktion. Tests für CRUD, Kopieren, Verschieben, Papierkorb, Suche, Migration und Sicherungs-Rundlauf ergänzen.


## Fortschreibung 0.2.2 – 17.12.2026
0.2.2 ergänzt js/cards.js für transaktionale Kartenoperationen, js/ui/cards-view.js für Formulare und Listen, js/ui/elements.js für gemeinsame DOM-Helfer. Alle Module im Offline-Cache. Datenbank miau, Schema 1 unverändert.

## Ergänzung 0.2.2.2
`js/card-numbers.js` enthält die Nummerierungslogik, `js/updates.js` die Update-Oberfläche. `database.js` zentralisiert Nummernvergabe und Migration innerhalb einer Transaktion. Service Worker lädt alle Shell-Dateien mit cache: reload; versionsgebundene Modul- und CSS-URLs vermeiden Mischstände. Bei jedem Release müssen Versionsparameter, Cache-Name und Assetliste gemeinsam aktualisiert werden. Der vorherige Shell-Cache bleibt als Rückfall erhalten.

## Korrekturstand 0.2.2.3
Reines UI-Update; Datenbankschema, Datenoperationen und Update-Mechanismus unverändert (nur Versionsreferenzen erneuert). Einzelansicht verwendet CSS-Flex/Grid, dynamische Viewport-Einheiten und :has(); moderne Safari-Version erforderlich (ab iOS 15.4). Kartenmenü als überlagerndes, scrollbar begrenztes Menü. Formulare behalten Seiten-Scrolling. 41 Node-Tests und isolierte CSS-Layoutprüfungen bei 320×568, 390×844, 1280×900 bestanden. Vollständige Browserintegration scheitert an ERR_BLOCKED_BY_ADMINISTRATOR bei lokalem HTTP. Praktische iPhone-Abnahme und Aktualisierung 0.2.2.2 → 0.2.2.3 offen. Laut Nutzerin acht von neun praktischen Prüfbereichen des Vorgängers bestanden.

## Ergänzung 0.2.2.4
Katzenlabor 06 integriert: `js/cat-art.js` (SVG), `js/cat-motion.js` (Bewegungen), `js/cat.js` (Lebenszyklus), `js/content/messages.js` (81 Sprüche). Startseite, lokale Ressourcen, keine Datenbankmigration. Abnahme und offene Prüfungen: docs/ABNAHME-0.2.2.4.md.

## Korrektur 0.2.2.6
Katzenauftritt verwendet die sichtbare Viewport-Geometrie und Navigationskante; Listener werden nach drei Sekunden bereinigt. Sicherungsdateinamen werden zentral in backup.js gebildet; Format und Datenbank unverändert.
