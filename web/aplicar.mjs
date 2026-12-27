// Leva o que está em app.config.mjs para o lado Android: node aplicar.mjs
// Troca nome, identificador (e a pasta do Kotlin) e a cor do ícone. Pode rodar quantas vezes quiser.
import { readFileSync, writeFileSync, readdirSync, statSync, renameSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { CONFIG as C } from './app.config.mjs'
const raiz = new URL('..', import.meta.url).pathname, reg = join(raiz, 'web/aplicado.json'), era = JSON.parse(readFileSync(reg, 'utf8')), agora = { nome: C.nome, id: C.id, corIcone: C.corIcone }
const morre = m => { console.error('ERRO:', m); process.exit(1) }
if (!/^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)+$/.test(C.id)) morre('o id precisa ser como app.meucurso: só letras minúsculas e números, com pelo menos um ponto')
if (C.id.split('.').some(x => ['in', 'is', 'as', 'do', 'if', 'for', 'fun', 'val', 'var', 'new', 'int', 'class', 'package', 'object', 'interface', 'when', 'try', 'this', 'null', 'true', 'false', 'public', 'import'].includes(x))) morre('o id tem uma palavra reservada do Kotlin ou do Java')
if (!C.nome.trim() || C.nome.length > 30) morre('o nome precisa ter de 1 a 30 letras (limite da Play Store)'); if (/["\\<>&$`':/?*|#]/.test(C.nome)) morre('o nome só pode ter letras, números, espaço, ponto, vírgula e hífen')
if (!/^#[0-9A-Fa-f]{6}$/.test(C.corIcone)) morre('corIcone precisa ser como #FFC445')
const kt = id => join(raiz, 'app/src/main/kotlin', ...id.split('.'))
if (era.id !== agora.id) { mkdirSync(dirname(kt(agora.id)), { recursive: true }); renameSync(kt(era.id), kt(agora.id)); for (let d = dirname(kt(era.id)); d !== join(raiz, 'app/src/main/kotlin') && existsSync(d) && !readdirSync(d).length; d = dirname(d)) rmSync(d, { recursive: true }) }
const lista = d => readdirSync(d).flatMap(n => { const p = join(d, n); return ['node_modules', '.git', 'build'].includes(n) ? [] : statSync(p).isDirectory() ? lista(p) : [p] })
// Só o lado Android, o GitHub e o servidor. As telas leem o app.config.mjs direto.
const F = [...lista(join(raiz, 'app/src/main/kotlin')), ...lista(join(raiz, 'app/src/main/res/values')), join(raiz, 'app/src/main/res/drawable/ic_fundo.xml'), join(raiz, 'app/src/main/AndroidManifest.xml'), join(raiz, 'app/build.gradle.kts'), join(raiz, 'settings.gradle.kts'), ...lista(join(raiz, '.github')), ...lista(join(raiz, 'nuvem')), join(raiz, 'docs/4-PUBLICAR.md')]
let n = 0
for (const f of F) { const s = readFileSync(f, 'utf8'), t = s.replaceAll(era.id, agora.id).replaceAll(era.nome, agora.nome).replaceAll(era.corIcone, agora.corIcone); if (s !== t) { writeFileSync(f, t); n++ } }
writeFileSync(reg, JSON.stringify(agora, null, 2) + '\n'); console.log(`${agora.nome} (${agora.id}): ${n} arquivos mudaram.`)
if (era.id !== agora.id) console.log('O id mudou. Se o app já está na Play Store, volte atrás: para o Google isto é outro app.')
