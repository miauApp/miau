"""Aufruf mit Pfad zum entpackten Original 0.3.0-beta.4. Nur temporäres Browserprofil."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys

root=Path(__file__).resolve().parents[1]
folder=Path(sys.argv[1]).resolve()
assert '0.3.0-beta.4' in (folder/'index.html').read_text(encoding='utf8')
def handler(*args):
    return SimpleHTTPRequestHandler(*args,directory=str(folder))
server=ThreadingHTTPServer(('127.0.0.1',0),handler)
Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as runtime:
        browser=runtime.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
        context=browser.new_context(viewport={'width':390,'height':844})
        page=context.new_page()
        page.set_default_timeout(7000)
        url=f'http://127.0.0.1:{server.server_port}/'
        page.goto(url)
        page.evaluate('navigator.serviceWorker.ready')
        page.reload()
        old=page.evaluate("""async()=>{
          const subjects=await import('./js/subjects.js?v=0.3.0-beta.4');
          await subjects.saveSubject('Biologie','leaf');
          const subjectId=(await subjects.listSubjects()).subjects[0].id;
          const cards=await import('./js/cards.js?v=0.3.0-beta.4');
          await cards.saveCard({subjectId,frontText:'Frage',backText:'Antwort'});
          const session=await import('./js/learning/session.js?v=0.3.0-beta.4');
          await session.rateCard(await session.startRound({subjectId}),0,'again');
          return (await import('./js/backup.js?v=0.3.0-beta.4')).readBackup();
        }""")
        folder=root
        page.evaluate('navigator.serviceWorker.ready.then(worker=>worker.update()).then(()=>true)')
        page.get_by_text('Jetzt aktualisieren').click()
        page.get_by_text('Testversion · 0.3.0-beta.5').wait_for()
        context.set_offline(True)
        page.close()
        page=context.new_page()
        page.goto(url)
        page.get_by_text('Testversion · 0.3.0-beta.5').wait_for()
        result=page.evaluate("""async()=>{
          const backup=await import('./js/backup.js?v=0.3.0-beta.5');
          const session=await import('./js/learning/session.js?v=0.3.0-beta.5');
          const before=await backup.readBackup();
          const round=await session.startRound({subjectId:before.data.subjects[0].id});
          await session.rateCard(round,0,'known',12);
          const saved=await backup.readBackup();
          await backup.restoreBackup(saved);
          return [before.data,(await backup.readBackup()).data];
        }""")
        assert result[0]==old['data']
        assert result[1]['learning'][0]['events'][1]['stage']==3
        print('OK – Update, Offline-Neustart, Bewertung, Sicherung und Wiederherstellung')
        page.reload()
        page.get_by_text('Lernrunde auswählen').click()
        page.get_by_text('Weiter geht’s!',exact=True).click()
        page.locator('#card').click()
        page.locator('[data-rating=again]').click()
        page.locator('dialog').get_by_text('Weiter geht’s!',exact=True).wait_for()
        page.get_by_text('Letzte Bewertung zurücknehmen').click()
        page.locator('[data-rating=partial]').click()
        page.locator('dialog').get_by_text('Weiter geht’s!',exact=True).wait_for()
        page.close()
        page=context.new_page()
        page.goto(url)
        data=page.evaluate("async()=> (await (await import('./js/backup.js?v=0.3.0-beta.5')).readBackup()).data")
        assert data['learning'][0]['events']==result[1]['learning'][0]['events']
        assert [e['rating'] for e in data['learning'][0]['practice']]==['partial']
        print('OK – Zusatzrunde offline, Rücknahme, Neustart')
        browser.close()
finally:
    server.shutdown()
