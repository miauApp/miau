# miau. – Wiederholungsalgorithmus

**Stand 21.12.2026 · Zielversion 0.3.0 · Basis 0.2.2.6**

Das fachliche Konzept ist für die erste Umsetzung freigegeben. Diese Datei dokumentiert die Planung. Die Umsetzung und die Abnahme auf dem iPhone stehen noch aus.

## 1. Ziel und Geltungsbereich

Jugendliche mit ADHS sollen sich in überschaubaren Runden auf Klassenarbeiten vorbereiten können. Der typische Vorlauf beträgt vier bis fünf Tage. Auch bei kurzfristigem Beginn, ausgelassenen Tagen und längeren Lernpausen bleibt der Einstieg möglich.

Die Lernenden versuchen zuerst, die Antwort selbst abzurufen. Nach dem Aufdecken vergleichen sie ihre Antwort mit der Lösung und bewerten sich selbst. Zeitlich verteiltes Abrufen und Rückmeldung bilden die Grundlage. Die Zahlenwerte sind anpassbare Startwerte für den Praxistest. Die bisherigen Modellrechnungen prüfen die zeitliche Machbarkeit. Sie sagen keinen individuellen Lernerfolg voraus.

Diese Datei konkretisiert F07–F11 aus REQUIREMENTS.md und die terminabhängige Planung aus F13. Für die Lernansicht gilt Designstudie 02. Die drei folgenden Bewertungen ersetzen die älteren Arbeitsbegriffe. Die vollständige Prüfungsverwaltung und Statistik bleiben gemäß ROADMAP.md separat planbar. Ohne zugeordneten Prüfungstermin gelten die regulären Intervalle.

## 2. Lernrunde

- Fach oder Thema wählen. Nur aktive Karten im gewählten Bereich berücksichtigen.
- Einstellbare Rundengröße von 3, 5, 10, 15 oder 20 Karten. Standard sind 5.
- Jede Karte erscheint höchstens einmal pro Runde. Die Runde endet verbindlich nach der angekündigten Anzahl, unabhängig von den Bewertungen.
- Sind weniger Karten verfügbar, startet eine entsprechend kürzere Runde. Bei null verfügbaren Karten entfällt sie. Keine gesperrten oder noch nicht fälligen Karten zum Auffüllen verwenden.
- Die Frage steht zentriert. Nach dem Aufdecken bleibt sie oben auf der Karte sichtbar, die Antwort steht nach Möglichkeit mittig.
- Erst nach dem Aufdecken bewerten. Eine weitere Runde startet freiwillig.

## 3. Lernzustände und reguläre Abstände

Die Stufen dienen intern der Planung. Eine Bewertung bezieht sich auf den aktuellen Abruf. Die bisherige Lernhistorie bleibt erhalten.

| Stufe | Zustand | Nächste reguläre Vorlage |
|---|---|---|
| 0 | Neu | Bei Aufnahme in eine Runde |
| 1 | Noch unsicher | Ab der nächsten Runde |
| 2 | Teilweise gewusst | Üblicherweise nach 2–3 Runden, bei kurzen Einheiten schon in Runde 2 möglich |
| 3 | Gewusst | Nach 1 Tag |
| 4 | Gefestigt | Nach 3 Tagen |
| 5 | Langfristig gefestigt | Nacheinander nach 7, 14, 30 und 60 Tagen |

| Bewertung | Punkte für die Rundenplanung | Wirkung |
|---|---:|---|
| Nochmal bitte | 0 | Bald erneut vorlegen, Tagespause beachten |
| Teils, teils | 0,5 | Zeitnah erneut vorlegen, auch am selben Tag |
| Kann ich! | 1 | Abstand abhängig von bisherigen Erfolgen verlängern |

Ein erster Erfolg führt höchstens zu Stufe 3. Weitere Erfolge am selben Tag reichen für neue Aufstiege über Stufe 3 hinaus nicht aus. Bereits gefestigte Karten behalten bei einem erneuten Erfolg ihren erreichten Stand. Für die Festigung zählt erfolgreicher Abruf an unterschiedlichen Tagen. Ein einzelner Fehler löscht frühere Erfolge nicht. Überfällige Karten bleiben nach Lernpausen verfügbar.

## 4. Neue Karten und Wiederholungen mischen

Die erste Runde eines komplett neuen Bestands enthält ausschließlich neue Karten. Danach gilt der Anteil der erzielten Punkte an der tatsächlich bewerteten Kartenzahl der vorherigen Runde. Die Punkte bleiben intern.

| Ergebnis | Zielanteil neuer Karten | Bei 5 Karten |
|---|---:|---:|
| Ab 80 % | 60 % | 3 |
| Ab 50 % bis unter 80 % | 40 % | 2 |
| Unter 50 % | 20 % | 1 |

