"""Prüft Startseite, Auswahl und den echten zehnten Lernvorgang."""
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
            page.set_default_timeout(7000)
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            url = f'http://127.0.0.1:{server.server_port}/'
            page.goto(url)
            page.evaluate("""async()=>{
              const subjects=await import('./js/subjects.js?v=0.4.0-beta.1');
              await subjects.saveSubject('Biologie','leaf');
              const subjectId=(await subjects.listSubjects()).subjects[0].id;
              const cards=await import('./js/cards.js?v=0.4.0-beta.1');
              for(let i=1;i<=11;i++) await cards.saveCard({subjectId,frontText:'Frage '+i,backText:'Antwort'});
            }""")
            page.reload()
            page.get_by_text('11 neue Karten',exact=True).wait_for()
            assert 'Lucy' in page.locator('#lucy-line').inner_text()
            assert not page.locator('#new-count').is_visible()
            page.get_by_text('Lernrunde auswählen').click()
            page.get_by_text('Wir empfehlen noch 3 Runden.').wait_for()
            page.get_by_text('Los geht’s').click()
            for n in range(2):
                for i in range(5):
                    page.get_by_text(f'Karte {i+1} von 5').wait_for()
                    page.locator('#card').click()
                    page.locator('[data-rating=known]').click()
                page.get_by_text('Nächste Runde').wait_for()
                if not n:
                    page.get_by_text('Wie wär’s mit noch 2 Runden?').wait_for()
                    page.get_by_text('Nächste Runde').click()
            page.get_by_text('Wie wär’s mit noch 1 Runde?').wait_for()
            assert 'Schon 10 Karten geübt!' in page.locator('dialog .mascot-speech').inner_text()
            assert page.locator('dialog .mascot-svg').bounding_box()['width']==(83 if width==320 else 112)
            assert page.locator('dialog').evaluate('(d)=>d.scrollWidth<=d.clientWidth && d.scrollHeight<=d.clientHeight')
            page.get_by_text('Nächste Runde').click()
            page.locator('#card').click()
            page.locator('[data-rating=known]').click()
            page.locator('dialog').get_by_text('Stark! Jetzt kannst du über dich hinauswachsen.').wait_for()
            assert page.locator('dialog').get_by_text('Nächste Runde').count()==0
            page.get_by_text('Weiter geht’s!',exact=True).click()
            page.get_by_text('Karte 1 von 5').wait_for()
            assert not errors, errors
            context.close()
            print('Lucy OK',width,height)
        browser.close()
finally:
    server.shutdown()
