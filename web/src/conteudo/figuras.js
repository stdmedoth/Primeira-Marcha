// Figuras em SVG. No conteúdo, use pelo nome:
//   'R-1', 'A-18', 'S-4'            placas do Anexo II do CTB (placas.json, gerado por importa/placas.py)
//   'vel:80'                        velocidade máxima com o número que você quiser
//   'cruz:A baixo cima, B direita esquerda'   cruzamento visto de cima
//   'linha:seca' (cont, dupla, mista, branca, brancacont)   faixas no chão
//   'agente:todos' (lados, frente, devagar, siga), 'gesto:esq' (dir, para), 'painel:oleo', 'semaforo:verde', 'chao:retencao'
import DESENHO from './placas.json' with { type: 'json' }
const V = '#C8102E', K = '#111', A = '#FFC20E', B = '#fff', PELE = '#8A4F2D'
const svg = (d, alt, vb = '0 0 100 100') => `<svg class="fig" viewBox="${vb}" role="img" aria-label="${alt}">${d}</svg>`
const txt = (t, x, y, s, f = K) => `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-weight="700" font-size="${s}" text-anchor="middle" fill="${f}">${t}</text>`
const velocidade = n => `<circle cx="50" cy="50" r="50" fill="${V}"/><circle cx="50" cy="50" r="40" fill="${B}"/>${txt(n, 50, 61, String(n).length > 2 ? 33 : 40)}${txt('km/h', 50, 75, 12)}`

