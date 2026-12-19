"""Optionaler Browser-Integrationstest mit Python, Playwright und Chromium."""
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import os
root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=str(root)))
Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'])
        for width, height in [(1280, 900), (390, 844), (320, 568)]:
            context = browser.new_context(viewport={'width': width, 'height': height})
            page = context.new_page()
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            url = f'http://127.0.0.1:{server.server_port}/'
            page.goto(url)
            page.get_by_role('heading', name='Bereit zum Lernen?').wait_for()
            for label, heading in [('Fächer','Meine Fächer'),('Erstellen','Karte erstellen'),('Statistik','Dein Fortschritt'),('Start','Bereit zum Lernen?')]:
                page.locator('nav').get_by_role('link', name=label, exact=True).click()
                page.get_by_role('heading', name=heading, exact=True).wait_for()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            page.locator('nav').get_by_role('link', name='Fächer').click()
            page.get_by_role('button', name='+ Fach hinzufügen').click()
            page.get_by_label('Fachname').fill('Biologie')
            page.get_by_role('button', name='Speichern', exact=True).click()
            page.get_by_text('Biologie', exact=True).wait_for()
            assert page.locator('.subject-overview-panel').evaluate('(e)=>getComputedStyle(e).backgroundColor') == 'rgb(255, 255, 255)'
            page.get_by_role('link', name='Biologie', exact=False).click()
            page.locator('.subject-context').wait_for()
            assert page.locator('.context-back').bounding_box()['x'] < page.locator('.subject-heading').bounding_box()['x']
            page.get_by_role('button', name='+ Neues Thema').click()
            page.get_by_label('Themenname').fill('Vögel')
            page.get_by_role('button', name='Speichern', exact=True).click()
            page.get_by_role('button', name='Vögel', exact=False).wait_for()
            page.reload()
            page.get_by_role('button', name='Vögel', exact=False).wait_for()
            page.get_by_role('button', name='Vögel', exact=False).click()
            page.get_by_role('link', name='+ Neue Karte').click()
            page.get_by_label('Vorderseite').fill('Frage')
            page.get_by_label('Rückseite').fill('Antwort')
            page.get_by_role('button', name='Speichern & nächste Karte').click()
            page.get_by_text('Karte gespeichert.', exact=True).wait_for()
            assert page.get_by_label('Vorderseite').input_value() == ''
            page.get_by_label('Vorderseite').fill('Zweite Frage')
            page.get_by_label('Rückseite').fill('Langer Text ' * 500)
            page.get_by_role('button', name='Speichern & fertig').click()
            page.get_by_role('button', name='Vögel', exact=False).click()
            page.get_by_role('button', name='Frage', exact=True).click()
            page.locator('.single-face').click()
            page.locator('.single-face').get_by_text('Antwort', exact=True).wait_for()
            page.get_by_role('button', name='Nächste Karte').click()
            page.locator('.single-face').get_by_text('Zweite Frage', exact=True).wait_for()
            page.locator('.single-face').click()
            assert page.locator('.single-face').evaluate('(e)=>e.scrollHeight > e.clientHeight')
            assert page.locator('.single-controls').evaluate('(e)=>e.getBoundingClientRect().bottom <= document.querySelector("nav").getBoundingClientRect().top')
            assert page.evaluate('document.documentElement.scrollHeight <= innerHeight')
            page.locator('.single-face').evaluate('(e)=>e.scrollTop=e.scrollHeight')
            assert page.locator('.single-face').evaluate('(e)=>e.scrollTop > 0')
            page.get_by_role('button', name='← Übersicht').click()
            page.reload()
            page.get_by_role('button', name='Frage', exact=True).wait_for()
            page.get_by_role('link', name='← Biologie').click()

            page.get_by_role('link', name='← Meine Fächer').click()
            page.get_by_text('Biologie', exact=True).wait_for()
            page.get_by_role('button', name='Menü für Biologie').click()
            page.once('dialog', lambda dialog: dialog.accept())
            page.get_by_role('button', name='In den Papierkorb').click()
            page.get_by_text('Noch keine Fächer.', exact=False).wait_for()
            page.get_by_role('link', name='Einstellungen').click()
            page.get_by_role('link', name='Papierkorb').click()
            page.get_by_role('button', name='Wiederherstellen').click()
            page.get_by_role('button', name='Wiederherstellen', exact=True).first.click()
            page.get_by_text('Der Papierkorb ist leer.').wait_for()
            page.locator('nav').get_by_role('link', name='Start').click()
            if width == 390 and os.environ.get('MIAU_SCREENSHOT'):
                page.screenshot(path=os.environ['MIAU_SCREENSHOT'], full_page=True)
            page.get_by_role('link', name='Lernansicht ausprobieren').click()
            page.locator('#demo-card').click()
            assert page.locator('#card-text').inner_text() == 'Paris'
            page.locator('#demo-card').click()
            assert 'Frankreich' in page.locator('#card-text').inner_text()
            page.evaluate('navigator.serviceWorker.ready')
            page.reload()
            page.wait_for_function('navigator.serviceWorker.controller !== null')
            context.set_offline(True)
            page.reload()
            page.get_by_role('heading', name='Lernansicht').wait_for()
            page.locator('nav').get_by_role('link', name='Start').click()
            page.get_by_role('heading', name='Bereit zum Lernen?').wait_for()
            assert not errors, errors
            context.close()
            print(f'OK: {width} × {height}, Navigation, Kartenwechsel, Offline-Neustart')
        browser.close()
finally:
    server.shutdown()
