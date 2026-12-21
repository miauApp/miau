# Design – miau.

Dokumentationsversion 0.2.0 | 16.12.2026 (Planung, nicht Softwareversion)

## Vereinbarte Richtung
Nordisch, modern, minimalistisch, jugendlich, nicht kindlich. Klassische Karteikarten, große Bedienelemente, wenige Menüebenen. Schwarze Katze als animierter Lernbegleiter.

## Farbpalette

| Farbe | Hex | Status / Verwendung |
|---|---|---|
| Nebelgrau | #F2F3F5 | Gewählt; Hintergrund |
| Pflaume | #79536E | Gewählt; Hauptaktionen und Navigation |
| Koralle | #E77E83 | Gewählt; kontrastierende Highlights |
| Weiß | #FFFFFF | Ergänzung aus Entwurf; Karten |
| Anthrazit | #263342 | Ergänzung aus Entwurf; Text |
| Schiefergrau | #697584 | Ergänzung aus Entwurf; sekundärer Text |
| Helle Pflaume | #EEE7EC | Ergänzung aus Entwurf; dezente Flächen |
| Helle Koralle | #F9DFE0 | Ergänzung aus Entwurf; Prüfungshinweise |

Koralle dient positiven und neutralen Akzenten, etwa Fortschritt, Prüfungshinweisen, dem Punkt im Schriftzug und Katzendetails. Fehler erhalten eine eigene semantische Kennzeichnung. Kontraste müssen vor Freigabe geprüft werden; Farbe allein darf keine Bedeutung vermitteln.

## Vorgesehene Ansichten
- Start: fällige Karten, Lernrunde, Prüfungshinweise, Fächerübersicht, Schnellzugriff zur Kartenerstellung.
- Karten: Fächer, Themen, Suche, Bearbeitung.
- Erstellen: Fach und Thema, Vorder- und Rückseite mit Text und Fotos; Speichern und nächste Karte oder Speichern und fertig.
- Statistik: Fortschritt nach Fach/Thema und Wochenaktivität.
- Lernen: eine Karte im Fokus, Antippen zum Umdrehen, Bewertung nach Aufdecken, Rundenabschluss.

## Katze
Schwarze Katze; bisheriger Entwurf mit großen Augen und pflaumenfarbenem Halsband. Dezente Animationen wie Blinzeln, Strecken, Freude und Schlafen sind vorgesehen. Keine Schuldzuweisungen bei Lernpausen, kein Ton. Reaktion auf Antippen mit kleinen Herzchen als Entwurfsidee.

## Sprache und Tonalität
miau. spricht Jugendliche direkt, locker, humorvoll und auf Augenhöhe an.

- Gezielter Einsatz von Jugendsprache, auch bewusst übertrieben, selbstironisch und gelegentlich cringe.
- Besonders bei Motivation, Lernabschlüssen, Erfolgen und Reaktionen der Katze; nicht durchgehend.
- Navigation, Einstellungen, Lerninhalte und funktionale Hinweise bleiben klar und verständlich.
- Abwechslungsreiche Sprüche, trockener Humor und gelegentliche freche Kommentare sind erwünscht.
- Keine Beschämung, kein Leistungsdruck und keine Schuldzuweisungen bei Fehlern oder Lernpausen. Humor richtet sich nicht gegen die lernende Person.
- Die Katze entwickelt eine eigene, leicht freche Persönlichkeit und darf sich selbst für ausgesprochen cool halten.

Verbindliche Spruchsammlung: LANGUAGE.md. Häufigkeit und Animationen noch abzustimmen.

## Noch offen
Exakte Katzengrafik als verbindliches Asset, App-Symbol, Schriftfamilie, Maße, Abstände und finale Animationen. Die bisherigen Chat-Vorschauen sind Entwürfe, keine fertigen App-Dateien. Vorschlag: Systemschrift, Unterstützung reduzierter Bewegung, ausreichend große Touch-Ziele und zugängliche Beschriftungen.

