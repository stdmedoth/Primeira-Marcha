# Como escrever o conteúdo

O conteúdo é o que decide se o app presta. O motor já funciona: gaste o tempo aqui.

## Ordem de trabalho

1. **Fontes.** Junte as fontes oficiais e anote os endereços. Sem fonte, não escreva.
2. **Mapa.** Liste cursos, unidades e lições, e mostre ao dono antes de escrever.
3. **Uma lição completa**, com as perguntas dela. Mostre e ajuste o tom.
4. **O resto em lotes** de uma unidade por vez, com `node confere.mjs` depois de cada uma.
5. **Segunda leitura:** abra a fonte de novo e confira cada número, prazo e exceção.

## Curso

Um arquivo em `src/conteudo/cursos/`, importado em `src/conteudo/index.js`:

```js
export default {
  id: 'transito', titulo: 'Trânsito do zero', sub: 'Uma linha sobre o curso.', cor: '#8FA4FF',
  guia: 'nina', fala: 'O que o responsável diz ao abrir o módulo.',   // personagem de src/nucleo/elenco.js
  unidades: [{
    titulo: 'Placas', sub: 'Uma linha.',
    licoes: [{ id: 'placas-reg', titulo: 'Placas que mandam', min: 4, passos: [ /* ... */ ] }],
  }],
}
```

As cores que combinam: `#FF7A5C` `#FFC445` `#62D292` `#58C9DC` `#8FA4FF` `#C2A0FF` `#FF9CC7`. O texto por cima delas é escuro.

## Os sete tipos de passo

```js
{ t: 'texto', titulo: 'Amarelo é aviso', fig: 'A-18', txt: 'Texto com **negrito**.\n\n- lista\n- lista' }
{ t: 'pergunta', q: '', fig: 'R-1', certa: '', erradas: ['', '', ''], ex: 'por que a certa é certa' }
{ t: 'vf', q: 'Uma afirmação.', certa: false, ex: '' }
{ t: 'toque', q: 'Qual destas...?', figs: ['R-1', 'R-2', 'R-19'], certa: 'R-1', ex: '' }
{ t: 'pares', q: '', pares: [['fig:A-14', 'Semáforo'], ['192', 'SAMU'], ['193', 'Bombeiros']], ex: '' }  // 3 a 5
{ t: 'ordenar', q: 'Do primeiro ao último', itens: ['primeiro', 'segundo', 'terceiro'], ex: '' }           // na ordem certa
{ t: 'digitar', q: '', certa: ['60', '60 km/h'], ex: '' }                                                  // respostas aceitas
```

A ordem das alternativas é sorteada: nunca escreva "a primeira opção" nem "todas as anteriores". Tabelas funcionam em `txt`, no formato `| a | b |`.

**Atalhos.** As lições deste app usam `src/conteudo/atalhos.js`: `T` texto, `P` pergunta, `VF`, `QUAL` (toque), `LIGA` (pares), `ORDEM` e `ESCREVE`. O banco usa `banco(prefixo, tema)(licao, fonte, linhas)`, em que o primeiro número da linha vira o id. O resultado é o mesmo formato acima.

## Uma boa lição

- De 5 a 10 passos, uns 4 minutos. **Uma ideia por passo.**
- Comece pelo que a pessoa reconhece e termine no que ela erra.
- No máximo dois textos seguidos. Ensinou, perguntou.
- Texto curto: até umas 60 palavras por passo. Frase curta, palavra comum, "você".
- Explique o **motivo** da regra. Quem entende o motivo não decora.
- Só pergunte o que já foi ensinado na lição.
- Use figura quando ela ajuda a entender, e não para enfeitar.

## Banco de perguntas

Um arquivo por tema em `src/conteudo/banco/`:

```js
{ id: 'sin-001', licao: 'placas-reg', tema: 'sinal', nivel: 1, q: '', fig: 'R-1',
  certa: '', erradas: ['', '', ''], ex: '', fonte: 'CTB, art. 29, III' }
```

- `id`: prefixo e número, para sempre. Numere em sequência e nunca reaproveite.
- `licao`: em que lição isso é ensinado. Cada lição precisa de **pelo menos 10** perguntas suas, só sobre ela; 15 ou mais evita repetição. Pode ficar sem `licao`, se servir só ao simulado.
- `tema`: um dos temas de `app.config.mjs`. `nivel`: 1 fácil, 2 médio, 3 difícil.
- `fonte`: onde está escrito, com artigo ou página.

**Pergunta boa:** uma só resposta defensável; erradas que alguém escolheria de verdade; alternativas de tamanho parecido; sem pegadinha de palavra; a explicação diz o motivo e, se ajudar, por que a errada mais tentadora está errada. Varie: situação, figura, número, "o que você faz".

## Perguntas de prova real

Se houver um banco oficial, prefira ele ao texto inventado, mantendo o enunciado e as alternativas exatamente como são. Confira antes se o uso é permitido e registre a fonte. Bancos oficiais também têm erros: se a resposta oficial parecer contrariar a norma, não corrija por conta própria. Separe em uma lista e mostre ao dono.

Importe por script, nunca à mão, e guarde o script no projeto. Depois confira: a quantidade bate com a do documento, toda pergunta tem uma certa e três erradas, as figuras estão nas perguntas certas, e 30 sorteadas foram comparadas uma a uma com o original.

## Figuras

São SVG, em `figuras.js`, usadas pelo nome: a lista está no alto do arquivo. As placas vêm de `placas.json`, gerado por `web/importa/placas.py`. Assim ficam nítidas, leves e funcionam sem internet. Figura nova entra em `figura(nome)` e recebe um `aria-label` que **não entregue a resposta**.

Imagem pronta (foto, PNG) também dá: importe com `loader` de `dataurl` no `build.mjs` e devolva `<img class="fig">`. Só use imagem com direito de uso, e cuide do tamanho: acima de uns 15 MB o app demora a abrir.

Depois de desenhar, abra a foto da figura grande e compare com a oficial. Um risco a mais muda o sentido de uma placa.

## Catálogo

`acervo.js` alimenta a aba de consulta: placas, verbetes, fórmulas. Precisa de 4 itens ou mais, com nomes diferentes. O treino do catálogo é montado sozinho. Se o assunto não tem catálogo, tire a aba de `ABAS` em `main.js` e a chamada `acervo(U)`.

## Antes de publicar

`node confere.mjs --publicar` grava os ids em `ids-publicados.json`. Daí em diante, ele acusa se algum sumir. Esse arquivo vai junto no repositório.