Bei neuen Karten möglichst mindestens einen Platz reservieren. Die terminbedingte Mindestmenge kann den Zielanteil erhöhen. Für die übrigen Plätze zuerst überfällige, dann zuletzt nicht gewusste, teilweise gewusste und schließlich regulär fällige Karten auswählen. Jede Karte nur einmal zählen. Fehlen Wiederholungen, mit neuen Karten auffüllen. Fehlen neue Karten, weitere zulässige Wiederholungen nutzen.

Neue Karten behalten untereinander die Erstellungsreihenfolge. Wiederholungen nach der Auswahl zufällig mischen. Neue Karten dazwischen verteilen. Wenn möglich mit einer schon einmal gewussten Karte beginnen und enden und schwierige Karten voneinander trennen. Die Runde dafür weder verlängern noch Karten doppelt zeigen.

## 5. Schwierige Karten und Tagespause

Zwei getrennte Zähler verhindern Verwechslungen.

- **Schwierigkeit** entsteht nach drei aufeinanderfolgenden Bewertungen mit „Nochmal bitte“, auch über mehrere Tage hinweg. Eine andere Bewertung unterbricht die Serie. Den früheren Schwierigkeitsstatus für spätere Erfolgsmeldungen merken.
- **Tagespause** beginnt nach dem dritten „Nochmal bitte“ derselben Karte am selben lokalen Kalendertag. Bis zum nächsten Tag bleibt sie in allen Runden gesperrt, auch nach einem Neustart oder kurz vor einer Prüfung.

In einer regulären Runde höchstens 20 % besonders schwierige Karten einplanen, bei vorhandenen fälligen schwierigen Karten mindestens eine zulassen. Bei kleinen Runden hat diese Ein-Karten-Ausnahme Vorrang. Sind sonst keine Karten verfügbar, die Runde verkürzen. Keine negative Kennzeichnung. Beim nächsten Erfolg gilt wieder der reguläre Aufstieg.

## 6. Planung bis zur Klassenarbeit

| Verbleibende Zeit | Schwerpunkt |
|---|---|
| Mehr als 14 Tage | Reguläre Abstände |
| 8–14 Tage | Abstände leicht verkürzen |
| 4–7 Tage | Intensiver wiederholen und neue Karten rechtzeitig einführen |
| 2–3 Tage | Wissenslücken schließen und unbekannte Karten berücksichtigen |
| 1 Tag | Gezielte Wiederholung einschließlich bereits gewusster Karten |
| Prüfungstag | Freiwillige kurze Auffrischung |

Bei vier bis fünf Tagen Vorlauf möglichst bis drei Tage vor der Arbeit alle Karten einmal zeigen. Als spätestes Planungsziel gelten zwei Tage vorher. Bei späterem Einstieg die verbleibenden Tage nutzen. Der Prüfungstag zählt nicht als notwendiger Lerntag.

Für die dynamische Mindestmenge die noch unbekannten Karten auf die verbleibenden Lerntage bis zum Ziel verteilen. Den heutigen Bedarf auf die voraussichtlich verbleibenden Runden aufteilen. Nach jeder Runde und nach ausgelassenen Tagen neu berechnen. Bei knapper Zeit unbekannte und unsichere Karten bevorzugen. Tagespausen und feste Rundenenden gelten weiterhin. Die vollständige Abdeckung bleibt ein Ziel ohne Erfolgsgarantie.

## 7. Freiwillige Tagesempfehlung

- Rund 10 Minuten aktive Lernzeit am Stück und insgesamt 30 Minuten über den Tag, idealerweise auf drei Einheiten verteilt. Die Tageszeit gilt insgesamt über alle Themen.
- Die durchschnittliche aktive Bearbeitungszeit pro Thema aus den bewerteten Karten ermitteln. Wiederholungen mitzählen. Pausen, längere Unterbrechungen und Zeiten im Hintergrund ausschließen.
- Verbleibende Lernzeit, Rundengröße, unbekannte Karten, Lernstand, voraussichtliche Wiederholungen, Prüfungstermin und bereits geleistete Arbeit berücksichtigen.
- Nach jeder Runde die verbleibende Empfehlung aktualisieren. Bei 30 Sekunden pro Karte passen ungefähr vier Fünferrunden in zehn Minuten. Sind weniger Karten fällig, entsprechend weniger empfehlen.
- Nach etwa zehn Minuten am nächsten Rundenende freiwillig eine Pause anbieten. Nach etwa 30 Minuten den Tagesabschluss positiv würdigen. Keine laufende Countdown-Anzeige. Weiterlernen bleibt möglich, sofern Karten verfügbar sind.
- Bei Zeitknappheit die Auswahl anpassen. Das empfohlene Tagespensum nicht automatisch erhöhen. Keine Minuspunkte, verlorenen Belohnungen, täglichen Serien oder Vorwürfe.