export const PLACA = {
  'R-1': 'Parada obrigatória', 'R-2': 'Dê a preferência', 'R-3': 'Sentido proibido', 'R-4a': 'Proibido virar à esquerda', 'R-4b': 'Proibido virar à direita', 'R-5a': 'Proibido retornar à esquerda', 'R-5b': 'Proibido retornar à direita',
  'R-6a': 'Proibido estacionar', 'R-6b': 'Estacionamento regulamentado', 'R-6c': 'Proibido parar e estacionar', 'R-7': 'Proibido ultrapassar', 'R-8a': 'Proibido mudar de faixa da esquerda para a direita', 'R-8b': 'Proibido mudar de faixa da direita para a esquerda',
  'R-9': 'Proibido trânsito de caminhões', 'R-10': 'Proibido trânsito de veículos automotores', 'R-11': 'Proibido trânsito de veículos de tração animal', 'R-12': 'Proibido trânsito de bicicletas', 'R-13': 'Proibido trânsito de tratores e máquinas de obras',
  'R-14': 'Peso bruto total máximo permitido', 'R-15': 'Altura máxima permitida', 'R-16': 'Largura máxima permitida', 'R-17': 'Peso máximo permitido por eixo', 'R-18': 'Comprimento máximo permitido', 'R-19': 'Velocidade máxima permitida',
  'R-20': 'Proibido acionar buzina ou sinal sonoro', 'R-21': 'Alfândega', 'R-22': 'Uso obrigatório de corrente', 'R-23': 'Conserve-se à direita', 'R-24a': 'Sentido de circulação da via', 'R-24b': 'Passagem obrigatória',
  'R-25a': 'Vire à esquerda', 'R-25b': 'Vire à direita', 'R-25c': 'Siga em frente ou à esquerda', 'R-25d': 'Siga em frente ou à direita', 'R-26': 'Siga em frente', 'R-27': 'Ônibus, caminhões e veículos de grande porte, mantenham-se à direita',
  'R-28': 'Duplo sentido de circulação', 'R-29': 'Proibido trânsito de pedestres', 'R-30': 'Pedestre, ande pela esquerda', 'R-31': 'Pedestre, ande pela direita', 'R-32': 'Circulação exclusiva de ônibus', 'R-33': 'Sentido de circulação na rotatória',
  'R-34': 'Circulação exclusiva de bicicletas', 'R-35a': 'Ciclista, transite à esquerda', 'R-35b': 'Ciclista, transite à direita', 'R-36a': 'Ciclistas à esquerda, pedestres à direita', 'R-36b': 'Pedestres à esquerda, ciclistas à direita',
  'R-37': 'Proibido trânsito de motocicletas, motonetas e ciclomotores', 'R-38': 'Proibido trânsito de ônibus', 'R-39': 'Circulação exclusiva de caminhões', 'R-40': 'Trânsito proibido a carros de mão',
  'A-1a': 'Curva acentuada à esquerda', 'A-1b': 'Curva acentuada à direita', 'A-2a': 'Curva à esquerda', 'A-2b': 'Curva à direita', 'A-3a': 'Pista sinuosa à esquerda', 'A-3b': 'Pista sinuosa à direita', 'A-4a': 'Curva acentuada em S à esquerda', 'A-4b': 'Curva acentuada em S à direita', 'A-5a': 'Curva em S à esquerda', 'A-5b': 'Curva em S à direita',
  'A-6': 'Cruzamento de vias', 'A-7a': 'Via lateral à esquerda', 'A-7b': 'Via lateral à direita', 'A-8': 'Interseção em T', 'A-9': 'Bifurcação em Y', 'A-10a': 'Entroncamento oblíquo à esquerda', 'A-10b': 'Entroncamento oblíquo à direita', 'A-11a': 'Junções sucessivas contrárias, primeira à esquerda', 'A-11b': 'Junções sucessivas contrárias, primeira à direita',
  'A-12': 'Interseção em círculo', 'A-13a': 'Confluência à esquerda', 'A-13b': 'Confluência à direita', 'A-14': 'Semáforo à frente', 'A-15': 'Parada obrigatória à frente', 'A-16': 'Bonde', 'A-17': 'Pista irregular', 'A-18': 'Saliência ou lombada', 'A-19': 'Depressão', 'A-20a': 'Declive acentuado', 'A-20b': 'Aclive acentuado',
  'A-21a': 'Estreitamento de pista ao centro', 'A-21b': 'Estreitamento de pista à esquerda', 'A-21c': 'Estreitamento de pista à direita', 'A-21d': 'Alargamento de pista à esquerda', 'A-21e': 'Alargamento de pista à direita', 'A-22': 'Ponte estreita', 'A-23': 'Ponte móvel', 'A-25': 'Mão dupla adiante', 'A-26a': 'Sentido único', 'A-26b': 'Sentido duplo',
  'A-27': 'Área com desmoronamento', 'A-28': 'Pista escorregadia', 'A-29': 'Projeção de cascalho', 'A-30a': 'Trânsito de ciclistas', 'A-30b': 'Passagem sinalizada de ciclistas', 'A-30c': 'Trânsito compartilhado por ciclistas e pedestres', 'A-31': 'Trânsito de tratores ou maquinaria agrícola',
  'A-32a': 'Trânsito de pedestres', 'A-32b': 'Passagem sinalizada de pedestres', 'A-33a': 'Área escolar', 'A-33b': 'Passagem sinalizada de escolares', 'A-34': 'Crianças', 'A-35': 'Animais', 'A-36': 'Animais selvagens', 'A-37': 'Altura limitada', 'A-38': 'Largura limitada', 'A-39': 'Passagem de nível sem barreira', 'A-40': 'Passagem de nível com barreira', 'A-41': 'Cruz de Santo André',
  'A-42a': 'Início de pista dupla', 'A-42b': 'Fim de pista dupla', 'A-42c': 'Pista dividida', 'A-43': 'Aeroporto', 'A-44': 'Vento lateral', 'A-45': 'Rua sem saída', 'A-46': 'Peso bruto total limitado', 'A-47': 'Peso limitado por eixo', 'A-48': 'Comprimento limitado',
  'S-1': 'Área de estacionamento', 'S-2': 'Serviço telefônico', 'S-3': 'Serviço mecânico', 'S-4': 'Abastecimento', 'S-5': 'Pronto-socorro', 'S-6': 'Terminal rodoviário', 'S-7': 'Restaurante', 'S-8': 'Borracheiro', 'S-9': 'Hotel', 'S-10': 'Área de campismo', 'S-11': 'Aeroporto próximo', 'S-12': 'Transporte sobre água', 'S-13': 'Terminal ferroviário', 'S-14': 'Ponto de parada', 'S-15': 'Informação turística', 'S-16': 'Pedágio',
  'THC-05': 'Museu', 'THC-11': 'Biblioteca', 'TNA-05': 'Cachoeira', 'TNA-06': 'Patrimônio natural', 'TAR-03': 'Parque urbano',
}

