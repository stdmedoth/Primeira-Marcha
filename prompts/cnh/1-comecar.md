Anexei um modelo de app Android de cursos. Quero criar um app para quem vai tirar a primeira habilitação no Brasil, melhor para estudar que o app oficial, o CNH do Brasil. Ele é independente: não substitui o curso oficial, não emite certificado e não pode parecer do governo.

Antes de mudar qualquer coisa:

1. Descompacte em uma pasta nova.
2. Leia `CLAUDE.md` inteiro, `docs/CNH.md`, `docs/1-ARQUITETURA.md`, `docs/2-CONTEUDO.md` e `docs/3-ESTILO.md`. Siga essas regras até o fim.
3. Rode, sem mudar nada: `node confere.mjs`, `node build.mjs --navegador` e `python3 testes/tudo.py light 390 800`. Olhe algumas fotos em `web/testes/fotos`.
4. Pesquise na web se algo de `docs/CNH.md` mudou: número de questões, acertos, tempo, versão do Banco Nacional de Questões, aulas práticas. Use fontes do governo. Corrija o documento, se for o caso.

Depois me responda em poucas linhas: se o modelo rodou, o que mudou nas regras, três sugestões de nome que não pareçam oficiais (pesquise se já existem na Play Store) e o que você precisa de mim.

Ainda não escreva conteúdo.