## 8. Motivation durch die Katze

Die Katze würdigt vor allem Ausdauer und Fortschritte bei schwierigen Karten. Es gibt keinen automatischen Auftritt zu jedem Rundenbeginn oder Rundenende.

| Anlass | Reaktion |
|---|---|
| Tagespause einer Karte | Ermutigen und die Pause erklären |
| Schwierige Karte erstmals gewusst | Erfolg kurz würdigen |
| Früher schwierige Karte erreicht Stufe 4 | Besondere Reaktion auf die Festigung |
| 10, 25 und 50 Bewertungen am Tag | Kleine, besondere und große Jubelanimation |
| Alle Karten des Lernbestands erstmals bearbeitet | Kleine Feier |
| Tagesempfehlung erreicht | Positiver Abschluss |
| Etwa 10 Minuten aktive Lernzeit | Freiwillige Pause anregen |

Alle Bewertungen zählen, auch Fehler und Wiederholungen. Anlässe möglichst bis zum Rundenende sammeln. Treffen mehrere zusammen, erscheint die Katze nur einmal. Den Lernfluss nicht unterbrechen. Animationen und passende Sprüche variieren, keine enttäuschten Reaktionen. Texte zentral gemäß LANGUAGE.md pflegen. Die vorgeschlagene Mindestpause von zwei vollständigen Runden zwischen Auftritten ist noch kein verbindlicher Wert.

## 9. Nach der Klassenarbeit

Lernstand und Historie bleiben gespeichert. Nach dem Termin entfällt der tägliche Prüfungsdruck. Beim erneuten Lernen die vergangene Zeit berücksichtigen und früher sichere Karten zur Auffrischung anbieten. Die separate Funktion „Wissen auffrischen“ ist für eine spätere Version zurückgestellt.

## 10. Technische Leitlinien und offene Feinheiten

Lernlogik, Oberfläche, Gestaltung und lokale Datenhaltung getrennt halten. Alle Intervalle, Anteile, Grenzwerte, Zeitbudgets und Motivationsschwellen in einer zentralen Konfiguration bündeln. Änderungen müssen ohne Verlust bisheriger Daten möglich sein.

Je Karte müssen sich Bewertungen mit Zeitpunkt, Stufe, Fälligkeit, Intervallfortschritt, Fehlerserien, Tagespause und frühere Schwierigkeiten nachvollziehen lassen. Aktive Lernzeit, Runden und bereits ausgelöste Tagesereignisse lokal berücksichtigen. Keine Konten oder externe Auswertung. Offlinebetrieb, Sicherung, Wiederherstellung und Updates einschließlich älterer Bestände gemäß DATA_MODEL.md absichern. Verschieben erhält die Historie, Kopieren startet ohne Historie.

**Noch zu präzisieren, ohne die Grundregeln zu ändern**

- Genaue Rückstufung nach einem Fehler auf hohen Stufen, weitere Abstände nach 60 Tagen und genaue Verkürzung vor Prüfungen.
- Rundung bei abweichenden Rundengrößen, Behandlung kurzer Einheiten bei „Teils, teils“ und Anteil schwieriger Karten beim gezielten Üben gemäß F10.
- Anfangsschätzung ohne Zeitdaten, Grenze für Inaktivität und Berechnung des zusätzlichen Wiederholungsbedarfs.
- Häufigkeit der Katzenauftritte und Vorrang gleichzeitig erreichter Meilensteine.

## 11. Prüffälle für die spätere Umsetzung

- [ ] Alle fünf Rundengrößen, zu kleiner Bestand, leerer Bestand, keine Doppelvorlage, festes Ende auch bei lauter Fehlern.
- [ ] Bewertungsgrenzen bei genau 50 % und 80 %, korrekte Berechnung bei verkürzten Runden und Reihenfolge neuer Karten.
- [ ] Kein vorzeitiges Festigen am selben Tag, frühere Erfolge nach Fehlern erhalten.
- [ ] Tagespause und Fehlerserie getrennt testen, einschließlich Tageswechsel, Neustart und Prüfung am Folgetag.
- [ ] Kurzfristiger Einstieg, ausgelassener Lerntag, Zeitknappheit und Wegfall des Prüfungsdrucks nach dem Termin.
- [ ] Aktive Zeit ohne Hintergrundzeiten, freiwilliges Weiterlernen und höchstens ein Katzenauftritt bei gleichzeitigen Anlässen.
- [ ] Lokale Migration von 0.2.2.6, Sicherung und Wiederherstellung, Kopieren und Verschieben, Offline-Neustart und Bedienung auf dem iPhone.

Zentrale Regeln automatisiert testen. Im Alltag insbesondere prüfen, ob die Empfehlungen erreichbar sind, schwierige Karten genügend Raum erhalten und die Katze zum Dranbleiben motiviert.