// Faixas no chão, vistas de cima. O carro sobe pela pista da direita.
const carrinho = (x, y, c, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g})"><rect x="-10" y="-18" width="20" height="36" rx="6" fill="${c}"/><path d="M-7-8h14l-2-6h-10zM-6 9h12l-1 5h-10z" fill="#fff" opacity=".8"/></g>`
const asfalto = d => `<clipPath id="as"><rect width="200" height="200" rx="14"/></clipPath><g clip-path="url(#as)"><rect width="200" height="200" rx="14" fill="#BFE0B4"/><rect x="36" width="128" height="200" fill="#6B7088"/><path d="M42 0V200M158 0V200" stroke="#fff" stroke-width="3"/>${d}</g>`
const AM = '#FFD84D', risca = (x, cor, seca) => `<path d="M${x} 0V200" stroke="${cor}" stroke-width="4" ${seca ? 'stroke-dasharray="18 14"' : ''}/>`
const LINHA = { seca: risca(100, AM, 1), cont: risca(100, AM), dupla: risca(96, AM) + risca(104, AM), mista: risca(96, AM) + risca(104, AM, 1), branca: risca(100, B, 1), brancacont: risca(100, B) }
const ALT = { seca: 'linha amarela seccionada', cont: 'linha amarela contínua', dupla: 'duas linhas amarelas contínuas', mista: 'linha amarela contínua à esquerda e seccionada à direita', branca: 'linha branca seccionada', brancacont: 'linha branca contínua' }
const linha = k => LINHA[k] && svg(asfalto(LINHA[k] + (k.startsWith('b') ? `<g class="f-sobe b">${carrinho(70, 70, '#E2553D')}</g>` : `<g class="f-desce">${carrinho(70, 60, '#E2553D', 180)}</g>`) + `<g class="f-sobe">${carrinho(131, 140, '#3D50D8')}</g>`), `Pista vista de cima com ${ALT[k]}`, '0 0 200 200')
const zebra = (y, h) => [48, 66, 84, 102, 120, 138].map(x => `<rect x="${x}" y="${y}" width="11" height="${h}" fill="#fff"/>`).join('')
const CHAO = {
  retencao: ['Linha branca atravessada antes da faixa de pedestres', risca(100, B, 0).replace('0V200', '92V200') + '<rect x="42" y="82" width="116" height="8" fill="#fff"/>' + zebra(34, 34) + carrinho(131, 122, '#3D50D8')],
  conflito: ['Quadriculado amarelo no cruzamento', `<path d="M0 60H200V140H0z" fill="#6B7088"/><path d="M42 60h116v80H42zM42 86L68 60M42 112L94 60M42 138L120 60M66 140L146 60M92 140L158 74M118 140L158 100M144 140L158 126M158 86L132 60M158 112L106 60M158 138L80 60M134 140L54 60M108 140L42 74M82 140L42 100M56 140L42 126" stroke="${AM}" stroke-width="3" fill="none"/>`],
  zebrado: ['Área com listras inclinadas entre as pistas', `<path d="M100 20L122 100L100 180L78 100z" fill="#6B7088" stroke="${AM}" stroke-width="4"/><path d="M90 62L108 48M84 84L114 60M80 104L119 76M84 126L120 98M90 148L115 128" stroke="${AM}" stroke-width="5"/>`],
}
const chao = k => CHAO[k] && svg(asfalto(CHAO[k][1]), CHAO[k][0], '0 0 200 200')