## Beschlossene Bedienung Phase 2
- Luftige Fächerliste (Variante A): weiße abgerundete Zeilen, individuell wählbares pflaumenfarbenes Symbol auf heller Pflaume, Name, Anzahl und Drei-Punkte-Menü.
- Themen optional; Auswahl „Ohne Thema“, kein künstliches Allgemein-Thema.
- Kartenübersicht A: Vorderseite, kleines Vorschaubild bei Fotos, keine Antwortvorschau; Antippen öffnet Karte.
- Drei-Punkte-Menü: Bearbeiten, Kopieren, Verschieben, In den Papierkorb. „Auswählen“ aktiviert Checkboxen, Anzahl, Alle auswählen und Sammelaktionen.
- Erstellen: Fach und optionales Thema, Vorder-/Rückseite untereinander, einfacher Text, je maximal ein Foto (Kamera/Galerie), Speichern & nächste Karte / Speichern & fertig. Letzte Zuordnung bleibt erhalten.
- Schwarze Katzenpfote bedeutet „ausgewählt“; zunächst oberhalb des aktiven Navigationssymbols. Standard-Mauszeiger bleiben erhalten.
- Papierkorb zentral in Einstellungen; Wiederherstellen und endgültig löschen klar unterscheiden.
- Suche global oder innerhalb des Fachs/Themas.
- Einstellungsentwurf: Sicherung erstellen/wiederherstellen, Papierkorb, Speicherplatz, Über die App, Versionsverlauf, Datenschutz.
- Vorschlag: beide Kartenseiten benötigen Inhalt; Rückfrage bei ungespeicherten Änderungen.

## Freigabe Themenansicht (16.12.2026)
Navigation „Fächer“ statt „Karten“, Klassenarbeiten am Ende der Startseite. Fachansicht mit Symbol, Themenanzahl, Schnellzugriffen Neues Thema und Neue Karte, Alle Karten, Themenliste und Ohne Thema. Kartenfunktionen erst ab 0.2.2.


## Fortschreibung 0.2.2 – 17.12.2026
Variante C verbindlich: Fach Koralle, Thema helle Koralle, getrennte Bereiche mit 10 px Abstand, weiße Kartenseiten, pflaumenfarbene Speicherbuttons. Textkartenliste zeigt Vorderseite; Antippen wechselt die sichtbare Seite. Fotos folgen 0.2.3.

## Korrekturstand 0.2.2.1
Kompakte Fach-/Themenauswahl mit weißen Listen; Fach koralle, fett und größer, Thema hellkoralle, kein Zwischenpfeil. Große weiße Einzelkarte mit Seitenwechsel, Positionsanzeige und Blättern ohne Lernbewertung. Bei erkannter Bildschirmtastatur Navigation ausblenden; Textflächen nicht verkleinern.

## Korrekturstand 0.2.2.2
Fach und Thema als direkt antippbare korallfarbene bzw. hellkorallfarbene Auswahl nebeneinander, bei langen Namen umbrechend. Gleiches Layout bei Tastatur. Fachansicht: korallfarbener Titel mit Symbol, Themen hellkorall, Sonderbereiche weiß. Einzelansicht behält Überschrift, Gesamtzahl und Position. Signatur rechts unten auf beiden Seiten: Thema (sonst Fach) · Nummer, 12 px, #6E7884 als kontrastreichere Variante des gewünschten hellen Blaugraus.

## Korrekturstand 0.2.2.3 – verbindlich
Fachansicht: „Meine Fächer“ mit Pfeil auf Hellgrau (#E5E7EB), daneben Fachname mit Symbol auf Koralle. Fächerübersicht: weiße Kacheln, helle Koralle für Symbolflächen, Pflaume für Icons (Variante C). Diese Regel ersetzt frühere Angaben zur Fächerübersicht; Themen- und Kartenlisten bleiben unverändert. Einzelkarte nutzt die verfügbare dynamische Fensterhöhe; Inhalt scrollt innerhalb der Karte, Pfeile bleiben außerhalb. Bei Formularen bleibt die normale Seitenansicht erhalten.

## Ergänzung 0.2.2.4
Katzenlabor 06 integriert: `js/cat-art.js` (SVG), `js/cat-motion.js` (Bewegungen), `js/cat.js` (Lebenszyklus), `js/content/messages.js` (81 Sprüche). Startseite, lokale Ressourcen, keine Datenbankmigration. Abnahme und offene Prüfungen: docs/ABNAHME-0.2.2.4.md.

## Korrektur 0.2.2.6
Katzenauftritt nach jeder fünften neu erstellten Karte: drei Sekunden unten rechts im sichtbaren Bereich, oberhalb der Navigation, ohne Eingaben zu blockieren. Startkatze und übriges Design unverändert.
