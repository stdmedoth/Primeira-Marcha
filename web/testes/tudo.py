"""Percorre o app inteiro como uma pessoa: python3 testes/tudo.py [light|dark] [largura] [altura]
As fotos ficam em testes/fotos. OLHE as fotos: o teste acha erro e estouro, mas não acha tela feia."""
import sys, glob, os, random, re
from base import abre, FOTOS
tema, w, h = (sys.argv[1:] + ['light', '390', '800'][len(sys.argv) - 1:])[:3]
for f in glob.glob(FOTOS + '/*.png'): os.remove(f)

SABE = {}  # enunciado: resposta que o app mostrou depois do erro
def responde(g):
    """Responde o exercício da tela, certo ou errado, do tipo que for. Se já errou este, usa a correção que o app mostrou."""
    q = g.inner_text('.q')
    if g.locator('#exin').count(): g.fill('#exin', SABE.get(q, '60')); g.click('[data-a=exDigita]')
    elif g.locator('[data-a=exPoe]').count():
        B = g.locator('[data-a=exPoe]'); T = B.all_inner_texts(); random.shuffle(T)
        if q in SABE: T.sort(key=lambda x: SABE[q].index(x))
        for x in T: g.locator('[data-a=exPoe]:not([disabled])').filter(has_text=re.compile('^' + re.escape(x) + '$')).first.click()
    elif g.locator('[data-a=exPar]').count():
        for _ in range(40):
            if g.locator('.verdict').count(): break
            E = g.locator('.pares > div:nth-child(1) button:not([disabled])'); k = g.locator('.pares > div:nth-child(2) button:not([disabled])').count()
            for j in range(k):
                antes = E.count(); E.first.click(); g.locator('.pares > div:nth-child(2) button:not([disabled])').nth(j).click()
                if g.locator('.verdict').count() or E.count() < antes: break
    elif g.locator('[data-a=exResp]').count():
        B = g.locator('[data-a=exResp]'); (B.nth(SABE[q]) if q in SABE and isinstance(SABE[q], int) and SABE[q] < B.count() else B.nth(random.randrange(B.count()))).click()
    if g.locator('.verdict strong').count(): SABE[q] = g.locator('.verdict strong').first.inner_text()

def segue(g):
    """Lê a aula até o fim, como a pessoa faria, e avança."""
    if g.locator('[data-a=licLe]').count():
        larg = g.evaluate("document.documentElement.scrollWidth - innerWidth"); assert larg <= 0, 'aula mais larga que a tela: ' + g.inner_text('.aula h1')
        g.evaluate("scrollTo({ top: 1e6, behavior: 'instant' })"); g.locator('[data-a=licLe]', has_text='praticar').wait_for(timeout=3000); g.click('[data-a=licLe]')
    else: g.click('[data-a=licSegue]')

