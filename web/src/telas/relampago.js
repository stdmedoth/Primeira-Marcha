// Placa relâmpago: 60 segundos, uma placa atrás da outra. Vale treino e recorde, não entra no caderno de erros.
import { cfg, setCfg } from '../nucleo/store.js'
import { conta, PONTOS } from '../nucleo/progresso.js'
import { mistura } from '../nucleo/pergunta.js'
import { som } from '../nucleo/som.js'
import { confetti } from '../nucleo/fx.js'
import { boneco } from '../nucleo/elenco.js'
import { figura } from '../conteudo/figuras.js'
import { ACERVO } from '../conteudo/acervo.js'
const TEMPO = 60, PERDE = 3
export function relampago(U) {
  const { V, A, COR, go, draw, btnIc, esc, pl } = U, P = ACERVO.itens.filter(x => x.nome.length < 36)
  let R = null, tique
  const nova = () => { if (!R.saco.length) R.saco = mistura(P); const x = R.saco.pop(); R.x = x; R.dada = null; R.ops = mistura([x, ...mistura(P.filter(y => y.grupo === x.grupo && y !== x)).slice(0, 3)]) }
  COR.relampago = () => '#FFC445'
  V.relampago = () => {
    if (R.fim) return `<div class="end"><span class="quemb grande entra">${boneco('nina', { h: R.bateu || R.ok > 9 ? 'feliz' : 'ok' })}</span><h1>${R.bateu ? 'Novo recorde!' : pl(R.ok, 'placa', 'placas')}</h1><p>${R.bateu ? `${pl(R.ok, 'placa certa', 'placas certas')} em um minuto.` : `Seu recorde é ${cfg.raio || 0}.`} ${R.err.length ? 'Olhe de novo as que escaparam:' : ''}</p>${R.err.length ? `<div class="escapou">${R.err.slice(0, 4).map(x => `<div>${figura(x.fig)}<small>${esc(x.nome)}</small></div>`).join('')}</div>` : ''}<button class="cta" data-a="raio">Jogar de novo</button><button class="ghost left" data-a="back">Voltar</button></div>`
    return `<div class="bar">${btnIc('back', 'x', 'Sair')}<div class="prog raioT"><i id="raioB"></i></div><b class="rel" id="raioN" role="timer"></b></div><article class="face raioF"><div class="entre"><b class="placar">${R.ok}</b>${R.run > 2 ? `<span class="combo">${R.run} seguidas</span>` : ''}</div><div class="figura">${figura(R.x.fig)}</div><div class="opts">${R.ops.map((x, i) => `<button data-a="raioR" data-v="${i}" ${R.dada ? 'disabled' : ''} class="${!R.dada ? '' : x === R.x ? 'ok' : x === R.dada ? 'no' : ''}">${esc(x.nome)}</button>`).join('')}</div></article>`
  }
  const acaba = () => { clearInterval(tique); R.fim = true; R.bateu = R.ok > (cfg.raio || 0); if (R.bateu) setCfg({ raio: R.ok }); if (R.n) conta({ n: R.n, ok: R.ok, xp: R.ok * PONTOS.certa }); som(R.bateu ? 'medalha' : 'fim'); if (R.bateu) confetti(true); draw(true) }
  U.after.relampago = () => {
    clearInterval(tique); if (R.fim) return
    const f = () => { const b = document.querySelector('#raioB'); if (!b) return clearInterval(tique); const s = Math.max(0, (R.ate - Date.now()) / 1000); b.style.width = s / TEMPO * 100 + '%'; const n = document.querySelector('#raioN'); n.textContent = Math.ceil(s); n.classList.toggle('pouco', s < 10); if (!s) acaba() }
    f(); tique = setInterval(f, 200)
  }
  A.raio = () => { R = { saco: [], ok: 0, n: 0, run: 0, err: [], ate: Date.now() + TEMPO * 1000 }; nova(); U.top().s === 'relampago' ? draw(true) : go('relampago') }
  A.raioR = i => {
    if (R.dada) return; R.dada = R.ops[+i]; R.n++; const ok = R.dada === R.x, eu = R
    if (ok) { R.ok++; R.run++ } else { R.run = 0; R.err.push(R.x); R.ate -= PERDE * 1000 }
    som(ok ? 'certo' : 'errado', R.run); draw()
    setTimeout(() => { if (R === eu && !R.fim && U.top().s === 'relampago') { nova(); draw(true) } }, ok ? 380 : 1100)
  }
}
