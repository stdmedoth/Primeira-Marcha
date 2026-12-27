Anexei o PDF do Banco Nacional de Questões da Senatran.

Siga `prompts/04-banco-oficial.md` com estas particularidades:

- cada questão tem nível (fácil, intermediário, difícil), enunciado, código da placa quando há, a certa, três erradas e um comentário;
- os módulos viram os temas assim: Placas, Cores e Caminhos em `sinal`; Na Direção da Segurança em `circula`; Escolhas e Consequências em `infra`; Cuidar, Agir e Preservar em `cuida`;
- use prefixos novos nos ids: `bns-0001`, `bnc-0001`, `bni-0001` e `bnp-0001`, nessa ordem de temas;
- conte as questões de cada módulo no PDF e acerte os pesos em `app.config.mjs` com esses números;
- liste os códigos de placa usados e quantas questões dependem de cada um. Questão cuja placa ainda não existe fica fora do sorteio até a placa ser desenhada: acrescente `espera: 'R-15'` nela e filtre em `conteudo/index.js`;
- as 57 perguntas de exemplo saem do banco quando cada lição tiver 10 oficiais ou mais. O app ainda não foi publicado, então os ids delas podem sumir;
- a primeira versão pode ter lições com menos de 10. Nesse caso, mantenha as de exemplo só nelas.

Os totais precisam bater com o PDF. Entregue o zip e a lista das placas que faltam, das mais usadas para as menos usadas.