def teste(g, foto):
    def cabe(c, i):
        """A teoria precisa caber na tela sem rolar: texto e botão Continuar."""
        f = g.evaluate("(() => { const b = document.querySelector('.balao').getBoundingClientRect().bottom, k = document.querySelector('.foot').getBoundingClientRect().top; return b - k })()")
        if f > 0: print(f'aviso: curso {c + 1}, lição {i + 1}: o balão passa {f:.0f} px do botão:', g.inner_text('.balao h1'))
    foto('comeco'); g.click('[data-a=obVai]'); foto('data'); g.fill('#obd', '2030-01-10'); g.click('[data-a=obData]'); foto('meta'); g.locator('[data-a=obMeta]').first.click(); foto('hoje')
    g.click('nav [data-v=aprender]'); foto('aprender'); g.locator('.curso').first.click(); foto('curso'); g.locator('.node').first.click(); tipos = set()
    for i in range(150):
        if g.locator('.end').count(): break
        tipo = g.evaluate("document.querySelector('.face.aula') ? document.querySelector('.leva') ? 'resumo' : 'aula' : document.querySelector('.read') ? 'texto' : document.querySelector('.figs') ? 'toque' : document.querySelector('.ordem') ? 'ordenar' : document.querySelector('.pares') ? 'pares' : document.querySelector('#exin') ? 'digitar' : document.querySelector('.duas') ? 'vf' : 'pergunta'")
        if tipo not in tipos: foto('licao-' + tipo)
        if tipo not in ('texto', 'aula', 'resumo'):
            responde(g); assert g.locator('.verdict').count(), 'respondeu e não apareceu o motivo: ' + tipo
            if tipo not in tipos: foto('licao-' + tipo + '-depois')
        tipos.add(tipo); segue(g)
    foto('licao-fim'); g.click('[data-a=desafio]')
    for i in range(10):
        responde(g)
        if i == 1: foto('desafio')
        g.click('[data-a=lisSegue]')
    foto('desafio-fim'); g.click('.end [data-a=back]')
    # Todas as lições de todos os cursos.
    g.click('.bar [data-a=back]')
    for c in range(g.locator('.curso').count()):
        g.locator('.curso').nth(c).click()
        for i in range(1 if c == 0 else 0, g.locator('.node').count()):
            g.locator('.node').nth(i).click()
            for _ in range(150):
                if g.locator('.end').count(): break
                if g.locator('.read').count(): cabe(c, i)
                if g.locator('.read, .face.aula').count() == 0:
                    t = 'ordenar' if g.locator('.ordem').count() else 'pares' if g.locator('.pares').count() else 'digitar' if g.locator('#exin').count() else 'outro'
                    if t != 'outro' and t not in tipos: foto('licao-' + t)
                    responde(g)
                    if t != 'outro' and t not in tipos: foto('licao-' + t + '-depois')
                    tipos.add(t)
                segue(g)
            g.click('.end [data-a=back]')
        g.click('.bar [data-a=back]')
    g.click('nav [data-v=simulado]'); foto('simulado'); g.click('[data-a=simNovo]'); foto('prova'); n = int(g.inner_text('[data-a=simGrade]').split('/')[1])
    g.locator('[data-a=simResp]').first.click(); g.click('[data-a=simMarca]'); foto('prova-marcada')
    g.reload(); g.wait_for_selector('#app > *'); foto('hoje-com-prova-aberta'); g.click('[data-a=simSegue]'); assert g.locator('.opts [aria-pressed=true]').count() == 1, 'a resposta da prova se perdeu ao fechar o app'
    for i in range(n - 2): g.click('[data-a=simAnda][data-v="1"]'); g.locator('[data-a=simResp]').first.click()
    g.locator('[data-a=simGrade]').first.click(); foto('prova-grade'); g.click('[data-a=simEntrega]'); foto('resultado'); g.locator('summary').first.click(); g.locator('summary').first.scroll_into_view_if_needed(); foto('resultado-erro'); g.click('[data-a=back]'); foto('simulado-historico')
    g.click('nav [data-v=acervo]'); foto('acervo'); g.locator('[data-a=acVer]').nth(6).click(); foto('acervo-item'); g.click('.sheet .cta'); g.click('[data-a=acTreina]'); responde(g); foto('acervo-treino'); g.click('[data-a=back]')
    g.click('nav [data-v=voce]'); foto('voce'); g.click('nav [data-v=hoje]'); foto('hoje-depois')
    # Os erros de hoje só voltam amanhã: adianta o relógio e revisa.
    g.click('[data-a=caderno]'); foto('caderno'); assert g.locator('[data-a=revisar]').count() == 0, 'erro de hoje não pode voltar hoje'; g.locator('.modE summary').first.click(); foto('caderno-aberto'); g.click('[data-a=back]')
    g.evaluate("(() => { const D = Date, d = 864e5; window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + d) } static now() { return D.now() + d } } })()")
    g.click('nav [data-v=aprender]'); g.click('nav [data-v=hoje]'); foto('hoje-amanha'); g.click('.agora[data-a=revisar]'); foto('revisao')
    for _ in range(200):
        if g.locator('.end').count(): break
        responde(g); g.click('[data-a=lisSegue]')
    foto('revisao-fim'); g.click('.end [data-a=back]')
    g.click('[data-a=raio]'); foto('relampago'); g.locator('[data-a=raioR]').first.click(); foto('relampago-depois'); g.click('.bar [data-a=back]')
    if g.locator('[data-a=jornada]').count(): g.click('[data-a=jornada]'); g.locator('[data-a=etapa]').first.click(); foto('jornada'); g.click('[data-a=back]')
    g.click('[data-a=ajustes]'); foto('ajustes')
    antes = g.evaluate("localStorage.getItem('app:prog')"); g.reload(); g.wait_for_selector('#app > *'); assert antes and antes == g.evaluate("localStorage.getItem('app:prog')"), 'o progresso não ficou guardado'
    print('exercícios testados:', ', '.join(sorted(tipos - {'outro'})))
sys.exit(0 if abre(teste, tema, int(w), int(h)) else 1)
