# Regras deste projeto

Leia este arquivo inteiro antes de mexer em qualquer coisa. Depois leia `docs/1-ARQUITETURA.md`. Para escrever conteúdo, leia também `docs/2-CONTEUDO.md`; para mexer em telas ou textos, `docs/3-ESTILO.md`.

## O que é

App Android de cursos: uma casca em Kotlin com uma WebView que mostra um único `index.html`, feito em JavaScript puro, sem framework. O dono do projeto não programa no dia a dia: ele recebe um zip, envia ao GitHub, e o GitHub gera o APK. Fale com ele em português do Brasil, em respostas curtas, dizendo o que mudou e o que não foi testado.

## Preparar

```bash
cd web && npm install
node confere.mjs                 # confere o conteúdo
node build.mjs --navegador       # cria o app e web/navegador.html
pip install playwright           # uma vez; use o Chrome que já existir
python3 testes/tudo.py light 390 800
```

## O ciclo de toda mudança

1. Leia o arquivo que vai mudar antes de mudar.
2. Mude o mínimo. Não reescreva um arquivo que funciona.
3. `node confere.mjs`: zero erros.
4. `node build.mjs --navegador`.
5. `python3 testes/tudo.py light 390 800` e `python3 testes/tudo.py dark 360 640`. Os dois precisam dizer PASSOU.
6. **Olhe as fotos** em `web/testes/fotos`, pelo menos as das telas que mudaram. O teste não vê texto cortado nem tela feia.
7. Mexeu em `cloud.js`, `premium.js`, `conta.js` ou `store.js`: rode também `python3 testes/nuvem.py`.
8. Mexeu em `revisao.js`: rode também `node testes/revisao.mjs`.
9. Entregue o zip (comando abaixo) e diga o que foi testado e o que não foi.

```bash
# na pasta de cima do projeto
rm -f app.zip && zip -qr app.zip NOME_DA_PASTA -x "*/node_modules/*" "*/navegador.html" "*/testes/fotos/*" "*/__pycache__/*" "*/.git/*"
```

A pasta `.github` começa com ponto. Confira que ela entrou no zip: sem ela, o GitHub não gera o app.

## Nunca

- **Nunca mude nem reaproveite um id** de pergunta ou de lição depois de publicado. O progresso das pessoas está preso a ele. Para corrigir uma pergunta, mude o texto e mantenha o id. O `confere.mjs` acusa id que sumiu.
- **Nunca mude o formato dos dados** em `store.js` sem ler também o formato antigo.
- **Nunca mude o `id` do app** depois da primeira publicação.
- **Nunca ponha segredo no código nem peça no chat**: chave de assinatura, senha, `sb_secret_...`, JSON da conta do Google. No app vai só a chave pública do Supabase.
- **Nunca invente fato, artigo de lei, número ou estatística.** Sem fonte confirmada, não entra. Se não conseguiu confirmar, diga ao dono.
- **Nunca diga que testou** o que não testou. O APK em um celular de verdade, a compra e o envio de e-mail não dá para testar daqui.
- **Nunca tire uma função** para simplificar sem perguntar.
- Não troque a base por React, Flutter ou outra coisa. Não acrescente biblioteca sem necessidade real.
- Não edite `app/src/main/assets/index.html` nem `site/`: os dois são gerados pelo build.
- Não edite o nome ou o id à mão nos arquivos do Android. Mude `web/app.config.mjs` e rode `node aplicar.mjs`.

## Se algo der errado

- **Tela em branco:** abra `web/navegador.html` com o console. Quase sempre é um erro de sintaxe ou um import que não existe.
- **"Ação repetida" no console:** dois botões com o mesmo `data-a`. Renomeie um.
- **"Botão sem ação":** o `data-a` do botão não existe em `A`.
- **O GitHub não gera o APK:** peça ao dono o texto do passo que ficou vermelho. Os motivos comuns estão em `docs/4-PUBLICAR.md`.
- **Limite do chat chegando:** entregue o zip, faça um resumo curto do que falta e diga para abrir outro chat com `prompts/09-continuar.md`.
