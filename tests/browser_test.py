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
            for label, heading in [('Karten','Meine Karten'),('Erstellen','Karte erstellen'),('Statistik','Dein Fortschritt'),('Start','Bereit zum Lernen?')]:
                page.locator('nav').get_by_role('link', name=label, exact=True).click()
                page.get_by_role('heading', name=heading, exact=True).wait_for()
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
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
