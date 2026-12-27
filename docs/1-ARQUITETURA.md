# Como o código funciona

## Pastas

```
app/                    casca Android (Kotlin). Raramente muda
  src/main/assets/      index.html (gerado) e nuvem.json
  src/main/kotlin/      MainActivity (tela), Ponte (o que a tela pode pedir), Banco (SQLite),
                        Conta (login), Loja (assinatura), Avisos (lembretes), Cofre (sessão cifrada)
.github/workflows/      apk.yml gera o app; pagina.yml publica o site
nuvem/                  banco.sql e a função que confere a assinatura
site/                   gerado pelo build a partir de web/site
web/
  app.config.mjs        nome, prova, temas, limites, etapas e fontes. COMECE AQUI
  aplicar.mjs           leva nome, id e cor para o lado Android
  build.mjs             junta tudo em um arquivo
  confere.mjs           confere o conteúdo
  navegador.js          faz o papel do Android no navegador
  testes/               base.py, tudo.py, nuvem.py
  src/main.js           navegação e desenho das telas
  src/nucleo/           o motor, sem nada do assunto do app
  src/telas/            uma tela ou um grupo de telas por arquivo
  src/conteudo/         o assunto do app: cursos, perguntas, figuras, catálogo
```

A regra que mantém o modelo reaproveitável: **o assunto só aparece em `conteudo/` e em `app.config.mjs`**. O motor e as telas não sabem que o exemplo é de trânsito. As duas exceções são textos fixos: a linha "Placas, revisão e treino por tema" em `telas/premium.js` e as frases dos lembretes em `nucleo/lembrar.js`.

## Uma tela

Cada arquivo em `telas/` exporta uma função que recebe `U` e registra o que tem:

```js
export function exemplo(U) {
  const { V, A, go, draw, esc, btnIc } = U
  V.exemplo = v => `<div class="bar">${btnIc('back', 'volta', 'Voltar')}<h2>Exemplo</h2></div>
    <section class="block"><p>${esc(v.nome)}</p><button class="cta wide" data-a="exOi">Oi</button></section>`
  U.after.exemplo = v => { /* opcional: roda depois de desenhar */ }
  A.exAbre = nome => go('exemplo', { nome })
  A.exOi = () => U.toast('Oi!')
}
```

Depois, importe e chame em `main.js`. Todo texto que vem de dados passa por `esc()`; texto com **negrito**, lista ou tabela passa por `rich()`.

| Em `U` | O que faz |
|---|---|
| `go(tela, dados)` | abre uma tela por cima |
| `troca(tela, dados)` | abre no lugar da atual |
| `back()`, `tab(aba)` | volta; troca de aba |
| `draw()` | redesenha sem mexer na rolagem |
| `draw(true)` | redesenha como tela nova, do topo |
| `sheet(html)`, `closeSheet()` | folha que sobe de baixo |
| `toast(texto, ruim)` | aviso curto |
| `COR.tela = v => '#...'` | cor de fundo da tela inteira |
| `limite(chave)` | limite do gratuito, ou infinito no Premium |
| `livre(curso, n)` | a unidade n está liberada? |
| `abreLista(modo, titulo, ids)` | começa uma lista de perguntas do banco |
| `saidas.tela = () => true` | pergunta antes de sair dessa tela |

As ações são globais: `data-a="exOi"` chama `A.exOi(valor, botao)`, e `data-v` é o valor.

## Dados

`store.js` guarda tudo em `db`, um `Map` por tipo, e espelha no SQLite. Os tipos e os campos estão comentados no alto do arquivo. Use sempre `put`, `del` e `setCfg`: são eles que gravam e que avisam a sincronização. `cfg` são os ajustes; só os listados em `SHARED` vão para outros aparelhos.

## O caminho de uma resposta

1. `pergunta.js` desenha o exercício e recebe o toque.
2. A tela dona (`licao.js` ou `lista.js`) soma pontos e toca o som.
3. Se a pergunta é do banco, `revisao.js` marca quando ela volta (algoritmo FSRS).
4. `progresso.js` soma o dia, a sequência e a chance de passar.

**Repetição espaçada.** Só os erros entram na fila, venham da lição, do desafio, do treino ou do simulado. A regra está no alto de `revisao.js`: errou, volta amanhã; cada acerto no dia marcado empurra para mais longe (FSRS); com 3 acertos em dias diferentes, está dominada; errou de novo, recomeça. Com a data da prova marcada, nada volta depois da véspera. A tela é `telas/caderno.js`. Os exercícios das lições ganham um id feito do próprio texto, em `conteudo/index.js`: mudou o enunciado, é outra pergunta. Teste: `node testes/revisao.mjs`.

**Módulos.** Cada curso tem `guia` (o responsável, de `elenco.js`), `fala` e um emblema em `conteudo/simbolos.js`, que também tem o símbolo de cada lição e o cenário.

## Chance de passar

Fica em `chance()`, em `progresso.js`. Para cada tema, usa a última resposta de cada pergunta e supõe chute no que a pessoa ainda não viu. Depois calcula a probabilidade de alcançar o mínimo. É uma estimativa, e a tela diz isso. Não a apresente como garantia.

## Novo tipo de exercício

1. Em `pergunta.js`: `prepara` (sorteios), `corpo` (desenho), `retorno` se precisar, e a ação em `acoes`. Termine sempre com `acaba(e, certo)`.
2. Em `confere.mjs`: acrescente em `TIPOS` e as checagens dele.
3. Em `testes/tudo.py`: ensine `responde()` a responder.
4. Documente em `docs/2-CONTEUDO.md` e use em uma lição.

## Android

A tela fala com o Android por `window.Native` (`Ponte.kt`), e o Android responde chamando funções `window.__alguma`. Função nova precisa das duas pontas e de um substituto em `navegador.js`. Antes de chamar algo que pode não existir em uma versão antiga, use `N.funcao?.()`.
