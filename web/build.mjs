// Junta tudo em um arquivo só: app/src/main/assets/index.html
//   node build.mjs               para o Android
//   node build.mjs --navegador   também cria navegador.html, que abre no Chrome sem celular
import { build } from 'esbuild'
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { createHash } from 'node:crypto'
import { CONFIG } from './app.config.mjs'
const aqui = p => new URL(p, import.meta.url).pathname, esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const r = await build({ entryPoints: [aqui('src/main.js')], bundle: true, minify: true, write: false, outdir: 'out', format: 'iife', target: 'chrome100', charset: 'utf8', legalComments: 'none', loader: { '.woff2': 'dataurl' } })
const js = r.outputFiles.find(f => f.path.endsWith('.js')).text.replace(/<\/script/gi, '<\\/script'), css = r.outputFiles.find(f => f.path.endsWith('.css')).text
const monta = (antes = '', csp = '', cabeca = '') => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data: blob:${csp}">
<title>${esc(CONFIG.nome)}</title>${cabeca}<style>${css}</style></head><body>
<div id="app"></div><div id="layer"></div><div id="toast" role="status"></div><input type="file" id="file" hidden>
${antes}<script>${js}</script></body></html>`
const html = monta(); mkdirSync(aqui('../app/src/main/assets'), { recursive: true }); writeFileSync(aqui('../app/src/main/assets/index.html'), html)
if (process.argv.includes('--navegador')) writeFileSync(aqui('navegador.html'), monta(`<script>${readFileSync(aqui('navegador.js'), 'utf8')}</script>`))
// A versão do navegador, publicada junto com o site: abre em qualquer celular, instala como app e funciona sem internet.
const ponte = readFileSync(aqui('navegador.js'), 'utf8')
const web = monta(`<script>${ponte}</script>`, `; connect-src 'self'; manifest-src 'self'; worker-src 'self'`, `<meta name="description" content="${esc(CONFIG.slogan)}"><meta name="theme-color" content="#EAEEF7"><link rel="manifest" href="manifesto.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-192.png"><meta name="apple-mobile-web-app-capable" content="yes">`).replace('img-src data:', "img-src 'self' data:").replace(/<\/body><\/html>$/, () => `<script>if (location.protocol === 'https:' && parent === window) navigator.serviceWorker?.register('sw.js')</script></body></html>`)
mkdirSync(aqui('../site/app'), { recursive: true }); writeFileSync(aqui('../site/app/index.html'), web)
writeFileSync(aqui('../site/app/manifesto.webmanifest'), JSON.stringify({ name: CONFIG.nome, short_name: CONFIG.nome, description: CONFIG.slogan, lang: 'pt-BR', start_url: './', scope: './', display: 'standalone', background_color: '#EAEEF7', theme_color: '#EAEEF7', icons: [192, 512].map(n => ({ src: `icone-${n}.png`, sizes: `${n}x${n}`, type: 'image/png', purpose: 'any maskable' })) }, null, 1))
writeFileSync(aqui('../site/app/sw.js'), readFileSync(aqui('site/sw.js'), 'utf8').replace('__VERSAO__', createHash('sha1').update(web).digest('hex').slice(0, 10)))
// O site com a apresentação, a política de privacidade e a exclusão de conta, que a Play Store exige.
const p = await build({ entryPoints: [aqui('site/pagina.css')], bundle: true, minify: true, write: false, outdir: 'out', loader: { '.woff2': 'dataurl' } }), pc = p.outputFiles[0].text
const troca = s => s.replace('/*CSS*/', () => pc).replaceAll('__NOME__', esc(CONFIG.nome)).replaceAll('__ID__', CONFIG.id).replaceAll('__AUTOR__', esc(CONFIG.autor)).replaceAll('__SLOGAN__', esc(CONFIG.slogan)).replaceAll('__AVISO__', esc(CONFIG.aviso)).replaceAll('__DATA__', new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }))
// A apresentação é montada com os personagens, símbolos e placas do próprio app.
const tmp = mkdtempSync(tmpdir() + '/site-') + '/inicio.mjs'; await build({ entryPoints: [aqui('site/inicio.js')], bundle: true, format: 'esm', platform: 'node', outfile: tmp, logLevel: 'error' })
const pedaco = (a, b) => { const s = readFileSync(aqui('src/style.css'), 'utf8'), i = s.indexOf(a), f = s.indexOf(b, i); if (i < 0 || f < 0) throw new Error('style.css mudou: não achei ' + a); return s.slice(i, f) }
writeFileSync(aqui('../site/index.html'), troca((await import(tmp)).pagina(pedaco('/* personagens */', '/* navegação e telas */') + pedaco('/* ===== Movimento e cenário ===== */', '/* hoje */'))))
for (const [de, para] of [['privacidade', 'privacidade/'], ['excluir-conta', 'excluir-conta/']]) { mkdirSync(aqui('../site/' + para), { recursive: true }); writeFileSync(aqui(`../site/${para}index.html`), troca(readFileSync(aqui(`site/${de}.html`), 'utf8'))) }
console.log('index.html', (html.length / 1e6).toFixed(2), 'MB')
