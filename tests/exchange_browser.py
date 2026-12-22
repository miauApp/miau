"""Kartenpaket zwischen zwei getrennten Browserprofilen übertragen."""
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
    with sync_playwright() as runtime:
        browser=runtime.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
        url=f'http://127.0.0.1:{server.server_port}/#settings'
        pc=browser.new_page()
        pc.goto(url)
        pc.evaluate("""async()=>{
          const subjects=await import('./js/subjects.js?v=0.4.0-beta.1');
          await subjects.saveSubject('Biologie','leaf');
          const subjectId=(await subjects.listSubjects()).subjects[0].id;
          const cards=await import('./js/cards.js?v=0.4.0-beta.1');
          await cards.saveCard({subjectId,frontText:'Frage',backText:'Antwort'});
        }""")
        pc.set_default_timeout(4500)
        pc.get_by_text('Exportieren',exact=True).click()
        with pc.expect_download() as download:
            pc.get_by_text('Karten exportieren',exact=True).click()
        path=download.value.path()
        phone=browser.new_page(viewport={'width':320,'height':568})
        phone.set_default_timeout(4500)
        phone.goto(url)
        phone.evaluate('navigator.serviceWorker.ready')
        phone.reload()
        phone.context.set_offline(True)
        phone.reload()
        field=phone.locator('.exchange input')
        field.set_input_files(path)
        phone.get_by_text('1 Karte importieren').wait_for()
        assert phone.evaluate('document.documentElement.scrollWidth<=innerWidth')
        phone.get_by_text('Abbrechen',exact=True).click()
        field.set_input_files(path)
        phone.get_by_text('1 Karte importieren').click()
        phone.get_by_text('1 Karte importiert.').wait_for()
        phone.reload()
        field.set_input_files(path)
        phone.get_by_text('1 doppelt',exact=False).wait_for()
        assert phone.locator('.exchange summary').count()==1
        print('OK – Export, Offline-Import, Abbruch, Neustart und Dublette')
        browser.close()
finally:
    server.shutdown()
