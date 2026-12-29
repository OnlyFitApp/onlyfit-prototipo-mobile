# Padrão visual da web

Aprovado pelo Daniel em 28/12/2026. Vale para o portal (`onlyfit-web`) e para toda tela nova desenhada em `web/`. A versão ao vivo é a área "Padrão visual" do protótipo da web. As cores, as letras e as regras de uso são as mesmas do app.

Arquivos: `web.css` (cores, medidas e larguras de tela), `kit.js` (componentes), `areas/*.js` (telas). Tela nova usa só componentes de `kit.js`; se faltar um, ele entra no kit e na área "Padrão visual".

## Estrutura

| Tipo | Largura | Uso | Função |
|---|---|---|---|
| Leitura | 680 px | um formulário, um texto, feed | `W.page({w:'leitura'})` |
| Padrão | 1.120 px | listas, catálogos, detalhe com coluna lateral | `W.page()` |
| Trabalho | 1.360 px | tabelas, agenda, conversas, editores | `W.page({w:'trabalho'})` |
| Passos | 1.120 px, sem menu | criar algo do começo ao fim | `W.flow()` |
| Pública | 1.120 px, sem menu | visitante sem conta | `W.pub()` |
| Entrada | duas metades | login, cadastro, senha | `W.auth()` |

- Ordem fixa: caminho (só do segundo nível em diante), título com uma ação principal à direita, abas ou filtros, conteúdo, coluna lateral.
- O espaço do negócio usa a mesma casca, com o menu do negócio (`biz:1`).
- Nenhuma tela é só uma coluna de celular centralizada em tela grande.

## Responsivo

Toda tela funciona em 1.440, 1.024, 820 e 390 px, sem rolagem lateral da página.

| Largura | Menu | Conteúdo |
|---|---|---|
| 1.200 px ou mais | 248 px, com nomes | duas colunas |
| 768 a 1.199 px | trilho de 76 px | duas colunas; uma abaixo de 960 px |
| até 767 px | barra de baixo e menu em folha | uma coluna; tabela vira cartão; janela vira folha de baixo |

No celular, as ações dos passos ficam fixas embaixo, a aba ativa sempre começa à vista e, em linha estreita, selo e valor descem para baixo do nome.

Área de toque mínima: 44 px. Nada depende de passar o mouse por cima.

## Hierarquia

- Um botão principal (degradê) por contexto. Os outros são neutros ou só texto.
- O que a pessoa veio fazer aparece primeiro. Configuração rara fica recolhida (`W.fold`), com o valor atual à vista.
- Nunca há menu lateral dentro de menu lateral (decisão do Daniel em 28/12/2026). As seções de uma página ficam em abas no topo (`W.secs`), abaixo do título.
- As abas ficam em uma linha, com o nome inteiro e a mesma letra em toda largura. Quando não cabem, a linha rola, a aba ativa começa à vista e uma seta mostra que há mais.
- Página com muitas seções: a lista de entrada separa por grupo e as abas mostram só as seções do grupo aberto, como em Configurações. Segundo nível dentro de uma aba usa `W.seg`, com até quatro opções.
- Formulário longo vira passos ou seções em abas. Nunca mais de sete campos visíveis de uma vez.
- Uma única barra de salvar por tela (`W.save`), que só aparece quando algo mudou.

## Componentes

| Preciso de | Uso | Não uso |
|---|---|---|
| Comparar valor ou situação | `W.table` | cartões com número solto |
| Lista simples | `W.list` e `W.row` | cartão para cada linha |
| Itens que a imagem identifica | `W.grid` e `W.tile`, mesma altura, 1:1 | imagem definindo a altura |
| Escolher entre poucas opções | `W.opts` ou `W.chips` | seletor do navegador |
| Trocar de assunto na mesma tela | `W.tabs`, traço só sob o texto | pílulas como abas |
| Seções de uma página | `W.secs`, abas no topo | segundo menu lateral |
| Segundo nível dentro da aba | `W.seg`, até quatro opções | outra linha de abas |
| Decisão ou até quatro campos | `W.modal` | janela dentro de janela |
| Ver um item sem sair da lista | `W.drawer` | página nova para três dados |
| Apagar | `W.confirm`, botão vermelho e "Voltar" | apagar sem confirmar |
| Achar pessoa | `W.people`: nome, usuário ou e-mail, lista ao digitar | mostrar o e-mail |
| Data | `W.cal`: mês e ano, "Hoje" fora do dia atual | seletor do navegador |
| Carregar, vazio, erro | `W.loading`, `W.empty`, `W.error` | texto solto |

## Texto e imagem

- Sem frase que ensina a usar a tela. Rótulo claro resolve.
- Sem reticências cortando texto. Texto secundário nunca menor que 13 px.
- Campo é obrigatório por padrão; só o opcional leva "(opcional)".
- Foto de pessoa é quadrada. Miniatura de vídeo não leva ícone de play.
- Pessoa em lista: foto no canto da linha, com o mesmo recorte da foto do perfil, em tamanho menor. Todas as linhas têm a mesma altura. Aqui, e só aqui e nos cartões de compra, o texto comprido leva reticências (decisão do Daniel em 29/12/2026).
- Capa no topo: a foto aparece inteira, em qualquer formato, com ela mesma desfocada na sobra. A moldura é igual para todo tipo de oferta (decisão do Daniel em 29/12/2026).
- Erro sempre com "Tentar novamente"; nenhuma tela sem saída.
- Claro e escuro sempre, nas duas versões desde o primeiro desenho.

## Tela nova

1. Escolher o tipo de estrutura na primeira tabela.
2. Buscar referências do mesmo tipo de tela no Mobbin.
3. Desenhar em `web/areas/<área>.js` com `hoje`, `fica`, `refs`, `rota` e `arq`.
4. Rodar `node web/checa.mjs`.
5. Medir com `web/medir.js` (sobra lateral, texto que não cabe e contraste) e olhar em 1.440, 820 e 390 px, claro e escuro.
6. Aprovar no protótipo antes de escrever no produto.
