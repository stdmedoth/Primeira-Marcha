// A repetição espaçada, com os dias passando: node testes/revisao.mjs
import assert from 'node:assert/strict'
globalThis.window = { Native: { putMany() {}, loadAll: () => '[]', del() {} } }
const { db, cfg } = await import('../src/nucleo/store.js'), R = await import('../src/nucleo/revisao.js')
const D = Date; let agora = +new D('2027-01-10T15:00:00'); globalThis.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(agora) } static now() { return agora } }
const passa = n => { agora = R.somaDias(agora, n) }, sim = () => true, c = id => db.cards.get(id), dias = id => R.emDias(c(id))
R.responde('acertei', true); assert.equal(R.caderno(sim).length, 0, 'acerto de primeira não entra no caderno')
R.responde('x', false); assert.equal(dias('x'), 1, 'erro volta amanhã'); assert.deepEqual(R.paraHoje(sim), [])
R.responde('x', true); assert.equal(R.seguidos(c('x')), 0, 'acerto adiantado não conta'); assert.equal(dias('x'), 1)
const I = []; for (let i = 0; i < R.ACERTOS; i++) { passa(dias('x')); assert.deepEqual(R.paraHoje(sim), ['x']); R.responde('x', true); I.push(dias('x')) }
assert.ok(I[0] > 1 && I[1] > I[0], 'os intervalos crescem: ' + I); assert.ok(R.dominada(c('x'))); assert.equal(R.caderno(sim).length, 0); assert.equal(R.revistosHoje(), 1)
R.responde('x', false); assert.equal(R.seguidos(c('x')), 0, 'errar uma dominada recomeça'); assert.equal(dias('x'), 1)
cfg.prova = new D(R.somaDias(agora, 4)).toLocaleDateString('sv'); passa(1); R.responde('x', true); assert.ok(dias('x') <= 2, 'com a prova perto, volta até a véspera'); passa(2); assert.deepEqual(R.paraHoje(sim), ['x'])
db.cards.set('velho', { id: 'velho', fsrs: c('x').fsrs, certo: 1, errado: 1, ult: 0, at: 1 }); assert.equal(R.seguidos(c('velho')), 0, 'cartão antigo continua valendo')
console.log('PASSOU repetição espaçada. Intervalos depois dos acertos:', I.join(', '), 'dias')
