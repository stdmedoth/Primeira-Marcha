"""Abre web/navegador.html no Chrome e roda um teste. Precisa de: pip install playwright (e um Chrome instalado).
Antes: node build.mjs --navegador"""
import os, shutil, sys
from playwright.sync_api import sync_playwright
WEB = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); FOTOS = os.path.join(WEB, 'testes', 'fotos')

def abre(teste, tema='light', w=390, h=800, prepara=''):
    """teste(g, foto): g é a página do Playwright; foto(nome) guarda a tela e acusa estouro na largura."""
    os.makedirs(FOTOS, exist_ok=True); falhas = []; n = [0]
    chrome = next((c for c in map(shutil.which, ['google-chrome', 'chromium', 'chromium-browser']) if c), None)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=chrome, args=['--no-sandbox'])
        g = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1.5, color_scheme=tema, reduced_motion='reduce').new_page()
        g.on('pageerror', lambda e: falhas.append('ERRO na página: ' + str(e)[:300]))
        g.on('console', lambda m: falhas.append('Console: ' + m.text[:300]) if m.type in ('error', 'warning') else None)
        if prepara: g.add_init_script(prepara)
        g.set_default_timeout(6000); g.goto('file://' + os.path.join(WEB, 'navegador.html')); g.wait_for_selector('#app > *')
        def foto(nome):
            n[0] += 1; g.wait_for_timeout(350); g.screenshot(path=os.path.join(FOTOS, f'{n[0]:02d}-{nome}.png'))
            if g.evaluate('document.documentElement.scrollWidth > innerWidth'): falhas.append(f'A tela "{nome}" passa da largura')
        try: teste(g, foto)
        except Exception as e: falhas.append('PAROU: ' + str(e)[:500]); g.screenshot(path=os.path.join(FOTOS, 'parou.png'))
        b.close()
    for f in dict.fromkeys(falhas): print(f)
    print('FALHOU' if falhas else 'PASSOU', tema, f'{w}x{h}'); return not falhas