// O agente, de frente. Os braços mudam conforme o gesto.
const braco = d => `<path d="${d}" fill="none" stroke="#2F4A8F" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`, mao = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="8.500" fill="${PELE}"/>`, seta = d => `<path class="f-pisca" d="${d}" fill="none" stroke="#E2553D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
const E0 = braco('M78 84L68 124') + mao(67, 131), D0 = braco('M122 84L132 124') + mao(133, 131)
const AGENTE = {
  todos: ['um braço erguido na vertical, palma para a frente', E0 + braco('M122 84L128 34') + mao(129, 25)],
  lados: ['os dois braços abertos na horizontal, palmas para a frente', braco('M78 84H26') + mao(17, 84) + braco('M122 84H174') + mao(183, 84)],
  frente: ['um braço estendido na horizontal, palma para a frente', E0 + braco('M122 84H174') + mao(183, 84)],
  devagar: ['um braço estendido na horizontal, com a palma para baixo, subindo e descendo', E0 + braco('M122 84H168') + `<ellipse cx="177" cy="85" rx="9" ry="5" fill="${PELE}"/>` + seta('M176 62V44M169 51l7-8 7 8M176 106V124M169 117l7 8 7-8')],
  siga: ['um braço levantado, com o antebraço indo em direção ao corpo', E0 + braco('M122 84L160 84L152 46') + mao(151, 37) + seta('M172 34Q160 12 134 22M143 14l-10 8 11 6')],
}
const agente = k => AGENTE[k] && svg(`<path d="M86 128h12v58H84zM102 128h12l2 58H102z" fill="#22305E"/><path d="M76 78Q100 66 124 78L120 134H80z" fill="#2F4A8F"/><path d="M80 78L94 72 96 134H81zM120 78L106 72 104 134H119z" fill="#D7F03C"/><path d="M79 112H96M104 112H121" stroke="#fff" stroke-width="6"/>${AGENTE[k][1]}<circle cx="100" cy="50" r="18" fill="${PELE}"/><path d="M80 42Q82 24 100 24Q118 24 120 42Q100 34 80 42z" fill="#2F4A8F"/><path d="M80 43Q100 34 120 43L117 48Q100 41 83 48z" fill="#171B3D"/><circle cx="93" cy="52" r="2.500" fill="#171B3D"/><circle cx="107" cy="52" r="2.500" fill="#171B3D"/><path d="M94 60Q100 63 106 60" stroke="#171B3D" stroke-width="2.500" fill="none"/>`, 'Agente de trânsito de frente, com ' + AGENTE[k][0], '0 0 200 200')

// Gesto do condutor: carro visto por trás, braço para fora da janela da esquerda.
const manga = d => `<path d="${d}" fill="none" stroke="#FFC445" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`
const GESTO = { esq: ['estendido na horizontal', manga('M66 92H24') + mao(15, 92)], dir: ['dobrado, com a mão para cima', manga('M66 92H34V56') + mao(34, 46)], para: ['estendido para baixo, subindo e descendo', manga('M66 94L36 122') + mao(30, 129) + seta('M14 96V78M8 85l6-8 6 8M14 150V168M8 161l6 8 6-8')] }
const gesto = k => GESTO[k] && svg(`<path d="M66 108L80 62Q82 56 90 56H150Q158 56 160 62L174 108z" fill="#3D50D8"/><path d="M80 100L90 66H150L160 100z" fill="#CFE3FF"/><circle cx="100" cy="84" r="11" fill="#171B3D"/><rect x="58" y="102" width="124" height="50" rx="12" fill="#3D50D8"/><rect x="66" y="114" width="20" height="12" rx="4" fill="#FF7A5C"/><rect x="154" y="114" width="20" height="12" rx="4" fill="#FF7A5C"/><rect x="100" y="126" width="40" height="14" rx="3" fill="#fff"/><rect x="66" y="150" width="20" height="18" rx="5" fill="#171B3D"/><rect x="154" y="150" width="20" height="18" rx="5" fill="#171B3D"/>${GESTO[k][1]}`, 'Carro visto por trás. O braço do condutor sai pela janela da esquerda, ' + GESTO[k][0], '0 0 200 200')

