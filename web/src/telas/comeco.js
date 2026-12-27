// Primeira abertura: o que é, a data da prova e o ritmo. Curto, e dá para pular.
import { cfg, setCfg } from '../nucleo/store.js'
import { boneco } from '../nucleo/elenco.js'
import { CONFIG } from '../../app.config.mjs'
import { CURSOS } from '../conteudo/index.js'
import { rua } from '../conteudo/simbolos.js'
export const METAS = [[10, 'Leve', 'uns 5 minutos'], [20, 'Firme', 'uns 10 minutos'], [40, 'Forte', 'uns 20 minutos']]
export function comeco(U) {
  const { V, A, draw, tab, esc } = U
  V.comeco = v => {
    const p = v.p || 0, cab = (h, t, s, alto) => `<div class="falaC ${alto ? 'alto' : ''}"><span class="quemb">${boneco(CONFIG.guia, { h })}</span><div><h1>${t}</h1><p>${s}</p></div></div>`
    const T = [
      () => `<div class="abre"><div class="turma" aria-hidden="true">${CURSOS.map((c, i) => `<span style="--c:${c.cor};--i:${i}">${boneco(c.guia, { cab: true })}</span>`).join('')}</div><h1>${esc(CONFIG.nome)}</h1><p>${esc(CONFIG.slogan)}</p></div>${rua('#FF7A5C')}` + '<div class="pe"><button class="cta wide" data-a="obVai">Começar</button></div>',
      () => cab('ok', 'Quando é a sua prova?', 'Eu conto os dias que faltam e ajusto os lembretes.') + `<label class="fld"><span>Data da prova</span><input type="date" id="obd" min="${new Date().toLocaleDateString('sv')}" value="${esc(cfg.prova || '')}"></label><div class="pe"><button class="cta wide" data-a="obData">Continuar</button><button class="ghost" data-a="obVai">Ainda não marquei</button></div>`,
      () => cab('pensa', 'Quanto por dia?', 'Dá para mudar depois, em Ajustes.') + `<div class="opts">${METAS.map(([n, t, s]) => `<button data-a="obMeta" data-v="${n}"><b>${t}</b><small>${n} perguntas por dia, ${s}</small></button>`).join('')}</div>`,
    ]
    return `<div class="ob">${p ? `<div class="bar"><span></span><button class="ghost" data-a="obPula">Pular</button></div>` : ''}${T[p]()}</div>`
  }
  const fim = () => { setCfg({ pronto: Date.now() }); tab('hoje'); U.replan() }
  Object.assign(A, {
    obVai: () => { const v = U.top(); v.p = (v.p || 0) + 1; draw(true) }, obPula: fim,
    obData: () => { const d = document.querySelector('#obd').value; if (!d) return U.toast('Escolha a data, ou toque em “Ainda não marquei”.'); setCfg({ prova: d }); A.obVai() },
    obMeta: n => { setCfg({ meta: +n }); fim() },
  })
}
