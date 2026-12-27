// Ajustes, cópia de segurança, sobre e fontes.
import { N, cfg, setCfg, exportAll, importAll } from '../nucleo/store.js'
import { CONFIG } from '../../app.config.mjs'
import { METAS } from './comeco.js'
export function ajustes(U) {
  const { V, A, btnIc, seg, esc, draw, toast, fail, sheet } = U
  const site = p => { try { const b = N.pagina?.(); return b ? b.replace(/\/?$/, '/') + (p && p + '/') : '' } catch { return '' } }
  U.politica = () => site('privacidade')
  const chave = (k, t, on) => `<label class="chk entre"><span>${t}</span><input type="checkbox" data-c="${k}" ${on ? 'checked' : ''}></label>`
  V.ajustes = () => `<div class="bar">${btnIc('back', 'volta', 'Voltar')}<h2>Ajustes</h2></div><main class="form">
    ${U.account()}
    <section class="block"><h2>Estudo</h2><label class="fld"><span>Data da prova</span><input type="date" data-c="prova" value="${esc(cfg.prova || '')}"></label><div class="fld"><span>Meta por dia</span>${seg('ajMeta', METAS.map(([n]) => [n, `${n} perguntas`]), cfg.meta)}</div>${CONFIG.prova.dobro ? chave('dobro', CONFIG.prova.dobro, cfg.dobro) : ''}${U.blocoLembrete()}</section>
    <section class="block"><h2>Aparência e som</h2><div class="fld"><span>Tema</span>${seg('ajTema', [['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Escuro']], cfg.theme)}</div>${chave('som', 'Sons', cfg.som !== 'off')}${chave('vibra', 'Vibração', cfg.vibra)}${chave('anim', 'Animações', cfg.anim !== 'off')}</section>
    <section class="block"><h2>Seus dados</h2><p class="tip">A cópia guarda seu progresso em um arquivo.</p><div class="row two"><button class="soft" data-a="bkSalva">Salvar cópia</button><button class="soft" data-a="bkAbre">Restaurar</button></div></section>
    <section class="block"><h2>Sobre e fontes</h2><p>${esc(CONFIG.aviso)}</p>${CONFIG.fontes.map(([t, u]) => `<button class="mini" data-a="abre" data-v="${esc(u)}">${esc(t)}</button>`).join('')}${site('') ? `<button class="mini" data-a="abre" data-v="${esc(site(''))}">Página do app</button>` : ''}${U.politica() ? `<button class="mini" data-a="abre" data-v="${esc(U.politica())}">Política de privacidade</button>` : ''}${N.contato?.() ? '<button class="mini" data-a="relatar">Relatar um problema</button>' : ''}</section></main>`
  document.addEventListener('change', e => {
    const k = e.target.dataset?.c, t = e.target; if (!k) return
    setCfg({ [k]: t.type !== 'checkbox' ? t.value : k === 'vibra' || k === 'dobro' ? t.checked : t.checked ? 'on' : 'off' }); if (k === 'anim') draw(); U.replan()
  })
  window.__saved = ok => ok ? toast('Cópia salva') : toast('Não consegui salvar a cópia.', true)
  Object.assign(A, {
    ajTema: t => { setCfg({ theme: t }); draw() }, ajMeta: n => { setCfg({ meta: +n }); draw() }, abre: u => N.site(u),
    bkSalva: () => N.save(`${CONFIG.nome} ${new Date().toLocaleDateString('sv')}.json`, exportAll(CONFIG.id)),
    bkAbre: () => { const f = document.querySelector('#file'); f.accept = ''; f.value = ''; f.onchange = async () => { try { importAll(JSON.parse(await f.files[0].text()), CONFIG.id); draw(); toast('Progresso restaurado') } catch (e) { fail(e instanceof SyntaxError ? new Error('Este arquivo não é uma cópia deste app.') : e) } }; f.click() },
    relatar: () => { if (!N.escrever(`${CONFIG.nome}: relato`, `Conte o que aconteceu, ou a sua ideia:\n\n\n\n---\n${N.versao?.() || ''}${U.falha ? '\nÚltima falha: ' + U.falha : ''}`)) toast('Não achei um app de e-mail neste celular.', true) },
  })
  void sheet
}
