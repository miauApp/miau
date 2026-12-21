"""Isolierter Layouttest mit Original-CSS; kein HTTP oder IndexedDB nötig."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
root = Path(__file__).resolve().parents[1]
css = '\n'.join((root/'css'/name).read_text() for name in ['theme.css','layout.css','components.css','animations.css'])
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'])
    for width,height in [(320,568),(390,844),(1280,900)]:
        page = browser.new_page(viewport={'width':width,'height':height})
        page.set_content(f'<style>{css}</style><header><a class="brand">miau.</a><span>Testversion</span></header><main><div class="stack"><div class="card-context"><a class="context-subject">← Spanisch</a><span class="context-topic">Vokabeln</span></div><h1>Karteikarten</h1><p>2 Karten</p><section class="stack single-card-view"><div class="single-toolbar"><button>← Übersicht</button><span>Karte 1 von 2</span><button>⋯</button></div><button class="demo-card single-face"><small>Vorderseite</small><span class="card-text">'+('Langer Text '*500)+'</span><small>Antippen zum Umdrehen</small><small class="card-signature">Vokabeln · 1</small></button><div class="single-toolbar single-controls"><button>←</button><button>→</button></div></section></div></main><nav><a>Start</a><a>Fächer</a><a>Erstellen</a><a>Statistik</a></nav>')
        assert page.evaluate('document.documentElement.scrollHeight <= innerHeight')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert page.locator('.single-face').evaluate('(e)=>e.scrollHeight > e.clientHeight && e.clientHeight > 0')
        assert page.locator('.single-controls').evaluate('(e)=>e.getBoundingClientRect().bottom <= document.querySelector("nav").getBoundingClientRect().top')
        page.locator('.single-face').evaluate('(e)=>e.scrollTop=e.scrollHeight')
        assert page.locator('.single-face').evaluate('(e)=>e.scrollTop > 0')
        page.set_content(f'<style>{css}</style><main><div class="card-context subject-context"><a class="context-back">← Meine Fächer</a><h1 class="context-subject subject-heading"><span class="subject-symbol"></span>Spanisch</h1></div><section class="subject-panel subject-overview-panel"><span class="subject-symbol"></span></section></main>')
        assert page.locator('.context-back').evaluate('(e)=>getComputedStyle(e).backgroundColor') == 'rgb(229, 231, 235)'
        assert page.locator('.subject-heading').evaluate('(e)=>getComputedStyle(e).backgroundColor') == 'rgb(231, 126, 131)'
        assert page.locator('.subject-overview-panel').evaluate('(e)=>getComputedStyle(e).backgroundColor') == 'rgb(255, 255, 255)'
        assert page.locator('.subject-overview-panel .subject-symbol').evaluate('(e)=>getComputedStyle(e).backgroundColor') == 'rgb(249, 223, 224)'
        assert page.locator('.subject-overview-panel .subject-symbol').evaluate('(e)=>getComputedStyle(e).color') == 'rgb(121, 83, 110)'
        assert page.locator('.subject-heading').bounding_box()['x'] >= page.locator('.context-back').bounding_box()['x'] + page.locator('.context-back').bounding_box()['width']
        page.set_content(f'<style>{css}</style><main style="height:2400px"></main><nav id="navigation"><a>Start</a><a>Fächer</a><a>Erstellen</a><a>Statistik</a></nav><aside class="mascot mascot-celebration">Katze</aside>')
        page.evaluate("document.querySelector('.mascot-celebration').style.bottom = (innerHeight-document.querySelector('nav').getBoundingClientRect().top+12)+'px'")
        before = page.locator('.mascot-celebration').bounding_box()
        page.evaluate('scrollTo(0,1000)')
        assert page.locator('.mascot-celebration').bounding_box() == before
        assert before['y'] + before['height'] <= page.locator('nav').bounding_box()['y']
        assert abs(before['x'] + before['width'] - (width-12)) < 1
        print(f'OK: {width} × {height}')
        page.close()
    browser.close()
