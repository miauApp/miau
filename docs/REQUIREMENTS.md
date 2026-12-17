# Anforderungen – miau.

Dokumentationsversion 0.2.0 | 16.12.2026 (Planung, nicht Softwareversion)

## Vereinbarter Funktionsumfang

| ID | Anforderung |
|---|---|
| F01 | Schulfächer anlegen und benennen; Themen innerhalb von Fächern anlegen; Thema einer Karte optional. |
| F02 | Klassische Karteikarten mit Vorder- und Rückseite erstellen; Unformatierter Text und maximal ein Foto je Seite; Kombination oder reine Fotokarten möglich. |
| F03 | Texte über Tastatur oder Diktierfunktion eingeben. |
| F04 | Karten bearbeiten, kopieren, verschieben, in Papierkorb legen und suchen; Mehrfachauswahl. |
| F05 | Schnellerfassung: zuletzt gewähltes Fach und Thema für die nächste Karte beibehalten. |
| F06 | Karte durch Antippen umdrehen. |
| F07 | Zeitlich gestaffelte Wiederholung nach dem Prinzip von Spaced Repetition. |
| F08 | Kurze Lernrunden mit fünf Karten als Ausgangswert; Länge einstellbar. |
| F09 | Lernen nach Fach oder Thema auswählen. |
| F10 | Schwierige Karten gezielt üben. |
| F11 | Fällige Karten anzeigen. |
| F12 | Lernfortschritt pro Fach und Thema sowie Wochenaktivität anzeigen. |
| F13 | Klassenarbeitsmodus: Prüfungstermin beeinflusst Wiederholungsplanung; gezielte Prüfungsvorbereitung. |
| F14 | Kleine motivierende Katzenanimationen ohne Druck oder Beschämung. |
| F15 | Freiwillige Erinnerungen, soweit technisch umsetzbar. |
| F16 | Karten aus einer Datei importieren, etwa extern aus Schulunterlagen erstellte Karten. |
| F17 | Vollständige Sicherung und Wiederherstellung von Karten, Bildern und Lernfortschritt. |
| F18 | Als PWA auf dem iPhone installierbar und nach erstmaligem Laden offline nutzbar. |
| F19 | Lokale Speicherung ohne Benutzerkonto, Werbung oder Abonnement. |
| F20 | Vorhandene Lerndaten bei regulären Softwareupdates erhalten. |

## Abgrenzung
Keine zusätzlichen Kartentypen wie Multiple Choice oder Lückentexte in der ersten Version. Kein automatischer Cloud-Abgleich vereinbart. Keine direkte KI-Integration erforderlich; extern erstellte Karten werden über Dateien übertragen.

## Vorgeschlagen, noch abzustimmen
- Drei Bewertungen: Nicht gewusst, Unsicher, Gewusst. Konkrete Intervalle und Wiederholungen innerhalb einer Runde noch festzulegen.
- Verhalten des Klassenarbeitsmodus bei mehreren Prüfungen, überfälligen Karten und Terminänderungen.
- Importformat, Dublettenbehandlung und Bildgrößen.
- Definition des angezeigten Lernfortschritts und der Wochenaktivität.
- Art, Zeitpunkt und technische Machbarkeit freiwilliger Erinnerungen.
- Umgang mit leeren Karten und Detailregeln für Löschkonflikte (siehe DATA_MODEL.md).

## Abnahmekriterien (Vorschlag)
Karten einschließlich Fotos bleiben nach Neustart und regulärem Update erhalten. Eine Lernrunde funktioniert offline. Sicherung und Wiederherstellung ergeben gleichwertige Daten. Fehlerhafte Importdateien beschädigen vorhandene Daten nicht. Die Bedienung wird auf einem echten iPhone geprüft.

## Konkretisierung Phase 2
- F21: Fächer mit individuell wählbarem Symbol; Themen und Karten verschiebbar.
- F22: Kopieren einzeln oder mehrfach mit Zielauswahl; Original bleibt, Kopie ohne Lernhistorie. Verschieben erhält Lernhistorie.
- F23: Papierkorb für Fächer, Themen und Karten, keine automatische Leerung; Wiederherstellung einzeln oder mehrfach, endgültige Löschung nur nach Bestätigung. Beim Löschen eines Themas Wahl zwischen Karten behalten (ohne Thema) und mitlöschen.
- F24: Globale und kontextbezogene Suche nach Fach-/Themennamen sowie Vorder- und Rückseitentext; keine OCR.
- F25: Sicherungserinnerung standardmäßig nach 14 Tagen, nur bei Änderungen, beim Öffnen; 7/30 Tage oder deaktiviert als vorgeschlagene Alternativen.
- F26: Vollständige Sicherung inklusive Papierkorb, Fotos, Einstellungen und Lernhistorie; Wiederherstellung ersetzt Bestand erst nach Validierung, vorheriger Sicherung und Bestätigung. Zusammenführen später als separater Import.


## Fortschreibung 0.2.2 – 17.12.2026
0.2.2 implementiert Textanteil F02, Kartenoperationen F04 ohne Suche/Mehrfachauswahl, F06 für Kartenansicht, Zuordnung und nächste Karte innerhalb des Formulars. Letzte Zuordnung im laufenden App-Prozess; dauerhafte Schnellerfassung folgt 0.2.4. Diktat über Systemtastatur nicht separat geprüft.
