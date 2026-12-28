// Curso 3: direção defensiva.
import { AULA, RESUMO, P, VF, LIGA, ORDEM, ESCREVE, licao } from '../atalhos.js'
export default {
  id: 'defensiva', titulo: 'Direção defensiva', sub: 'Ver antes, reagir a tempo e chegar bem.', guia: 'gil', fala: 'De moto, aprendi a ver o perigo antes. Agora é a sua vez.', cor: '#62D292',
  unidades: [
    { titulo: 'Pensar antes', sub: 'O perigo dá sinais. Aprenda a ver.', licoes: [
      licao('base', 'O que é dirigir na defensiva', 7, [
        AULA('Dirigir contando com o erro dos outros', `
Você pode respeitar todas as regras e mesmo assim sofrer um acidente, porque os outros erram, a pista tem buracos e o tempo muda. **Direção defensiva** é dirigir de modo a evitar acidentes **apesar** disso.

Ela tem duas formas:

- **Preventiva:** você age **antes** de o risco existir. Faz a revisão, planeja o caminho, mantém distância.
- **Corretiva:** o risco **já apareceu**, e você precisa agir para escapar. Freia, desvia, controla uma derrapagem.

> Por quê a preventiva é melhor: a corretiva depende de reflexo, espaço e um pouco de sorte. A preventiva não deixa você chegar a esse ponto.

> Exemplo: você se aproxima de um cruzamento com a preferência. Quem é defensivo alivia o pé e olha para os lados. Se alguém furar a placa, há tempo de parar. Quem confia só na preferência descobre o outro tarde demais.

> Cuidado: na defensiva não quer dizer devagar nem com medo. Quer dizer atento, previsível e com margem para o erro.
`),
        P('Você calibra os pneus antes de viajar. Isso é direção:', 'preventiva', ['corretiva', 'agressiva', 'ofensiva'], 'O problema nem chegou a existir.'),
        AULA('Os cinco elementos', `
Diante de qualquer situação, a direção segura passa por cinco etapas:

- **Conhecimento:** saber as regras, os sinais e os limites do seu carro.
- **Atenção:** perceber o que acontece à frente, dos lados e atrás.
- **Previsão:** imaginar o que **pode** acontecer em seguida.
- **Decisão:** escolher o que fazer, a tempo.
- **Habilidade:** executar bem a manobra escolhida.

> Exemplo: há uma bola rolando na rua. Você sabe que a área é residencial (**conhecimento**), viu a bola (**atenção**), imaginou a criança (**previsão**), resolveu parar (**decisão**) e freou sem derrapar (**habilidade**). Se uma dessas partes falhar, as outras não bastam.

A **previsão** pode ser imediata, para o que está a poucos metros, ou mediata, feita antes de sair: ver a previsão do tempo, abastecer, revisar o carro.
`),
        LIGA('Ligue o elemento', [['Conhecimento', 'Saber as regras'], ['Atenção', 'Ver o que acontece'], ['Previsão', 'Imaginar o perigo'], ['Habilidade', 'Executar a manobra']], 'E a decisão é escolher a tempo o que fazer.'),
        AULA('Três jeitos de errar', `
Quase todo acidente tem um destes erros por trás:

- **Imprudência:** fazer algo arriscado, sabendo do perigo. Exemplo: correr na chuva.
- **Negligência:** **deixar de fazer** o que devia. Exemplo: não trocar o pneu careca.
- **Imperícia:** **não saber** fazer. Exemplo: não conseguir controlar o carro numa ladeira.

> Por quê separar: cada erro tem um remédio diferente. A imprudência se corrige com atitude, a negligência com organização e a imperícia com treino.

> Na prova: pergunte-se "ele fez demais, fez de menos ou não sabia fazer?". Demais é imprudência, de menos é negligência, não sabia é imperícia.
`),
        P('Rodar com o pneu careca porque ficou para depois é:', 'negligência', ['imperícia', 'imprudência', 'previsão'], 'Deixou de fazer o que devia.'),
        LIGA('Qual é o erro?', [['Ultrapassar na curva', 'Imprudência'], ['Não trocar o freio gasto', 'Negligência'], ['Não saber fazer baliza', 'Imperícia']], 'Arriscar, descuidar, não saber.'),
        AULA('Condições adversas', `
São fatores que dificultam a direção. Reconhecer qual está presente ajuda a escolher a resposta.

| Condição | Exemplos | O que fazer |
|---|---|---|
| Luz | sol de frente, noite, farol alto | reduzir, usar o quebra-sol |
| Tempo | chuva, neblina, vento | luz baixa, mais distância |
| Via | buraco, curva, falta de acostamento | adaptar a velocidade |
| Trânsito | congestionamento, feriado | sair antes, ter paciência |
| Veículo | pneu gasto, freio ruim | manutenção |
| Passageiros | criança solta, discussão | parar e resolver |
| Condutor | sono, álcool, raiva, pressa | não dirigir assim |

> Cuidado: elas se somam. Chuva, à noite, com sono e pneu gasto não são quatro riscos pequenos. São um risco enorme.
`),
        P('Sol baixo batendo nos olhos é uma condição adversa de:', 'luz', ['veículo', 'trânsito', 'via'], 'Falta ou excesso de luz atrapalham. Reduza e use o quebra-sol.'),
        P('Os passageiros discutem no banco de trás e você se distrai. O que é mais seguro?', 'Parar em lugar seguro e resolver', ['Virar para trás e pedir silêncio', 'Aumentar o som do rádio', 'Acelerar para chegar logo'], 'Passageiros também são uma condição adversa. Dois segundos olhando para trás, a 60 km/h, são 33 metros sem ver a via.'),
        RESUMO(['Preventiva evita o risco. Corretiva reage a ele.', 'Conhecimento, atenção, previsão, decisão e habilidade.', 'Fez demais: imprudência. Fez de menos: negligência. Não sabia: imperícia.', 'Condições adversas se somam.']),
      ]),
      licao('distancia', 'Distância que salva', 7, [
        AULA('Tudo o que acontece antes de parar', `
Entre o perigo aparecer e o carro parar, passam três coisas: você percebe, o pé chega ao freio e o carro desacelera. O carro **anda durante todas elas**.

- **Distância de reação:** o que o carro percorre enquanto você percebe e leva o pé ao freio.
- **Distância de frenagem:** o que ele percorre **depois** que o freio começa a agir.
- **Distância de parada:** a soma das duas.

## A reação
Um motorista atento leva cerca de **1 segundo**. Parece pouco:

| Velocidade | O carro anda em 1 segundo |
|---|---|
| 40 km/h | 11 metros |
| 80 km/h | 22 metros |
| 110 km/h | 31 metros |

> Por quê importa: durante esse segundo, o carro não perdeu nada de velocidade. Sono, álcool e celular fazem esse 1 segundo virar 2 ou 3.
`),
        P('O que deixa a sua reação mais lenta?', 'Sono e celular', ['Pneu novo', 'Pista seca', 'Cinto'], 'O carro continua andando enquanto você demora a perceber.'),
        ORDEM('Do perigo até parar', ['Ver o perigo', 'Tirar o pé do acelerador', 'Pisar no freio', 'O carro parar'], 'Reação mais frenagem é a distância de parada.'),
        P('Distância de parada é:', 'reação mais frenagem', ['só a frenagem', 'só a reação', 'o tamanho do carro'], 'As duas partes somadas.'),
        VF('Durante a distância de reação, o carro já está freando.', false, 'Na reação você ainda está percebendo e levando o pé ao freio. O carro segue na mesma velocidade.'),
        AULA('A frenagem cresce mais do que você imagina', `
Se a velocidade **dobra**, a frenagem fica **quatro vezes** maior. Se **triplica**, fica nove vezes maior.

| Velocidade | Frenagem aproximada, pista seca |
|---|---|
| 40 km/h | 10 metros |
| 80 km/h | 40 metros |
| 120 km/h | 90 metros |

> Por quê: a energia do carro em movimento cresce com o **quadrado** da velocidade, e é essa energia que os freios precisam gastar. Dobrar a velocidade é ter quatro vezes mais energia para eliminar.

> Exemplo: a 80 km/h, some 22 metros de reação e 40 de frenagem: **62 metros**. É mais da metade de um quarteirão. Uma criança a 40 metros não teria chance.

A frenagem também aumenta com **pista molhada, pneu gasto, carga, descida e freio ruim**.
`),
        P('A 40 km/h, o carro freia em 10 metros. A 80, na mesma pista, freia em cerca de:', '40 metros', ['20 metros', '15 metros', '10 metros'], 'O dobro da velocidade multiplica por quatro.'),
        AULA('A regra dos dois segundos', `
A distância segura até o carro da frente se chama **distância de seguimento**. Medir em metros é difícil, então meça em **tempo**:

- escolha um ponto fixo à frente, como um poste
- quando o carro da frente passar por ele, conte "**mil e um, mil e dois**"
- se você chegar ao poste antes de terminar, está perto demais

> Por quê em segundos: a conta se ajusta sozinha. A 40 km/h, dois segundos são 22 metros. A 100, são 55. Você não precisa calcular nada.

Aumente para **3 segundos ou mais** com chuva, à noite, com o carro carregado, atrás de motos ou de caminhões que tapam a visão.

> Cuidado: se alguém cola na sua traseira, **aumente** a sua distância do da frente. Assim você freia com suavidade e dá tempo a quem está atrás. Facilite a ultrapassagem dele.

Não guardar distância segura é infração **grave**.
`),
        ESCREVE('Quantos segundos, no mínimo, em pista seca?', ['2', 'dois', '2 segundos'], 'Dois segundos. Com chuva ou carga, aumente.'),
        VF('Com chuva, os mesmos 2 segundos bastam.', false, 'O pneu agarra menos e a frenagem cresce. Aumente a distância.'),
        P('Um carro cola na sua traseira. O que é mais seguro?', 'Aumentar a distância do da frente', ['Frear de repente para assustar', 'Acelerar até ele sumir', 'Ligar o pisca-alerta e seguir'], 'Com mais espaço à frente, você não precisa frear forte, e ele tem tempo de reagir.'),
        RESUMO(['Parada é reação mais frenagem.', 'Reação: cerca de 1 segundo, sem perder velocidade.', 'Dobrou a velocidade, a frenagem fica 4 vezes maior.', 'Dois segundos no seco, três ou mais na chuva.']),
      ]),
    ] },
    { titulo: 'Quando algo dá errado', sub: 'O que fazer com calma e na ordem certa.', licoes: [
      licao('chuva', 'Chuva, neblina e noite', 6, [
        AULA('Chuva e aquaplanagem', `
## Os primeiros minutos
[[A-28|Pista escorregadia]]
O asfalto seco acumula poeira, óleo e borracha. A primeira água mistura tudo e forma uma película lisa. Depois de algum tempo, a chuva lava a pista. Por isso o **começo** da chuva é o momento mais traiçoeiro, e uma garoa pode ser pior que um temporal.

O que fazer: luz **baixa**, menos velocidade, o dobro da distância e movimentos suaves.

## Aquaplanagem
Também chamada de hidroplanagem. O pneu não consegue jogar a água para fora e **sobe nela**, perdendo o contato com o chão. Você percebe porque o volante fica **leve** e o motor gira solto.

- **não freie forte** e não vire o volante
- tire o pé do acelerador
- segure firme, com as rodas retas, até sentir o pneu agarrar

> Por quê não frear: a roda trava sobre a água. Quando o pneu voltar a tocar o chão, travado ou virado, o carro roda.

Ela depende de três coisas: **velocidade, quantidade de água e sulco do pneu**. Duas estão nas suas mãos.
`),
        ORDEM('Aquaplanou. O que fazer?', ['Tirar o pé do acelerador', 'Segurar firme o volante', 'Esperar o pneu voltar a agarrar'], 'Sem frear forte e sem virar de repente.'),
        P('O que mais ajuda a evitar a aquaplanagem?', 'Pneu bom e menos velocidade', ['Pneu murcho e pé no freio', 'Farol alto e pressa', 'Ponto morto'], 'Os sulcos do pneu jogam a água para fora.'),
        P('O volante ficou leve de repente numa pista alagada. O que está acontecendo?', 'O pneu perdeu contato com o chão', ['A direção quebrou', 'O motor desligou', 'O pneu está cheio demais'], 'É a aquaplanagem. Tire o pé do acelerador e segure firme, sem frear forte.'),
        AULA('Neblina', `
Na neblina você perde as referências, e o cérebro acha que está mais devagar do que está.

- luz **baixa** ou farol de neblina, nunca a alta
- reduza e aumente a distância
- guie-se pela **linha da borda direita**
- abra um pouco o vidro para ouvir o que não dá para ver
- não ultrapasse

> Cuidado: **não pare na pista** nem no acostamento, se puder evitar. Quem vem atrás se guia pelas suas lanternas e pode bater. Procure um posto ou uma área fora da via. Se tiver de parar, afaste-se o máximo que puder e ligue o pisca-alerta.
`),
        VF('Na neblina fechada, o melhor é parar na pista.', false, 'Quem vem atrás não vê você. Se precisar parar, saia da pista.'),
        AULA('Noite', `
À noite há menos carros, mas os acidentes tendem a ser mais graves. Você enxerga menos, está mais cansado e encontra mais gente que bebeu.

O farol baixo ilumina uns **40 metros**. A 80 km/h, você precisa de mais de 60 para parar. Ou seja: em estrada escura, o perigo pode aparecer quando já não há espaço.

> Exemplo: um cavalo na pista, sem iluminação. A 100 km/h, com luz baixa, você o vê quando faltam 40 metros. Reduzir à noite não é exagero, é conta.

## Ofuscamento
Vem alguém com a luz alta? **Não olhe para o farol.** Olhe para a borda direita da pista e reduza até ele passar. Não revide: dois motoristas cegos é pior que um.

Se a luz vem de trás, vire o espelho interno para a posição noturna.
`),
        P('Um carro vem com o farol alto. O que você faz?', 'Olho para a borda direita', ['Acendo o meu alto também', 'Fecho os olhos por instantes', 'Olho direto para a luz'], 'Dois motoristas cegos é pior que um.'),
        RESUMO(['O começo da chuva é a hora mais lisa.', 'Aquaplanou: tire o pé, segure firme, não freie forte.', 'Neblina: luz baixa, borda direita, sem parar na pista.', 'À noite, ande numa velocidade que caiba no alcance do farol.']),
      ]),
      licao('imprevistos', 'Curvas, freios e pneus', 6, [
        AULA('A física da curva', `
[[A-1b|Curva acentuada]]
Todo corpo em movimento quer seguir **em linha reta**. Na curva, você sente isso como uma força que empurra para fora, a **força centrífuga**. O que mantém o carro na pista é só o **atrito dos pneus**.

Quatro coisas aumentam o risco: velocidade alta, curva fechada, pista lisa e carga alta ou mal distribuída.

> Exemplo: numa curva para a direita, o carro escapa para a **esquerda**, para a contramão. Numa curva para a esquerda, escapa para a direita, para fora da estrada.

## A sequência certa
Freie **antes**, na reta. Entre com a marcha já escolhida. Dentro, mantenha o acelerador constante e leve. Ao enxergar a saída, acelere aos poucos.

> Cuidado: se entrou rápido demais, não pise fundo no freio. Alivie o acelerador, segure o volante na direção da curva e freie com suavidade.
`),
        P('Para onde o carro tende a ir em uma curva rápida?', 'Para fora da curva', ['Para dentro da curva', 'Para trás', 'Para cima'], 'Só o atrito dos pneus o segura.'),
        AULA('Descida longa e perda de freio', `
[[A-20a|Declive acentuado]]
Numa serra, quem desce só no pedal superaquece os freios. O pedal fica mole e o carro já não segura. É o que acontece com muitos caminhões.

A solução é o **freio motor**: desça na mesma marcha que você usaria para subir. O motor segura o carro, e o pedal entra só para completar.

## Se o freio falhar
- pise várias vezes, rápido: isso pode recuperar pressão
- **reduza as marchas**, uma de cada vez
- puxe o freio de mão **aos poucos**, com firmeza
- sinalize com o pisca-alerta e a buzina, e procure uma área de escape ou uma subida

> Por quê aos poucos: o freio de mão puxado de uma vez trava as rodas de trás, e o carro gira.

> Cuidado: não desligue o motor em movimento. Você perde a ajuda da direção hidráulica e do freio, e o volante pode travar.
`),
        VF('Descer em ponto morto economiza e é seguro.', false, 'Você perde o freio motor. Também é infração.'),
        AULA('Pneu furado, ABS e desvio', `
## Pneu que estoura
O carro puxa para o lado do pneu estourado. A reação natural é frear, e é a errada.

- segure o volante com **as duas mãos**, firme
- **não pise no freio** com força
- deixe o carro perder velocidade, corrigindo a direção
- só então vá para o acostamento

## ABS
[[painel:abs|ABS]]
Ele impede que as rodas **travem** numa freada forte. Com as rodas girando, você ainda consegue **desviar** enquanto freia. O pedal treme e faz barulho: é o sistema trabalhando. Pise forte e **não solte**.

> Cuidado: o ABS ajuda a manter o controle. Ele não garante uma parada mais curta em qualquer piso, e não faz milagre com pneu careca.

## Para onde olhar
As mãos seguem os olhos. Num susto, procure o **espaço livre**. Quem fixa o olhar no poste acaba nele.
`),
        P('O pneu estourou a 90 km/h. O que não fazer?', 'Pisar forte no freio', ['Segurar firme o volante', 'Tirar o pé do acelerador', 'Ir para o acostamento devagar'], 'A freada forte faz o carro rodar.'),
        VF('O pedal do ABS tremeu: devo soltar o freio.', false, 'O tremor mostra que ele está trabalhando. Continue pisando.'),
        P('Seu freio falhou numa descida. O que ajuda a reduzir?', 'Reduzir as marchas, uma a uma', ['Desligar o motor', 'Colocar em ponto morto', 'Puxar o freio de mão de uma vez'], 'O motor segura o carro. Ponto morto tira essa ajuda, e o freio de mão brusco faz rodar.'),
        RESUMO(['Freie antes da curva. Dentro dela, suavidade.', 'Descida: marcha reduzida, a mesma que usaria para subir.', 'Pneu estourou: volante firme, sem frear forte.', 'ABS tremeu: continue pisando.', 'Olhe para onde quer ir.']),
      ]),
    ] },
    { titulo: 'Você ao volante', sub: 'O item de segurança mais importante.', licoes: [
      licao('condutor', 'Álcool, sono e celular', 6, [
        AULA('Álcool ao volante', `
O álcool age no cérebro antes de a pessoa se sentir bêbada. Ele:

- deixa os **reflexos mais lentos**
- estreita o **campo de visão**
- atrapalha o cálculo de distância e velocidade
- aumenta a **autoconfiança**, e a pessoa acha que está dirigindo melhor

> Por quê o último é o mais perigoso: quem está pior para dirigir é quem menos percebe. Por isso não adianta perguntar a si mesmo "estou bem?".

## Quanto pode?
**Nada.** Qualquer quantidade é infração gravíssima, com multa por 10 e 12 meses de suspensão. Acima de certo nível, também é crime.

## Como passa?
Só com o **tempo**. O fígado elimina o álcool no próprio ritmo. Café, banho frio, comida ou exercício podem deixar a pessoa mais desperta, mas igualmente alcoolizada.

> Exemplo: quem bebeu muito à noite pode ainda ter álcool no corpo **na manhã seguinte**, mesmo depois de dormir.
`),
        VF('Café forte e banho frio cortam o efeito do álcool.', false, 'Só o tempo elimina o álcool do corpo.'),
        P('Você bebeu e precisa ir embora. O que faz?', 'Vou de carona, táxi ou ônibus', ['Dirijo devagar', 'Espero 20 minutos', 'Tomo café e dirijo'], 'Quem bebeu não dirige. Simples assim.'),
        AULA('Sono, cansaço e remédios', `
## Sono
Ele vem em cochilos de poucos segundos, que a pessoa nem percebe. A 80 km/h, 4 segundos são quase **90 metros** sem ninguém no volante.

Sinais de que é hora de parar: bocejar sem parar, piscar pesado, não lembrar dos últimos quilômetros, sair da faixa.

> Cuidado: vidro aberto, música alta e café só disfarçam. O que resolve é **parar em lugar seguro e dormir**. Em viagens, faça uma pausa a cada 2 ou 3 horas.

Os horários piores são a **madrugada** e o **começo da tarde**, depois do almoço.

## Remédios e outras drogas
Antialérgicos, calmantes, relaxantes musculares e remédios para gripe podem dar sono. Leia a bula e pergunte ao médico ou ao farmacêutico. Drogas ilícitas e estimulantes, como o rebite, alteram a percepção, e o cansaço volta de repente.
`),
        P('A 80 km/h, um cochilo de 4 segundos anda quanto, sem controle?', 'Quase 90 metros', ['Uns 5 metros', 'Uns 20 metros', 'Nada, o carro para'], 'Quase um quarteirão de olhos fechados.'),
        P('Você toma um antialérgico que dá sono e precisa dirigir. O que faz?', 'Não dirijo e busco orientação médica', ['Tomo café junto', 'Dirijo com a janela aberta', 'Tomo meia dose por conta própria'], 'O efeito não depende da sua vontade. Pergunte por um remédio que não dê sono.'),
        AULA('Celular e emoções', `
## Celular
Usar o celular tira três coisas ao mesmo tempo: os **olhos** da via, a **mão** do volante e a **cabeça** do trânsito. Mesmo no viva-voz, a terceira continua faltando.

- **Segurar ou manusear:** gravíssima.
- **Fone de ouvido** ligado ao celular ou ao som: média.

Vale também **parado no semáforo**, porque você ainda está no trânsito. Precisa responder? Estacione.

## Emoções
Raiva, tristeza e euforia mudam a forma de dirigir. A pessoa irritada cola na traseira, arrisca e disputa espaço.

> Exemplo: alguém fecha você e ainda xinga. Você pode revidar e transformar um susto em briga, ou aliviar o pé e deixar ir embora. Em dez minutos, você nem lembrará dele.

**Estresse** também se previne: saia com antecedência. Quem está atrasado enxerga cada carro como um inimigo.
`),
        VF('Parado no semáforo, posso segurar o celular.', false, 'Você ainda está dirigindo. Só com o veículo estacionado.'),
        P('Um motorista xinga e provoca você. O que faz?', 'Mantenho distância e sigo', ['Respondo na janela', 'Freio na frente dele', 'Sigo o carro dele'], 'Evite o confronto. Não vale o risco.'),
        RESUMO(['Álcool: zero. Só o tempo elimina.', 'Sono: pare e durma. Café só disfarça.', 'Celular na mão: gravíssima, mesmo no sinal fechado.', 'Remédio pode dar sono: leia a bula e pergunte.', 'Provocação: deixe ir.']),
      ]),
      licao('colisoes', 'Evitar batidas', 6, [
        AULA('Ver tudo antes de sair', `
A maior parte das batidas começa com algo que o motorista **não viu**. Por isso a regulagem vem antes da chave.

## Banco, volante e encosto
- com a embreagem no fundo, o joelho fica levemente dobrado
- com as costas no banco, o pulso alcança o alto do volante
- o meio do **encosto de cabeça** fica na altura dos olhos ou das orelhas

> Por quê o encosto: numa batida atrás, a cabeça vai para trás com violência. O encosto alto e próximo segura o pescoço. Baixo demais, serve de alavanca e piora a lesão.

## Espelhos e ponto cego
Regule os externos até quase não ver o próprio carro. Ainda assim, sobra uma área que nenhum mostra: o **ponto cego**. Uma moto cabe inteira nele.

> Exemplo: você olha o espelho, não vê ninguém e muda de faixa. Ouve uma buzina: havia uma moto ao lado da sua porta. Um giro rápido de cabeça teria mostrado.
`),
        P('Antes de mudar de faixa, você:', 'olha os espelhos, vira a cabeça e dá seta', ['dá seta e muda na hora', 'confia no espelho de dentro', 'buzina e muda'], 'Uma moto cabe inteira no ponto cego.'),
        AULA('As batidas mais comuns e como evitar', `
## De frente
A mais grave: a força do impacto depende da velocidade dos **dois**. Causas: ultrapassagem errada, curva rápida, sono. Se alguém vier na sua direção, reduza, sinalize com o farol e saia para a **direita**, mesmo que seja para o acostamento. Nunca para a esquerda: ele pode corrigir e voltar para lá.

## Traseira
Você evita bater mantendo **distância**. E evita que batam em você freando **aos poucos** e observando o espelho.

## No cruzamento
A maioria acontece porque alguém avançou. Reduza, olhe para os dois lados e só passe quando tiver certeza, mesmo no verde.

## Em marcha à ré
Dê uma volta em torno do carro antes de entrar. Crianças pequenas não aparecem no espelho.

> Por quê funciona: batidas têm um aviso antes. Quem deixa espaço e tempo consegue usá-lo.
`),
        LIGA('Como evitar cada uma?', [['De frente', 'Ultrapassar com visão'], ['Traseira', 'Manter distância'], ['No cruzamento', 'Reduzir e olhar'], ['Em marcha à ré', 'Ir devagar e olhar atrás']], 'Quase toda batida tem um aviso antes.'),
        AULA('Airbag e veículos grandes', `
[[painel:airbag|Airbag]]
O airbag **completa** o cinto. Ele abre em centésimos de segundo, com muita força. Sem cinto, você é lançado contra a bolsa enquanto ela ainda está abrindo. Sente-se a uns 25 centímetros do volante.

## Caminhões e ônibus
- **têm pontos cegos enormes:** logo à frente, colado atrás e dos dois lados, principalmente à direita. Se você não vê os espelhos dele, ele não vê você
- **precisam de mais espaço para parar:** não entre na frente deles na hora de frear
- **abrem a curva:** para virar à direita, uma carreta vai um pouco para a esquerda antes. Não se enfie no espaço que ela abriu

> Exemplo: numa esquina, o ônibus dá seta à direita e abre para a esquerda. Um motociclista aproveita o vão da direita. Quando o ônibus fecha a curva, não há por onde sair.
`),
        VF('Com airbag, o cinto é dispensável.', false, 'Os dois trabalham juntos.'),
        P('De moto, onde é mais seguro ficar?', 'Onde o motorista me vê', ['Colado na traseira', 'Ao lado da porta', 'Entre dois caminhões'], 'Ver e ser visto.'),
        P('Uma carreta dá seta à direita e vai um pouco para a esquerda. O que ela está fazendo?', 'Abrindo para fazer a curva', ['Deixando você passar à direita', 'Mudando de ideia', 'Dando passagem pela direita'], 'Ela precisa de espaço para as rodas de trás. Fique atrás e espere.'),
        RESUMO(['Regule banco, encosto e espelhos antes de sair.', 'Vire a cabeça: o ponto cego esconde uma moto inteira.', 'Risco de frente: reduza e saia para a direita.', 'Freie aos poucos, com olho no espelho.', 'Não vejo os espelhos do caminhão, ele não me vê.']),
      ]),
      licao('moto-defensiva', 'De moto, na defensiva', 6, [
        AULA('Vestir-se para a queda', `
Na moto, a sua pele é a lataria. O equipamento é o que separa um susto de uma internação.

- **Capacete** com selo do Inmetro, do seu tamanho: justo, sem dançar na cabeça.
- **Jaqueta e calça** resistentes. No asfalto, o tecido comum se desfaz em instantes.
- **Luvas:** na queda, a primeira reação é apoiar as mãos.
- **Bota ou calçado fechado**, firme no pé.

> Por quê o capacete tem prazo e limite: por dentro há uma camada que se **esmaga** para absorver o choque, e ela não volta ao normal. Depois de um impacto forte, troque, mesmo que por fora pareça novo.

> Cuidado: chinelo, ou qualquer calçado que não se firme no pé, atrapalha o câmbio e o freio. Dirigir assim é infração **média**, de moto ou de carro.

Roupas claras e faixas refletivas ajudam os outros a ver você.
`),
        VF('Chinelo é aceitável para pilotar perto de casa.', false, 'Calçado que não prende no pé atrapalha os comandos e é infração.'),
        AULA('Frear e fazer curvas em duas rodas', `
## Os dois freios
Na freada, o peso vai para a **frente**. Por isso o freio dianteiro segura mais. Só que, puxado de repente, ele trava a roda e derruba. O de trás equilibra.

Use **os dois juntos, aos poucos**, com a moto **reta**. Termine de frear antes de inclinar.

## Piso traiçoeiro
Reduza e mantenha a moto o mais reta possível sobre:

- faixas pintadas, tampas de ferro e trilhos **molhados**
- óleo, comum perto de postos, curvas e paradas de ônibus
- areia, folhas e cascalho

> Exemplo: chove, e você precisa parar no semáforo. A faixa de pedestres pintada está bem na sua frente. Freie antes dela, no asfalto. Em cima da tinta molhada, o pneu escorrega como no sabão.
`),
        P('Como frear a moto com segurança?', 'Os dois freios, aos poucos', ['Só o da frente, com força', 'Só o de trás', 'Com os pés no chão'], 'Freada progressiva mantém o equilíbrio.'),
        P('A pista está molhada. O que muda na moto?', 'Freio antes e com suavidade', ['Freio mais forte', 'Inclino mais na curva', 'Uso só o freio da frente'], 'Menos aderência pede mais antecedência.'),
        AULA('Ser visto', `
A frase mais ouvida depois de um acidente com moto é "**eu não vi**". Costuma ser verdade: ela é estreita, some atrás de uma coluna do carro e parece mais distante do que está.

- luz baixa sempre acesa
- fique fora do ponto cego: se você não vê o rosto do motorista no espelho dele, ele não vê você
- nos cruzamentos, **reduza** e cubra os freios com os dedos, mesmo com a preferência
- procure o **olhar** do motorista, mas confie mais nas **rodas** do carro. Se elas começam a girar, ele vai sair

> Exemplo: um carro no sentido contrário espera para virar à esquerda, na sua frente. Ele parece olhar para você. Reduza assim mesmo: ele pode estar vendo o caminhão atrás de você, e não a moto.
`),
        P('Um carro parado na lateral pode entrar na sua frente. Que sinal é mais confiável?', 'As rodas começarem a girar', ['A seta desligada', 'O motorista olhar para o seu lado', 'O carro estar parado'], 'O motorista pode olhar e não perceber a moto. A roda mostra o que o carro realmente faz.'),
        RESUMO(['Equipamento completo, até para ir à padaria.', 'Capacete que sofreu impacto forte: troque.', 'Dois freios juntos, aos poucos, com a moto reta.', 'Tinta, ferro e óleo molhados escorregam.', 'Suponha que ninguém viu você.']),
      ]),
    ] },
  ],
}
