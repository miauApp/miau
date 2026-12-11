# miau. – Version 0.1.0
Erste lauffähige Entwicklungsfassung, Phase 1. Keine produktive Lern-App.

## Am PC starten
1. ZIP vollständig entpacken.
2. Falls Python 3 installiert ist: im entpackten Ordner ein Terminal öffnen und `python -m http.server 8000` eingeben (alternativ `python3 -m http.server 8000`).
3. Im Browser http://localhost:8000 öffnen. Mit Strg+C den Server beenden.
Unter Windows kann alternativ `py -m http.server 8000` funktionieren. Ein Doppelklick auf index.html genügt wegen ES-Modulen und Service Worker nicht.

## iPhone
Den Inhalt des Ordners über einen statischen HTTPS-Host bereitstellen, etwa GitHub Pages (noch nicht eingerichtet). In Safari öffnen, Teilen → Zum Home-Bildschirm. Nach erfolgreicher Cache-Installation Flugmodus testen. Kein echtes Lernmaterial eingeben. Die Installation wurde noch nicht auf iOS geprüft.

## Tests
Node.js (ab 20): `npm test` ohne npm install. Optionaler Browser-Test: Python mit Playwright und installiertem Chromium, `python tests/browser_test.py`; alternativ Umgebungsvariable CHROMIUM_PATH setzen. Der Browser-Test ist keine Laufzeitabhängigkeit.

## Dokumentation
Originale Planungsdateien unverändert in docs/. Technische Entscheidungen und Status in docs/IMPLEMENTATION.md, Änderungen in CHANGELOG.md.
