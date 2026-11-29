# Revisão pt-BR: o que um falante nativo deve olhar primeiro

1. **Nomes das técnicas** (ver GLOSSARY.md). Confirmar se "Único nu", "Único oculto", "Par nu", "Par oculto", "Trio nu", "Par apontador" e
   "Redução bloco-linha" são os termos mais usados pelas comunidades brasileiras (alternativas: "Candidato único", "Número único",
   "Redução caixa-linha", "Claiming"). X-Wing, XY-Wing e Swordfish ficaram em inglês, com a explicação ("asa em X", "peixe-espada") só no guia.
2. **"Bloco" para o quadrado 3x3.** Alternativas comuns: "região", "quadrante", "caixa". Escolhi "bloco" em todo o site; se mudar, mudar também a técnica "bloco-linha" e o slug.
3. **Frases com nomes de regiões geradas pelo código** (`features.hint.region.*`, `features.explain.*`): as regiões levam artigo ("a linha 3",
   "o bloco 1") e as frases evitam preposições coladas (por isso "Observe {unit}:" e "Olhe para {region}"). Conferir se as dicas soam naturais.
4. **Nomes de técnicas em frases**: usei "a técnica {technique}" e dois-pontos para não depender de gênero. Verificar se não soa repetitivo.
5. **Termos de busca**: títulos e descrições foram escritos em torno de "sudoku online grátis", "jogar sudoku", "sudoku fácil/difícil",
   "como jogar sudoku", "sudoku para imprimir", "resolver sudoku", "sudoku diário". Confirmar se o título de "Resolvedor" (usei "Resolver Sudoku")
   e o botão "Resolvedor" no menu soam bem.
6. **Níveis**: "Especialista" para o nível expert (alternativas: "Expert", "Muito difícil"). "Diário" no menu e "sudoku diário" nos textos.
7. **Registro**: "você", tom amigável. "Toque" para ações no celular, "clicar" não aparece. "Chutar" para guess (coloquial).
8. **Slugs**: facil, medio, dificil, especialista, diario, como-jogar, estrategia, resolvedor, imprimir, sobre, privacidade, aprender, praticar, jogar,
   criancas, widget, incorporar; técnicas: unico-nu, unico-oculto, par-nu, par-apontador, reducao-bloco-linha, par-oculto, trio-nu (x-wing, xy-wing e swordfish iguais ao inglês).
9. **Página "Sobre"**: cita os idiomas disponíveis (inglês, japonês, alemão, francês e português do Brasil); atualizar se a lista mudar.
10. **Sequência (streak)** traduzida como "sequência diária"; "Conquistas" para milestones; "Nível de habilidade" para skill rating.
11. **Abreviação de células** (`L{row}C{col}`, ex.: L3C5) no lugar de r3c5, por ser "linha/coluna" em português.

## Added with the live switch (guias longos e ajustes de busca)

O idioma entrou no ar (`live`) sem revisão de falante nativo. Os guias novos (`guides.ts`, `guides-techniques.ts`) foram escritos a partir do inglês, com os mesmos nomes de técnicas e a mesma estrutura. Pontos a conferir, do mais importante ao menos:

1. **Nomes das técnicas nos guias longos** (dez guias). Repeti os termos do GLOSSARY.md; a incerteza maior continua sendo se "Único nu/oculto", "Par apontador" e "Redução bloco-linha" são o que a comunidade brasileira realmente usa. Nos guias, "candidato único" e "reivindicação" aparecem como sinônimos na definição.
2. **"Região" para a unidade (linha, coluna ou bloco).** O GLOSSARY.md proíbe "região" para o bloco 3×3, mas o `techniques.ts` já usava "região" para a unidade, então mantive esse uso nos guias e defini o termo no glossário ("Região"). "House" ficou como verbete próprio, explicado como sinônimo. Verificar se não confunde.
3. **Termos de padrões avançados escolhidos por mim**: "pivô" e "pinça" (pivot/pincer, já usados em `techniques.ts`), "linha-base" e "linha de cobertura" (base/cover line), "célula bivalente" (bivalue cell), "peixe (fish)" para a família X-Wing/Swordfish/jellyfish, "candidatos travados" (locked candidates), "células vizinhas" (peers) e "enxergar" para "ver" uma célula. Não achei padrão consolidado em português; alternativas: "bivalor", "dois candidatos", "linhas de base".
4. **Glossário (cerca de 40 verbetes).** Termos que defini sozinho: "Colocação" (placement), "Eliminação", "Chute" (guessing, mantendo o "chutar" do site), "Backtracking" (mantido em inglês, com a explicação na definição), "Resolvedor ao estilo humano" (human-style solver), "Classificação de dificuldade", "Quantidade de pistas" (clue count). Confirmar se soam naturais.
5. **Frases com peças geradas pelo código** (`{technique}`, `{other}`, `{cell}`, `{list}`): usei "a técnica {technique}", dois-pontos e "e" (sem preposição colada) para não depender de gênero ou artigo. Verificar `compareHeading` ("Comparação: {technique} e {other}") e `data.summary` ("usam a técnica {technique}"), além de `dataHeading` ("esta técnica", sem inserir o nome).
6. **XYZ-Wing**: a resposta do guia XY-Wing diz que as dicas e classificações usam só o XY-Wing, como no inglês.
7. **Título e descrição do arquivo diário** (`pages.archive`): encurtados para que a descrição final fique em até 155 caracteres mesmo com data longa e nível "Especialista". O título perdeu o "| Sudoku Haven" pela mesma razão; os títulos de lição e de treino também ficaram sem a marca por causa do limite de 60 caracteres. Se preferir manter a marca, será preciso encurtar outra parte.
8. **Termos de busca novos** (ver KEYWORDS.md): home em torno de "sudoku online grátis" e "jogar sudoku"; "sudoku fácil/médio/difícil/especialista" por nível; "resolver sudoku" no resolvedor; "estratégias de sudoku" na central; "regras do sudoku" e "como jogar sudoku" nas regras; "sudoku para imprimir", "sudoku para crianças", "aprender sudoku". Confirmar se "sudoku especialista" é mesmo mais buscado que "sudoku expert" ou "sudoku muito difícil".
9. **Grafia errada na FAQ da home**: usei "sudoko" (uma só vez, na pergunta); trocar por outra se o revisor souber de uma mais comum.
10. **Registro e tom** seguem o resto do site ("você", "toque"); no texto infantil usei "casa" para célula, como diz o glossário. Confira também "issue" no link de contato (`about.contactLinkText`), mantido em inglês por ser como o GitHub aparece para o usuário.
11. **Dados e números**: nada foi escrito à mão; `givensRange` virou "de {min} a {max}". Os poucos números literais (20 vizinhas, 27 regiões, 81 células, "dez técnicas") vêm do inglês.
