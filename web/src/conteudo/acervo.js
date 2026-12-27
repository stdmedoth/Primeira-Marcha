// Catálogo para consultar e treinar: placas. Cada linha: [figura, o que ela pede]. O nome vem de figuras.js.
import { PLACA } from './figuras.js'
const reg = `R-1|Pare sempre, mesmo sem ninguém vindo. Só siga quando for seguro.
R-2|Reduza e dê passagem a quem vem na outra via. Pare, se for preciso.
R-3|Não entre na via por este lado.
R-4a|Não vire à esquerda. O retorno por ali também não pode.
R-4b|Não vire à direita neste ponto.
R-5a|Não faça o retorno pela esquerda. Siga até um lugar permitido.
R-5b|Não faça o retorno pela direita.
R-6a|Não estacione. Parar só para alguém subir ou descer é permitido.
R-6b|Pode estacionar, conforme a informação da placa.
R-6c|Não estacione nem pare, nem por um instante.
R-7|Não ultrapasse neste trecho.
R-8a|Não passe da faixa da esquerda para a da direita.
R-8b|Não passe da faixa da direita para a da esquerda.
R-9|Caminhões não podem entrar.
R-10|Nenhum veículo com motor pode entrar.
R-11|Carroças e charretes não podem entrar.
R-12|Bicicletas não podem entrar.
R-13|Tratores e máquinas de obras não podem entrar.
R-14|O veículo com a carga não pode pesar mais que isso.
R-15|Veículos mais altos que isso não passam.
R-16|Veículos mais largos que isso não passam.
R-17|Cada eixo não pode carregar mais que esse peso.
R-18|Veículos mais compridos que isso não passam.
R-19|Não passe da velocidade indicada. Com chuva ou perigo, vá mais devagar.
R-20|Não buzine neste trecho.
R-21|Há uma alfândega: a parada é obrigatória para a fiscalização.
R-22|Use correntes nos pneus para continuar.
R-23|Fique na faixa da direita.
R-24a|A via vai neste sentido.
R-24b|Passe pelo lado que a seta mostra.
R-25a|Vire à esquerda. É o único movimento permitido.
R-25b|Vire à direita. É o único movimento permitido.
R-25c|Siga em frente ou vire à esquerda.
R-25d|Siga em frente ou vire à direita.
R-26|Siga em frente. Não vire para nenhum lado.
R-27|Ônibus, caminhões e veículos grandes ficam na direita.
R-28|A via tem os dois sentidos: vem trânsito de frente.
R-29|Quem está a pé não pode passar.
R-30|Pedestres andam pelo lado esquerdo.
R-31|Pedestres andam pelo lado direito.
R-32|Só ônibus usam esta faixa ou via.
R-33|Contorne a rotatória no sentido das setas.
R-34|Só bicicletas usam este espaço.
R-35a|Ciclistas andam pelo lado esquerdo.
R-35b|Ciclistas andam pelo lado direito.
R-36a|Ciclistas à esquerda, pedestres à direita.
R-36b|Pedestres à esquerda, ciclistas à direita.
R-37|Motos, motonetas e ciclomotores não podem entrar.
R-38|Ônibus não podem entrar.
R-39|Só caminhões usam esta faixa ou via.
R-40|Carros de mão não podem entrar.`
const adv = `A-1a|Curva fechada à esquerda. Reduza bastante antes dela.
A-1b|Curva fechada à direita. Reduza bastante antes dela.
A-2a|Curva à esquerda adiante.
A-2b|Curva à direita adiante.
A-3a|Três ou mais curvas seguidas, a primeira à esquerda.
A-3b|Três ou mais curvas seguidas, a primeira à direita.
A-4a|Duas curvas fechadas seguidas, a primeira à esquerda.
A-4b|Duas curvas fechadas seguidas, a primeira à direita.
A-5a|Duas curvas seguidas, a primeira à esquerda.
A-5b|Duas curvas seguidas, a primeira à direita.
A-6|Duas vias se cruzam adiante. Olhe os dois lados.
A-7a|Uma via entra pela esquerda.
A-7b|Uma via entra pela direita.
A-8|A sua via termina em outra. Você terá de virar.
A-9|A via se divide em duas.
A-10a|Uma via entra pela esquerda, em diagonal.
A-10b|Uma via entra pela direita, em diagonal.
A-11a|Duas vias entram em lados opostos, primeiro à esquerda.
A-11b|Duas vias entram em lados opostos, primeiro à direita.
A-12|Há uma rotatória adiante. Reduza e prepare-se para ceder.
A-13a|Outra via se junta à sua, vinda da esquerda.
A-13b|Outra via se junta à sua, vinda da direita.
A-14|Há um semáforo adiante. Prepare-se para parar.
A-15|Há uma placa PARE adiante. Comece a reduzir.
A-16|Há circulação de bondes adiante.
A-17|O piso é ruim adiante. Reduza.
A-18|Há uma lombada adiante. Reduza.
A-19|A pista afunda adiante. Reduza.
A-20a|Descida forte. Use marcha reduzida e nunca ponto morto.
A-20b|Subida forte. Reduza a marcha antes dela.
A-21a|A pista estreita dos dois lados.
A-21b|A pista estreita pelo lado esquerdo.
A-21c|A pista estreita pelo lado direito.
A-21d|A pista alarga pelo lado esquerdo.
A-21e|A pista alarga pelo lado direito.
A-22|A ponte é mais estreita que a pista.
A-23|A ponte pode abrir. Prepare-se para parar.
A-25|A mão única acaba: virão veículos de frente.
A-26a|A via que cruza a sua é de mão única.
A-26b|A via que cruza a sua é de mão dupla.
A-27|Pedras podem cair na pista.
A-28|A pista escorrega. Reduza e não freie de repente.
A-29|Os pneus podem lançar pedras. Aumente a distância.
A-30a|Há ciclistas na via. Deixe 1,5 m ao passar.
A-30b|Há uma travessia de ciclistas adiante.
A-30c|Ciclistas e pedestres usam o mesmo espaço.
A-31|Tratores e máquinas agrícolas podem estar na pista.
A-32a|Há pedestres por perto.
A-32b|Há uma faixa de pedestres adiante.
A-33a|Há uma escola por perto. Reduza.
A-33b|Há uma travessia de estudantes adiante.
A-34|Crianças costumam brincar por aqui.
A-35|Pode haver animais na pista. Não buzine.
A-36|Animais selvagens podem cruzar a pista, principalmente à noite.
A-37|Há um limite de altura adiante.
A-38|Há um limite de largura adiante.
A-39|A via cruza os trilhos, sem cancela. Pare, olhe e escute.
A-40|A via cruza os trilhos, com cancela.
A-41|Aqui a via cruza a linha do trem.
A-42a|Os sentidos passam a ser separados por um canteiro.
A-42b|A separação entre os sentidos acaba: virá trânsito de frente.
A-42c|Há um obstáculo ou canteiro que divide a pista.
A-43|Há um aeroporto por perto: aviões voam baixo.
A-44|Vento forte de lado. Segure firme o volante.
A-45|A rua não tem saída.
A-46|Há um limite de peso adiante.
A-47|Há um limite de peso por eixo adiante.
A-48|Há um limite de comprimento adiante.`
const ser = `S-1|Há um lugar para estacionar.
S-2|Há telefone.
S-3|Há uma oficina mecânica.
S-4|Há um posto de combustível.
S-5|Há atendimento médico.
S-6|Há um terminal de ônibus.
S-7|Há um lugar para comer.
S-8|Há um borracheiro.
S-9|Há hospedagem.
S-10|Há uma área de camping.
S-11|Há um aeroporto.
S-12|Há travessia de veículos por balsa.
S-13|Há uma estação de trem.
S-14|Há um ponto de ônibus.
S-15|Há informações para turistas.
S-16|Há um pedágio adiante.`
const le = (t, grupo) => t.split('\n').map(x => { const [id, txt] = x.split('|'); return { id, fig: id, grupo, txt, nome: PLACA[id] } })
export const ACERVO = {
  titulo: 'Placas', sub: 'Toque em uma para ver o que ela pede.', pergunta: 'O que esta placa indica?',
  grupos: { reg: 'Regulamentação: é obrigação', adv: 'Advertência: é aviso', ser: 'Serviços: é informação' },
  itens: [...le(reg, 'reg'), ...le(adv, 'adv'), ...le(ser, 'ser')],
}