// Luzes do painel. O nome não aparece no aria-label, para não entregar a resposta.
const VM = '#FF5A48', AL = '#FFC833', T = (d, c, w = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const PAINEL = {
  oleo: ['Bico de almotolia com uma gota', T('M20 46L32 50V64H64L82 44L72 46L60 54H50V46M42 46H58M20 46V54L32 58', VM) + `<path d="M84 54q7 9 0 13q-7-4 0-13z" fill="${VM}"/>`],
  temperatura: ['Termômetro sobre ondas', T('M50 24V56M50 28H62M50 38H62M50 48H62', VM) + `<circle cx="50" cy="60" r="8" fill="${VM}"/>` + T('M20 66q7-6 14 0M66 66q7-6 14 0M20 78q7.500-6 15 0t15 0t15 0t15 0', VM)],
  bateria: ['Caixa com os sinais de mais e de menos', T('M20 38H80V72H20zM28 38V30H40V38M60 38V30H72V38M28 54H40M60 54H72M66 48V60', VM)],
  freio: ['Círculo com ponto de exclamação', T('M50 28a22 22 0 1 0 .1 0M22 30q-12 20 0 40M78 30q12 20 0 40M50 38V54', VM) + `<circle cx="50" cy="63" r="3.500" fill="${VM}"/>`],
  motor: ['Contorno de um motor', T('M30 40H40V32H34M40 32H58M50 32V40M40 40H60L68 48H74V42H80V66H74V60H68V68H42L34 60H30zM30 50H22M22 42V58', AL)],
  abs: ['Círculo com as letras ABS', T('M50 26a24 24 0 1 0 .1 0M20 28q-13 22 0 44M80 28q13 22 0 44', AL) + txt('ABS', 50, 56, 17, AL)],
  airbag: ['Pessoa sentada com um círculo à frente', `<circle cx="42" cy="28" r="7" fill="${VM}"/>` + T('M38 42L42 64H60L64 78M34 44L38 74', VM, 7) + `<circle cx="66" cy="44" r="12" fill="${VM}"/>`],
  cinto: ['Pessoa com uma faixa cruzada no peito', `<circle cx="50" cy="26" r="9" fill="${VM}"/>` + T('M34 74V50Q36 40 50 40Q64 40 66 50V74M38 44L64 74', VM, 6)],
}
const painel = k => PAINEL[k] && svg(`<rect x="2" y="2" width="96" height="96" rx="20" fill="#20243F"/>${PAINEL[k][1]}`, 'Luz acesa no painel: ' + PAINEL[k][0].toLowerCase())
const TRIANGULO = '<path d="M50 12L92 84H8z" fill="none" stroke="#E2553D" stroke-width="13" stroke-linejoin="round"/><path d="M50 12L92 84H8z" fill="none" stroke="#FFB4A3" stroke-width="3" stroke-linejoin="round"/><path d="M22 95H78" stroke="#5A6190" stroke-width="5" stroke-linecap="round"/>'
const OBRA = `<rect x="4" y="22" width="92" height="56" rx="5" fill="#FF8A1F" stroke="${K}" stroke-width="2.500"/>${txt('OBRAS', 50, 47, 19)}${txt('A 100 m', 50, 67, 15)}`, DESTINO = `<rect x="2" y="24" width="96" height="52" rx="5" fill="#12804A"/><rect x="5" y="27" width="90" height="46" rx="3" fill="none" stroke="#fff" stroke-width="2"/>${txt('Centro', 44, 46, 13, B)}${txt('Praia', 44, 65, 13, B)}<path d="M80 45V33M75 38l5-5 5 5M74 60h13M82 55l5 5-5 5" stroke="#fff" stroke-width="3" fill="none"/>`

const semaforo = cor => `<rect x="28" y="4" width="44" height="92" rx="12" fill="#2A2E45"/>${[['vermelho', 22, '#FF4B3A'], ['amarelo', 50, '#FFC833'], ['verde', 78, '#35C46F']].map(([n, y, c]) => `<circle cx="50" cy="${y}" r="11.500" ${n === cor ? 'class="f-luz"' : ''} fill="${n === cor ? c : '#4A4F6B'}"/>`).join('')}`

/** Quem passa primeiro: sem sinal, quem vem pela direita; e quem segue reto antes de quem vira à esquerda. */
const DIREITA = { baixo: 'direita', direita: 'cima', cima: 'esquerda', esquerda: 'baixo' }, reta = v => ({ baixo: 'cima', cima: 'baixo', esquerda: 'direita', direita: 'esquerda' })[v[1]] === v[2]
/** Cruzamento visto de cima. Cada veículo: letra, lado de onde vem e para onde vai. Ex.: "A baixo cima, B direita esquerda". Com `mov`, os carros andam, na ordem certa. */
function cruzamento(txt, mov) {
  const P = { baixo: [112, 176, 0], cima: [88, 24, 180], direita: [176, 88, 270], esquerda: [24, 112, 90] }, fim = { cima: [112, 14], baixo: [88, 186], esquerda: [14, 88], direita: [186, 112] }, C = ['#3D50D8', '#E2553D', '#2C9C63'], L = txt.split(',').map(s => s.trim().split(/\s+/))
  const segundo = L.length > 1 && (DIREITA[L[0][1]] === L[1][1] || !reta(L[0]) && reta(L[1]))
  const corpo = i => `<rect x="-10" y="-18" width="20" height="36" rx="6" fill="${C[i]}"/><path d="M-7-8h14l-2-6h-10z" fill="#fff" opacity=".8"/>`, nome = (n, x, y) => `<text x="${x}" y="${y + 6}" font-family="Arial, sans-serif" font-weight="700" font-size="16" text-anchor="middle" fill="#fff">${n}</text>`
  const carros = L.map(([n, de, para], i) => {
    const [x, y, g] = P[de], [a, b] = fim[para], reto = x === a || y === b, dx = de === 'baixo' || de === 'cima' ? 0 : de === 'direita' ? -26 : 26, dy = de === 'baixo' ? -26 : de === 'cima' ? 26 : 0
    const cam = reto ? `M${x + dx} ${y + dy}L${a} ${b}` : `M${x + dx} ${y + dy}Q${dx ? a : x} ${dx ? y : b} ${a} ${b}`, linha = `<path d="${cam}" fill="none" stroke="${C[i]}" stroke-width="5" stroke-dasharray="7 6" marker-end="url(#pt${i})"/><marker id="pt${i}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="3.600" markerHeight="3.600" orient="auto"><path d="M0 0l10 5-10 5z" fill="${C[i]}"/></marker>`
    if (!mov) return `${linha}<g transform="translate(${x} ${y}) rotate(${g})">${corpo(i)}</g>${nome(n, x, y)}`
    const [vx, vy] = [Math.sign(a - 100) * (Math.abs(a - 100) > 50 ? 40 : 0), Math.sign(b - 100) * (Math.abs(b - 100) > 50 ? 40 : 0)], anda = reto ? `M${x} ${y}L${a + vx} ${b + vy}` : `M${x} ${y}L${x + dx * 1.6} ${y + dy * 1.6}Q${dx ? a : x} ${dx ? y : b} ${a + vx} ${b + vy}`, vez = L.length < 2 || (i === 1) === segundo
    const m = r => `<animateMotion dur="5s" repeatCount="indefinite" path="${anda}" calcMode="linear" keyPoints="0;0;1;1" keyTimes="${vez ? '0;.12;.42;1' : '0;.5;.82;1'}" ${r}/>`
    return `<g opacity=".45">${linha}</g><g>${m('rotate="auto"')}<g transform="rotate(90)">${corpo(i)}</g></g><g>${m('')}${nome(n, 0, 0)}</g>`
  })
  return svg(`<clipPath id="cz"><rect width="200" height="200" rx="14"/></clipPath><g clip-path="url(#cz)"><rect width="200" height="200" fill="#BFE0B4"/><path d="M76 0h48v200H76zM0 76h200v48H0z" fill="#6B7088"/><path d="M100 0v70M100 130v70M0 100h70M130 100h70" stroke="#FFD84D" stroke-width="3" stroke-dasharray="9 7"/>${carros.join('')}</g>`, 'Cruzamento visto de cima. ' + L.map(([n, de, para]) => `Veículo ${n} vem de ${de} e segue para ${para}`).join('. '), '0 0 200 200')
}

/** Devolve o SVG da figura (`mov` põe os carros do cruzamento para andar), ou vazio se ela não existe (o `node confere.mjs` acusa). */
export function figura(nome, mov) {
  if (!nome) return ''
  if (nome === 'R-19') return svg(velocidade(60), 'Placa de trânsito')
  if (DESENHO[nome]) return svg(DESENHO[nome], 'Placa de trânsito')
  if (nome === 'triangulo') return svg(TRIANGULO, 'Triângulo de sinalização')
  if (nome === 'obra') return svg(OBRA, 'Placa retangular laranja')
  if (nome === 'destino') return svg(DESTINO, 'Placa retangular verde com nomes de lugares e setas')
  const [k, v] = nome.split(/:(.*)/), f = { cruz: cruzamento, linha, chao, agente, gesto, painel }[k]
  if (f) return f(v, mov) || ''
  if (k === 'vel') return svg(velocidade(v), 'Placa de trânsito')
  if (k === 'semaforo') return svg(semaforo(v), 'Semáforo com a luz ' + (v === 'amarelo' ? 'amarela' : v === 'vermelho' ? 'vermelha' : v) + ' acesa')
  return ''
}
