// Curso 5: primeiros socorros, meio ambiente e cidadania.
import { AULA, RESUMO, P, VF, LIGA, ORDEM, ESCREVE, licao } from '../atalhos.js'
export default {
  id: 'cuidar', titulo: 'Socorro e cidadania', sub: 'O que fazer em um acidente e como conviver na rua.', guia: 'dora', fala: 'Nos primeiros minutos, calma salva. Eu mostro o que fazer.', cor: '#58C9DC',
  unidades: [
    { titulo: 'Primeiros socorros', sub: 'A prova cobra, acima de tudo, o que não fazer.', licoes: [
      licao('acidente', 'Os primeiros minutos', 6, [
        AULA('Primeiro, evitar o segundo acidente', `
Diante de um acidente, a vontade é correr até a vítima. Só que o lugar continua perigoso: outros carros chegam rápido e podem atingir você, os feridos e quem parou. Por isso a ordem importa.

## 1. A sua segurança
Pare em lugar seguro, fora da pista se possível. Ligue o **pisca-alerta**. Respire. Quem age no susto erra.

## 2. Sinalizar
[[triangulo|Triângulo]]
Coloque o **triângulo** a pelo menos **30 metros** do veículo. Um jeito fácil é contar passos largos: cada um tem perto de um metro.

Em via rápida, à noite, com chuva ou neblina, coloque **bem mais longe**. Se o acidente está depois de uma **curva** ou de uma **lombada**, sinalize **antes** dela, para o motorista ser avisado enquanto ainda pode frear.

> Por quê: a 80 km/h, um carro precisa de mais de 60 metros para parar. O triângulo a 5 metros só avisa quem já bateu.

> Cuidado: caminhe pelo acostamento, de frente para os carros, com o triângulo aberto à sua frente.
`),
        ESCREVE('A quantos metros, no mínimo, fica o triângulo?', ['30', '30 m', '30 metros', 'trinta'], 'Trinta metros, e mais em via rápida.'),
        P('O acidente foi logo depois de uma curva. Onde colocar o triângulo?', 'Antes da curva', ['Ao lado do carro', 'No fim da curva, junto à vítima', 'Depois do acidente'], 'O motorista precisa ser avisado antes de entrar na curva.'),
        AULA('Olhar o perigo e pedir ajuda', `
## 3. Verificar riscos
Antes de chegar perto, olhe:

- **combustível** no chão: não fume, não ligue nada
- **fumaça ou fogo**: afaste as pessoas
- **fio caído**: não toque no carro nem em nada próximo
- **caminhão com placas de risco**: produto perigoso, fique longe e avise os bombeiros

## 4. Chamar o socorro

| Número | Para quê |
|---|---|
| **192** | SAMU: feridos e mal súbito |
| **193** | Bombeiros: preso nas ferragens, fogo, resgate |
| **190** | Polícia Militar |
| **191** | Polícia Rodoviária Federal, em rodovia federal |

As ligações são gratuitas.

## O que dizer
**Onde** é: rua, número, sentido, quilômetro ou ponto de referência. **O que** aconteceu. **Quantas** vítimas. **Como** elas estão: acordadas, respirando, sangrando, presas. **Só desligue quando o atendente mandar**: ele pode orientar você enquanto a equipe vem.
`),
        LIGA('Para quem você liga?', [['Pessoa passando mal', '192'], ['Alguém preso nas ferragens', '193'], ['Acidente em rodovia federal', '191']], 'As ligações são gratuitas, 24 horas.'),
        ORDEM('Do começo ao fim', ['Garantir a sua segurança', 'Sinalizar o local', 'Chamar o socorro', 'Cuidar da vítima'], 'Quem ajuda não pode virar vítima.'),
        AULA('Socorrer é um dever', `
Socorrer não é só fazer curativo. **Chamar ajuda, sinalizar e ficar por perto** já é socorrer. Ninguém exige que você faça o que não sabe.

O que a lei pune é **não fazer nada**. Deixar de prestar socorro, ou de pedir ajuda quando não dá para socorrer com segurança, é **omissão de socorro**, um crime.

- **Envolvido no acidente:** além do crime, há infração gravíssima com multa por 5 e suspensão.
- **Quem só passava pelo local:** também pode responder pelo crime de omissão.

> Exemplo: você não se envolveu, mas viu a batida, e já há pessoas ajudando. Pergunte se o socorro foi chamado. Se foi, siga viagem para não criar aglomeração. Se ninguém tem certeza, ligue você.

> Cuidado: todos acharem que "alguém já ligou" é um erro comum. Aponte para uma pessoa e diga: "você, ligue para o 192 e me avise".
`),
        VF('Se não sei primeiros socorros, posso ir embora sem avisar ninguém.', false, 'Chamar o socorro também é socorrer. Não fazer nada pode ser crime.'),
        RESUMO(['Ordem: segurança, sinalização, socorro, vítima.', 'Triângulo a 30 metros ou mais. Antes da curva, nunca depois.', '192 SAMU, 193 Bombeiros, 190 PM, 191 PRF.', 'Diga onde, o quê, quantas vítimas e como estão.', 'Não fazer nada é crime.']),
      ]),
      licao('nao-fazer', 'O que não fazer', 6, [
        AULA('Não mover a vítima', `
Esta é a regra que mais cai na prova e a que mais salva: **não movimente, não remova e não transporte** a vítima.

> Por quê: numa batida, os ossos da **coluna** podem quebrar sem que nada apareça por fora. Dentro dela passa a **medula**, que leva os comandos do cérebro ao corpo. Se um osso solto se desloca e corta a medula, a pessoa pode ficar paralítica. Quem causa isso, muitas vezes, é o puxão bem-intencionado de quem quis ajudar.

> Exemplo: a pessoa diz que está bem e quer sair do carro. A adrenalina esconde a dor. Peça que fique parada, sem virar a cabeça, até o socorro examinar.

## A única exceção
Só tire a pessoa do lugar se ficar ali for **pior do que mover**: fogo, risco de explosão, afogamento, desabamento ou novo atropelamento que não dá para evitar com a sinalização.

Levar a vítima no seu carro também é errado. Sem imobilização e sem equipamento, a viagem pode agravar a lesão.
`),
        VF('Devo tirar logo a vítima do carro, para ela respirar melhor.', false, 'Só tire se houver perigo imediato, como fogo.'),
        AULA('O capacete e a boca', `
## Não tire o capacete
Tirar o capacete dobra e puxa o **pescoço**. A equipe de resgate faz isso com duas pessoas e técnica própria. O que você pode fazer é **levantar a viseira**, para a pessoa respirar melhor e conversar.

Peça que ela não se mexa. Se souber como, apoie a cabeça dela com as mãos, na posição em que está, sem puxar.

## Nada pela boca
Nem água, nem café, nem remédio, nem álcool.

> Por quê: há três riscos. Ela pode **engasgar**, porque os reflexos estão fracos. Pode precisar de **cirurgia**, e o estômago cheio complica a anestesia. E um remédio, mesmo comum, pode **aumentar o sangramento** ou esconder um sintoma.

> Exemplo: a vítima implora por água. Explique que o médico precisa ver primeiro. Se a boca está seca, isso incomoda, mas não mata.
`),
        P('O motociclista caiu e pede para tirar o capacete. O que você faz?', 'Peço que fique parado e espero', ['Tiro devagar', 'Deixo ele tirar', 'Corto a fivela e puxo'], 'Converse e mantenha a cabeça dele parada até o socorro chegar.'),
        VF('Posso levantar a viseira do capacete para a vítima respirar melhor.', true, 'Levantar a viseira ajuda e não mexe no pescoço. Tirar o capacete, não.'),
        AULA('O que você pode fazer', `
Enquanto o socorro não chega, há muito a fazer sem risco:

- **apresente-se** e diga que o socorro está vindo
- **converse** com calma e pergunte o nome dela. A voz ajuda a manter a pessoa acordada e mostra se ela está confusa
- **cubra** quem sente frio, porque a perda de sangue esfria o corpo
- **proteja** do sol e da chuva
- afrouxe roupa apertada, **sem mover** o corpo
- **observe a respiração** e avise o 192 se algo mudar
- **afaste os curiosos**

> Cuidado: não comente a gravidade perto da vítima nem mostre pânico. Mesmo quem parece desacordado pode ouvir.

> Por quê conversar ajuda: o medo acelera o coração e a respiração, e isso piora sangramentos e dor. Uma presença calma é parte do tratamento.
`),
        P('A vítima está acordada e com frio. O que você faz?', 'Cubro com um casaco', ['Dou um café', 'Peço que ande', 'Dou um remédio'], 'Aquecer e acalmar já ajuda muito.'),
        RESUMO(['Não mova, não remova, não transporte.', 'Exceção: fogo, explosão ou outro perigo imediato.', 'Capacete fica. A viseira pode ser levantada.', 'Nada pela boca: nem água, nem remédio.', 'Converse, cubra, observe a respiração.']),
      ]),
      licao('casos', 'Cada caso, uma conduta', 8, [
        AULA('Sangramento e fratura', `
Em todos os casos desta lição, **ligue 192** e siga a orientação do atendente. Ela vale mais que qualquer aula.

## Sangramento
- proteja as mãos com luva ou plástico, se houver
- coloque um **pano limpo** sobre o ferimento
- **pressione** com firmeza, sem ficar olhando a toda hora
- se encharcar, ponha **outro por cima**, sem tirar o primeiro

> Por quê não tirar o pano: o sangue começa a formar um coágulo nele, uma espécie de tampa. Ao arrancar, você recomeça o sangramento.

> Cuidado: **objeto cravado não se retira**. Ele pode estar tapando a saída do sangue. Proteja em volta, para que não se mexa.

## Fratura
Dor forte, inchaço, deformação ou impossibilidade de mexer. **Não tente pôr no lugar.** Deixe o membro na posição em que está e evite que se mova. Se há ferida, cubra com pano limpo.
`),
        VF('Se há um objeto cravado, devo puxar para estancar o sangue.', false, 'Não retire: ele pode estar segurando o sangramento.'),
        P('Um osso do braço apareceu pela pele. O que você faz?', 'Cubro com pano limpo e não mexo', ['Empurro para dentro', 'Puxo o braço', 'Lavo com álcool'], 'Só a equipe médica realinha.'),
        AULA('Queimadura, desmaio e convulsão', `
## Queimadura
Resfrie com **água corrente** em temperatura ambiente, por vários minutos. Tire anéis e relógio antes de inchar. Não estoure bolhas e não arranque roupa grudada.

> Por quê não gelo: ele queima de novo, pelo frio. E manteiga, borra de café e pasta de dente grudam, contaminam e prendem o calor.

## Desmaio
Deite a pessoa, verifique se **respira** e afrouxe a roupa. Não jogue água, não dê nada para cheirar nem para beber. Se ela não voltar logo, ou se houve batida, ligue 192.

## Convulsão
O corpo se contrai e se debate sem controle.

- **afaste objetos** em volta e apoie algo macio sob a cabeça
- **não segure** os braços e as pernas
- **não ponha nada na boca**. A língua não se "enrola", e o dedo pode ser mordido
- quando passar, vire a pessoa **de lado** e fique com ela, se não houve trauma

Marque quanto tempo durou. O atendente vai perguntar.
`),
        VF('Jogar água no rosto ajuda quem desmaiou.', false, 'Não ajuda e pode fazer a pessoa engasgar. Veja se ela respira e chame o 192.'),
        LIGA('O que fazer?', [['Sangramento', 'Pressionar com pano'], ['Queimadura', 'Água corrente'], ['Convulsão', 'Proteger a cabeça'], ['Fratura', 'Deixar como está']], 'Em todos, chame o 192.'),
        P('A pessoa está em convulsão. Qual destas atitudes é errada?', 'Pôr um pano entre os dentes', ['Afastar os objetos', 'Proteger a cabeça', 'Marcar o tempo'], 'Nada na boca: pode sufocar a pessoa ou machucar os dentes e os seus dedos.'),
        AULA('Parada cardíaca', `
A pessoa **não responde** quando você chama e **não respira** normalmente. O coração pode ter parado, e o cérebro começa a sofrer em poucos minutos.

- veja se o **local** é seguro
- chame a pessoa alto e observe se o **peito se move**
- ligue **192** no viva-voz e peça que alguém procure um **DEA**, o desfibrilador
- siga o que o atendente orientar

Em adultos, a orientação costuma ser: pessoa deitada de costas em lugar firme, mãos uma sobre a outra no **centro do peito**, braços esticados, compressões **fortes e rápidas**, de **100 a 120 por minuto**, com cerca de 5 centímetros de profundidade, deixando o peito voltar. Continue **até o socorro chegar** ou a pessoa reagir.

> Por quê comprimir: cada compressão empurra um pouco de sangue até o cérebro. Você faz, com as mãos, o trabalho que o coração parou de fazer.

> Cuidado: a suspirada lenta e barulhenta, com longos intervalos, **não é respiração normal**. Trate como parada.
`),
        ORDEM('A pessoa caiu e não responde', ['Ver se o local é seguro', 'Ver se ela responde e respira', 'Ligar 192', 'Comprimir o peito, se orientarem'], 'Continue até o socorro chegar.'),
        AULA('Choque e fio elétrico', `
A regra é não virar a segunda vítima: **não toque** em quem está em contato com a eletricidade.

- em casa, **desligue a chave geral** antes de qualquer coisa
- na rua, **fique longe** do fio, ligue **193** e a companhia de energia, e não deixe ninguém se aproximar

## Fio caído sobre o carro
Se você está **dentro** e não há fogo, **fique dentro** e não encoste nas partes de metal. O perigo é tocar o carro e o chão ao mesmo tempo: a corrente passa por você.

> Exemplo: o fio caiu e um curioso vem ajudar. Grite para ele parar longe. Quem está fora e encosta no carro corre mais risco do que quem está dentro.

Se houver fogo e for preciso sair, salte com os **pés juntos**, sem tocar no carro e no chão ao mesmo tempo, e se afaste com pulinhos curtos, sem separar os pés.
`),
        VF('Um fio caiu sobre o carro, sem fogo. O mais seguro é continuar dentro até desligarem a energia.', true, 'O risco está em tocar o carro e o chão ao mesmo tempo. Dentro, sem tocar no metal, você está mais protegido.'),
        RESUMO(['Sangramento: pressione e não tire o pano. Objeto cravado fica.', 'Fratura: deixe como está. Queimadura: água corrente.', 'Convulsão: proteja a cabeça, nada na boca.', 'Não responde e não respira: 192 e compressões, com orientação.', 'Fio elétrico: não toque, e fique dentro do carro se não houver fogo.']),
      ]),
    ] },
    { titulo: 'Rua para todos', sub: 'Poluir menos e conviver melhor.', licoes: [
      licao('ambiente', 'Meio ambiente', 6, [
        AULA('O que sai do escapamento', `
Queimar combustível move o carro e também solta gases e partículas. Os que mais caem na prova:

- **Monóxido de carbono (CO):** sem cor e **sem cheiro**. Toma o lugar do oxigênio no sangue. Em garagem fechada, mata em minutos, e a pessoa só sente sono.
- **Gás carbônico (CO2):** não intoxica na rua, mas reforça o **efeito estufa**, que aquece o planeta.
- **Óxidos de nitrogênio e de enxofre:** irritam os pulmões e formam a **chuva ácida**.
- **Material particulado:** a fumaça preta, comum em motores a diesel desregulados. Entra fundo nos pulmões.

> Cuidado: nunca ligue o motor em garagem fechada, nem para "esquentar". E não durma no carro com o motor ligado.

## Inversão térmica
No inverno, uma camada de ar quente pode ficar por cima do ar frio, como uma tampa. A poluição não sobe e se concentra perto do chão. É por isso que olhos e garganta ardem mais nos dias frios e secos.
`),
        VF('Dá para sentir o cheiro do monóxido de carbono.', false, 'Ele não tem cheiro. Por isso é tão perigoso.'),
        AULA('Peças que protegem o ar e os ouvidos', `
## Catalisador
Fica no escapamento e **transforma** gases tóxicos em outros menos nocivos. Tirar ou substituir por um cano comum polui muito mais e é irregular.

## Combustíveis
**Etanol** e **biodiesel** são **renováveis**: vêm de plantas, que retiram gás carbônico do ar enquanto crescem. **Gasolina, diesel e gás natural** vêm de reservas que acabam.

## Barulho
O **silenciador** do escapamento abafa o ruído do motor. Escapamento aberto, som alto e buzina causam **poluição sonora**: irritação, insônia, dor de cabeça e perda de audição.

> Por quê perda de audição é tão séria: as células do ouvido que morrem **não voltam**. O dano é pequeno a cada dia e definitivo no fim.

Soltar fumaça acima do permitido é infração **grave**, e o som que incomoda do lado de fora também.
`),
        LIGA('Ligue cada um', [['Catalisador', 'Reduz gases tóxicos'], ['Monóxido de carbono', 'Gás sem cheiro que mata'], ['Etanol', 'Combustível renovável']], 'Os três caem na prova.'),
        P('O que o catalisador faz?', 'Transforma gases tóxicos', ['Aumenta a potência', 'Abafa o barulho', 'Filtra o óleo do motor'], 'Quem abafa o barulho é o silenciador.'),
        AULA('Lixo e hábitos', `
## Lixo do carro
**Óleo, bateria, pneus, fluidos e filtros** são perigosos e não vão para o lixo comum, o ralo ou o quintal.

- **óleo:** forma uma película que impede a água de receber oxigênio e luz. Volta para o posto ou a loja
- **bateria:** tem chumbo e ácido. A loja recebe a antiga na troca
- **pneu:** demora séculos para se decompor e acumula água, onde nasce o mosquito da **dengue**

**Lixo pela janela** é infração **média**. Ele entope bueiros e causa enchentes. Uma ponta de cigarro na beira da estrada pode começar um incêndio, e a fumaça cobre a pista.

## Dirigir gastando menos
- **pneus calibrados**: murchos, seguram o carro
- **aceleração suave** e marcha certa
- manutenção em dia, com velas e filtros bons
- sem peso inútil no porta-malas
- menos viagens: **carona, ônibus, bicicleta** e a pé

> Por quê a suavidade economiza: cada freada forte joga fora, em forma de calor, o combustível que você gastou para acelerar.
`),
        P('Você trocou o óleo em casa. O que faz com o usado?', 'Levo a um ponto de coleta', ['Jogo no ralo', 'Enterro no quintal', 'Ponho no lixo comum'], 'Um litro de óleo contamina uma quantidade enorme de água.'),
        P('Qual hábito gasta mais combustível?', 'Acelerar e frear forte', ['Calibrar os pneus', 'Desligar em parada longa', 'Tirar peso do porta-malas'], 'Dirigir suave economiza e polui menos.'),
        RESUMO(['CO não tem cheiro e mata em lugar fechado.', 'CO2 é o do efeito estufa.', 'Catalisador trata os gases. Silenciador abafa o ruído.', 'Etanol e biodiesel são renováveis.', 'Óleo, bateria e pneu: ponto de coleta.']),
      ]),
      licao('cidadania', 'Convivência', 5, [
        AULA('A rua é de todos', `
O Código começa dizendo que o trânsito em condições seguras é um **direito de todos** e um dever dos órgãos de trânsito. "Todos" inclui quem anda a pé, de bicicleta, de ônibus, de cadeira de rodas.

Trânsito, para a lei, é o uso das vias por **pessoas, veículos e animais**, parados ou em movimento. O pedestre também **é** trânsito.

## Quem precisa de mais cuidado
- **Idosos:** andam mais devagar, enxergam e ouvem menos, e uma queda pode ser grave.
- **Crianças:** são baixas, distraem-se e não calculam a velocidade dos carros.
- **Pessoas com deficiência visual:** usam a **bengala** e os sons. Pare por completo e não buzine. A bengala branca indica cegueira, a verde indica baixa visão, e a vermelha e branca, surdocegueira.
- **Cadeirantes:** ficam abaixo da altura do capô. Um carro na rampa os obriga a ir para a pista.

> Exemplo: você para em cima da rampa "só um minuto". Uma pessoa em cadeira de rodas precisa voltar o quarteirão inteiro ou disputar espaço com os carros.
`),
        P('Um idoso atravessa devagar, e o sinal vai abrir. O que você faz?', 'Espero, sem buzinar', ['Buzino de leve', 'Avanço aos poucos', 'Peço que corra'], 'Pressa assusta, e susto derruba.'),
        P('Uma pessoa com bengala branca espera na faixa. O que você faz?', 'Paro por completo e espero em silêncio', ['Buzino para avisar que parei', 'Passo antes que ela comece', 'Grito que pode atravessar'], 'Ela se guia pelos sons. A buzina confunde e assusta.'),
        AULA('Conviver evita acidentes', `
Boa parte dos conflitos nasce de achar que o outro fez de propósito. Quase sempre ele se distraiu, está perdido ou aprendendo.

- deixe entrar quem espera há tempo
- agradeça com um gesto
- não dispute vaga nem faixa
- quem erra e pede desculpas encerra o assunto

> Exemplo: um carro da autoescola morre na sua frente, na subida. Lembre que você vai estar naquele lugar. Dê espaço e espere.

## Sinistro, e não acidente
A lei brasileira passou a usar a palavra **sinistro**. "Acidente" sugere azar, algo que ninguém podia evitar. A maioria tem uma causa: velocidade, álcool, distração, manutenção.

## Visão Zero e Pnatrans
**Visão Zero** é a ideia de que **nenhuma morte no trânsito é aceitável**: como as pessoas erram, vias, veículos e regras devem impedir que o erro mate. O **Pnatrans** é o plano nacional que tem a meta de reduzir as mortes no trânsito **pela metade** em dez anos.
`),
        VF('Acidentes são azar, não há o que fazer.', false, 'Quase todos podem ser evitados. Por isso a lei fala em sinistro.'),
        LIGA('A atitude certa', [['Idoso na faixa', 'Esperar com calma'], ['Ciclista à frente', 'Passar a 1,5 m'], ['Motorista agressivo', 'Deixar ir']], 'Respeito também é segurança.'),
        RESUMO(['Trânsito é feito de pessoas, veículos e animais.', 'Idoso, criança e pessoa com deficiência precisam de mais tempo e espaço.', 'Com bengala: pare por completo, sem buzinar.', 'Sinistro tem causa e pode ser evitado.', 'Visão Zero: nenhuma morte é aceitável.']),
      ]),
    ] },
  ],
}
