---
name: OnlyFit
description: Desafios, Lugares, Feed de atividades, Mercado, Coprodução e Entrega · 28/12/2026
colors:
  gradient-start: "#2CB498"
  gradient-end: "#4C89BC"
  dark-background: "#0C0D0F"
  dark-surface: "#16181B"
  light-background: "#F7F7F6"
  light-surface: "#FFFFFF"
---
# OnlyFit · Sistema visual

**Referência vigente · 28/12/2026.** O detalhe de “30 dias de corrida leve” define a identidade das páginas novas e reformuladas. A fonte é o DESIGN.md de onlyfit-prototipo-mobile. Atualize o guia e as imagens juntos a cada nova aprovação. Se houver versões divergentes, confira a última referência aprovada no protótipo antes de editar.

## Abrir antes de desenhar

Para venda de desafios, busca de profissionais e seleção de conteúdo, veja [Mercado, Coprodução e Entrega](#mercado-coprodução-e-entrega).

Abra também o [Convite de coprodução nos dois temas](docs/visual/convite.png). Consulte a seção “Convite de coprodução” para a composição completa, a hierarquia e as regras de adaptação.

Use o visualizador de imagens para observar a captura principal nos dois temas e a mais próxima da tarefa. Ler o nome do arquivo ou o texto alternativo é insuficiente. Se o recurso estiver indisponível, abra o protótipo em navegador e observe a tela. Se nenhum estiver acessível, registre o bloqueio antes de decidir a aparência.

![Mural · escuro e claro](docs/visual/mural.png)

![Lugares · escuro e claro](docs/visual/lugares.png)

![Feed de atividades · escuro e claro](docs/visual/feed-atividade.png)

[Estúdio e Feed de atividades](https://github.com/OnlyFitApp/onlyfit-prototipo-mobile/blob/TestFlight/atividade.html) · Abra pelo servidor local do protótipo e selecione Feed.

Use “Volta no parque” como referência para mídia imersiva e métricas sobre fotos. O fundo ocupa toda a largura até a barra inferior, sem bordas laterais. Preserve o enquadramento e a posição proporcional das camadas entre Estúdio, exportação e Feed. Reserve na composição espaço para a marca, os controles à direita e a legenda abaixo. Destaque uma métrica, use uma linha fina em degradê e agrupe os indicadores secundários com rótulos curtos. Mantenha a arte e o contraste nos dois temas. A barra inferior acompanha o tema do sistema.

Abra as três capturas antes de desenhar. Desafios orienta a hierarquia, o destaque principal e as ações. Lugares orienta busca com filtro integrado, abas com sublinhado discreto, conteúdo visual em largura útil e listas sem cartões repetidos. Use título e ação no mesmo eixo, miniaturas alinhadas, metadados curtos, divisórias finas e um único “+” quando houver criação. Preserve a leitura em telas estreitas. O mapa, a moldura e os dados de exemplo pertencem ao contexto da referência.

[Protótipo de Lugares na versão integrada](https://github.com/OnlyFitApp/onlyfit-prototipo-mobile/blob/c12789252c23b08b1fe8263e221a5f0f54d08ad2/lugares.html)

[Entrada pública e ação principal](docs/visual/entrada.png) · [Ranking e listas](docs/visual/ranking.png)

Observe a ordem do conteúdo, o contraste entre títulos e informações secundárias, o espaçamento das linhas e a cor reservada para ações. No claro, use o fundo suave e as superfícies brancas da captura. A moldura do telefone, os controles da demonstração e o banner do Safari ficam fora dos componentes do produto.

## Como aplicar

- Comece pela hierarquia. Título em Sora, leitura e controles em Manrope. Uma ação principal por contexto. Texto secundário curto e com contraste.
- Use os papéis de cor do tema. No escuro, a referência usa fundo #0C0D0F e superfície #16181B. O degradê #2CB498 → #4C89BC marca seleção, progresso e ações. Preserve a versão clara do protótipo. Evite cores literais espalhadas nos componentes.
- Mantenha o ritmo de 16 px nas laterais do celular, divisórias finas e agrupamentos por espaço. Na referência, blocos usam raios de 16 a 20 px. Evite empilhar cartões e contornar todo botão.
- Para páginas de detalhe com foto, use a capa integrada ao título, indicadores alinhados e abas com seleção discreta. Preserve o mesmo cabeçalho na versão pública e na interna. Adapte os dados à permissão de quem está vendo.
- Para formulários, listas e tabelas, preserve a tipografia, o alinhamento, as cores e a hierarquia. Use capa e indicadores apenas quando ajudarem a tarefa. No desktop, aproveite a largura para colunas e áreas de trabalho.
- Reutilize os componentes do produto e os tokens do tema. Se divergirem da referência, documente a diferença e proponha o ajuste compartilhado antes de criar variantes locais.

## Mercado, Coprodução e Entrega

[Desafio à venda](mercado-ofertas.html#desafio/start) · [Coprodução](mercado-ofertas.html#coproducao/start) · [Treino](mercado-ofertas.html#treino/start) · [Programa](mercado-ofertas.html#programa/start)

**Referências aprovadas em 28/12/2026.** Três decisões orientam a composição. Quem compra precisa entender a proposta. Quem convida precisa identificar a pessoa e conferir a divisão. Quem vende precisa ver o conteúdo que o aluno receberá. Cada tela mantém essas informações próximas da ação correspondente.

As capturas mostram o protótipo em claro e escuro. Os nomes, preços, percentuais e datas ilustram estados. A moldura do telefone, o seletor de exemplos e os comandos da demonstração ficam fora do app.

### Mercado · conhecer o desafio antes de comprar

![Desafio à venda com capa inteira, indicadores, organizador, prêmio e ação de compra nos dois temas](docs/visual/mercado-desafio.png)

[Ver a leitura das regras abertas](docs/visual/mercado-regras.png)

1. **Reconhecer a edição.** Preservar a arte inteira, inclusive o texto nas extremidades. O exemplo mede 358 × 201 em um visor de 390. Usar a proporção da capa publicada, sem ampliar para preencher uma caixa diferente. Na ampliação, manter a imagem inteira sobre fundo opaco. Quando a capa faltar ou falhar, usar a arte quadrada da própria oferta sem corte, inclusive no zoom. Na falta das duas imagens, começar pelos dados disponíveis e manter o logotipo junto do organizador.
2. **Avaliar a participação.** Duração, modalidades e formato dividem uma superfície com a capa. Estado da inscrição e datas ficam juntos. Depois vêm o título e quem organiza, com acesso ao perfil. Essa ordem evita repetir data e preço em vários cartões.
3. **Entender o prêmio.** Destacar a colocação e a unidade junto do valor. O troféu em um anel de 72 identifica a premiação. Aqui o anel é decorativo. Omitir o bloco quando a edição não oferece prêmio. Preservar a descrição e eventuais condições dos produtos.
4. **Consultar as regras.** Pontuação, comprovante, desempate e pagamento mostram um resumo mesmo fechados. O toque na linha revela o detalhe na própria página. Cada edição usa a regra que publica. Evitar deduzir critérios a partir do nome, do preço ou de outra edição.
5. **Agir.** Preservar a página personalizada quando publicada. Na página padrão usar a ação pertinente ao acesso e ao estado da loja. Quem já entrou abre o desafio. Pagamento em análise permite verificar a situação. Não oferecer uma segunda cobrança. O botão mostra o preço do canal quando a compra está habilitada.

### Coprodução · encontrar, dividir e revisar

![Busca de profissional com nome, usuário, foto e ação por resultado nos dois temas](docs/visual/mercado-coproducao.png)

[Ver a divisão](docs/visual/mercado-divisao.png) · [Ver a revisão antes do envio](docs/visual/mercado-revisar.png)

- Identificar oferta e negócio antes da busca. Uma linha por pessoa, com foto, nome e @, evita confundir homônimos. Usar o e-mail completo somente como entrada de busca. Mostrar apenas a identidade pública nos resultados. Destacar a correspondência exata e oferecer continuação quando houver outra página.
- Distinguir busca em andamento, falha, ausência de resultados, inclusão anterior e indisponibilidade. Conferir elegibilidade antes de incluir. A lista mantém os dados editados ao buscar outra pessoa. Uma resposta antiga não pode substituir a busca atual.
- Dar destaque à parcela que fica com o produtor. O anel de 63 representa essa parcela em 60 segmentos. Informar o número exato uma vez em texto acessível. O arredondamento do desenho não altera o percentual do acordo. Em telas estreitas, mover o campo de percentual para baixo do nome.
- Resumir a vigência com a seção fechada. **Revisar proposta** reúne oferta, participantes, percentuais, datas e condições. Só **Enviar proposta** confirma o envio. Separar a proposta pendente do acordo vigente. A referência de convite abaixo se aplica a quem recebe.

### Entrega · selecionar na biblioteca do negócio

![Seleção de programa de treino na biblioteca do negócio nos dois temas](docs/visual/mercado-programa-selecao.png)

[Ver treino avulso](docs/visual/mercado-treino-selecao.png) · [Conferir treino](docs/visual/mercado-treino-resumo.png) · [Conferir programa](docs/visual/mercado-programa-resumo.png) · [Ver o vínculo salvo](docs/visual/mercado-programa-salvo.png)

A modalidade diz onde a entrega acontece. A biblioteca responde o que será entregue. Manter a oferta identificada, resumir modalidade e negócio em uma linha e deixar **Biblioteca** e a criação do tipo correspondente no mesmo eixo. Em uma biblioteca vazia, manter a criação disponível ao papel autorizado.

**Capa de treino ou programa.** Na conferência, a faixa de foto ocupa a largura útil em 2∶1. Em 390 pontos são 358 × 179. A foto do conteúdo tem preferência. Se não houver foto, se ela demorar ou se falhar, usar a foto da modalidade incluída no app. Preservar o ponto focal da foto, com o título e a quantidade embaixo, sem véu. Enquanto a foto local carrega, mostrar o símbolo da modalidade. Na conferência visual, aguardar a imagem decodificada antes de registrar a tela.

A lista apresenta um item por linha. Nome, duração ou quantidade ajudam na escolha. A marca de seleção, o estado acessível e a cor trabalham juntos. **Conferir** permite ver as etapas do treino ou a composição do programa. Voltar da prévia preserva o vínculo anterior. Só **Vincular** grava a escolha. Confirmar o resultado junto da oferta e informar o destino do conteúdo para o aluno. Se a entrega estiver protegida após venda, manter a leitura e ocultar a troca. Uma versão desatualizada exige recarregar a oferta antes de gravar.

### Medidas e comportamento compartilhados

| Elemento | Referência observada a 390 pontos e fonte padrão |
| --- | --- |
| Área útil | Margens de 16, conteúdo de 358. Cabeçalho a partir de 48 de altura, alvos de pelo menos 44 × 44. |
| Tipografia | Sora em títulos de seção de 17 e no título da edição de cerca de 23. Manrope em textos de 14 a 15, metadados de 13 e busca de 16. |
| Capa e indicadores | Raio de 18, respiro vertical de 14 nos indicadores, divisórias de 1. Se faltar largura, organizar em linhas e preservar unidade e valor. |
| Busca e linhas | Campo com altura mínima 48 e raio 13. Miniatura da oferta de 64. Fotos de resultados de 54, ou 46 na composição estreita. Intervalo de 12. Divisórias discretas entre resultados. |
| Seleção e ação | Indicador de seleção de 22. Botão principal em Manrope 16/800, contorno de 1 e duas camadas do padrão de ação deste guia. Altura mínima 54. |
| Rolagem | Reservar espaço real para a ação e para a área segura. Permitir alcançar a última linha com fonte ampliada ou teclado aberto. As abas de Entrega podem rolar horizontalmente. |

No Flutter, usar as cores do tema e os componentes do projeto. `MarketRing` desenha os segmentos e exclui a decoração da leitura pelo leitor de tela. `MarketAction` usa `OnlyFitButton` com a variante suave de `fitPageActionStyle`, mantendo foco, carregamento e bloqueio durante o envio. Separar conteúdo rolável e ação em área segura. Verificar a largura com o texto traduzido e a escala ativa. O nome completo e o valor têm prioridade sobre a disposição em colunas. O resultado de uma operação pertence à oferta, ao perfil e ao negócio que a iniciaram.

Para revisar, comparar o mesmo estado em claro e escuro, a 320 e 375–390 pontos, com fonte padrão e ampliada. Incluir capa ausente, nome longo, lista vazia, falha e nova tentativa, retorno sem salvar, compra pendente, proposta em espera e entrega protegida. Registrar separadamente os resultados do protótipo, do Flutter e do dispositivo.

## Convite de coprodução · referência de página completa

**Decisão de 15/12/2026.** Use esta página para propostas, convites e detalhes em que alguém precisa avaliar uma condição antes de agir. O que se repete é a ordem das perguntas. A foto, a moeda e o anel dependem do conteúdo.

![Convite de coprodução em claro e escuro, da identificação do produtor até a revisão do acordo](docs/visual/convite.png)

### Como construir a leitura

| Pergunta de quem recebe | Resposta na tela | Decisão de composição |
| --- | --- | --- |
| Onde estou? | Convite de coprodução | Voltar e título no mesmo eixo. Sem marca repetida ou menu extra. |
| Quem me convidou e para quê? | Studio Norte, produtor de “De 0 a 5 km” | Reúna foto, autoria, modalidade e oferta em um único cartão: a foto em cima e o texto embaixo, em fundo liso. |
| Quanto isso representa para mim? | R$ 179,10 por venda sobre R$ 597,00 líquidos | Dê ao valor a maior hierarquia da tela. Mantenha a base logo abaixo e os 30% ao lado. O anel ilustra a proporção. O número comunica o valor exato. |
| O que pode mudar esse valor? | Cálculo, vigência e condições | Mostre uma resposta curta mesmo com a linha fechada. Abra a explicação no lugar, sem perder a proposta de vista. |
| O que acontece se eu tocar? | Revisar acordo | A próxima tela permite conferir os termos. A revisão não dá aceite. Recusar tem menor destaque visual e confirmação própria. |

**Teste de hierarquia.** Com todas as linhas fechadas, a pessoa deve reconhecer quem convida, a oferta, a base da simulação e o próximo passo. Se uma condição altera a decisão, resuma-a na linha visível. Evite escondê-la atrás de “Saiba mais”. Corte primeiro os rótulos repetidos, nunca a unidade, o período ou a base de cálculo.

### Anatomia medida no protótipo

Medidas em px CSS na Web e unidades lógicas no app. Use os papéis do tema. Os valores documentam a referência, sem impor dimensões fixas ao conteúdo.

| Região | Medidas e composição |
| --- | --- |
| Página | Na captura, 366 de largura interna, 16 de margem por lado e 334 úteis. Fluxo vertical sem cartões adicionais entre a capa e a ação. |
| Navegação | Ícone de voltar de 22 em alvo de pelo menos 44 × 44. Intervalo de 8 até o título Sora 17, espaçamento de letras −0,6. Deixe 16 antes da capa. |
| Capa | Largura útil, raio 18, cor de cartão e linha fina. Foto em cima, com 170 de altura, sem véu. Embaixo, recuo de 16, produtor com avatar 32 e intervalo 9. |
| Oferta | No mesmo cartão, abaixo do produtor, em fundo liso e na cor de texto do tema. |
| Resumo | Respiro superior 22 e inferior 20. Rótulo e base Manrope 13. Valor Sora de 23 a 31, espaçamento −1,3 e margem vertical 4. Anel 86 × 86 com percentual Sora 19 centralizado. |
| Detalhes | Divisória superior 1. Linha de pelo menos 64, ícone 20 com traço 1,7, intervalo 12, título Manrope 14/700, resumo 12/500 e seta 16 à direita. Gire a seta 90° ao abrir. |
| Ações | Use o padrão de botão abaixo. No espaço restante alinhe as ações ao fim da página. Com texto longo ou linhas abertas, deixe as ações descerem com a rolagem. |

**Cores auxiliares em escuro / claro.** Texto principal #F3F5F6 / #16181B, texto secundário #A8ADB6 / #59656F, ícones #55DFCF / #00766C, divisórias e segmentos vazios #292D30 / #D9DFE2. Não inverta as cores da foto.

### Como implementar

1. **Capa (revista em 19/12/2026).** Nenhuma foto tem degradê ou véu. A foto ocupa o alto do cartão, em preenchimento proporcional, e o texto fica embaixo, em fundo liso. Preserve a orientação das capas reais, em especial marcas e textos. Se faltar imagem, o cartão mostra só o texto. A captura acima é anterior a esta decisão.
2. **Conteúdo adaptável.** Reserve espaço real para autoria e título na capa. Use uma coluna com espaço entre os blocos e permita crescimento. No resumo, use flex com quebra na Web ou LayoutBuilder no Flutter. Se valor e anel não couberem, leve o indicador para a linha seguinte. Nunca corte centavos ou reduza a fonte para compensar texto ampliado.
3. **Anel.** Use SVG ou CustomPainter em uma grade de 100 × 100. Desenhe 60 traços a partir das 12 horas, cada um de (50,3) até (50,13), espessura 2,8. Gire cada traço 6° no sentido horário em torno de (50,50). Para uma porcentagem válida de 0 a 100, pinte `round(60 × percentual / 100)` segmentos. Use verde #2CB498 na primeira metade da parte ativa e azul #4C89BC na segunda. Com 30%, são 18 ativos e 42 vazios. O arredondamento vale só para o desenho. O leitor de tela deve anunciar o percentual uma vez, sem ler os traços.
4. **Dados.** Na demonstração, 597,00 × 30% = 179,10. Em produção, identifique a simulação, use montante líquido, moeda, participação e valor calculado da mesma versão da proposta. Formate conforme a localidade. Nunca calcule dinheiro a partir do gráfico nem apresente a projeção como saldo disponível. Sem dados, não invente zero. Em falha, ofereça nova tentativa. Se o convite expirou ou mudou, mostre o estado atualizado antes de permitir a decisão.
5. **Interação.** Use details/summary na Web ou controle expansível com semântica equivalente no Flutter. A linha inteira responde ao toque. Preserve foco, estado expandido e posição de leitura. Não dependa da cor para indicar uma mudança. Evite rodapé absoluto. Use coluna flexível com margem automática na Web ou rolagem com SliverFillRemaining e SafeArea no app.

### Adaptação e conferência

Em uma renovação, destaque o preço e o período. Em um convite para equipe, destaque o papel e as permissões. Use anel apenas quando houver uma proporção significativa. Em desktop, mantenha a relação entre valor, base e ação na mesma coluna de leitura. Não reproduza a moldura, a barra de status, as abas do demonstrador ou os dois telefones no produto.

Compare a captura e a tela implementada em claro e escuro, com 320 e 375–390 de largura, fonte ampliada, nome longo, valor alto, capa ausente e todas as linhas abertas. Confira também o retorno da revisão, recusa cancelada, convite expirado e falha de carregamento. Registre quais estados foram realmente vistos. A captura documenta o convite com dados simulados e linhas fechadas.

### Como documentar novas referências

Para cada página aprovada, registre data, captura dos dois temas, decisão que a pessoa precisa tomar, ordem das perguntas, razão de cada destaque, medidas, tokens, componentes compartilhados, regras dos dados e estados alternativos. Explique o que reaproveitar e o que pertence apenas ao exemplo. Diferencie o que foi observado no protótipo das recomendações para implementação.

## Botão principal · padrão aprovado em 15/12/2026

**Use uma pílula com contorno fino em degradê verde–azul, fundo suavemente tingido e texto de alto contraste.** A cor identifica a ação sem competir com a informação principal. Esta decisão vale para ações principais com texto em telas novas ou reformuladas e prevalece sobre exemplos anteriores divergentes. A referência é **Revisar acordo**, no convite de coprodução, seguindo **Participar**, em Desafios.


### Hierarquia

- Escolha uma ação principal por contexto. Use verbo e objeto, como “Revisar acordo”. A revisão abre os termos. O aceite exige uma ação explícita posterior.
- No convite, “Recusar convite” é uma ação de texto discreta, centralizada abaixo, com área de toque própria. Preserve confirmação e semântica de ações destrutivas.
- Evite o degradê saturado em toda a superfície, o bloco sólido branco ou grafite, sombras luminosas e uma segunda pílula de igual destaque. Não use o estado selecionado para destacar a ação principal.
- O padrão se aplica a botões de ação com rótulo. Abas, links, controles só de ícone e o “+” flutuante mantêm seus papéis.

### Especificação visual da prévia

| Propriedade | Tema escuro | Tema claro |
| --- | --- | --- |
| Fundo da página | #0C0D0F | #F7F7F6 |
| Contorno de 1 px | #2CB498 → #4C89BC | #2CB498 → #4C89BC |
| Preenchimento | #163130 → #1B2B37 | #DAF2ED → #DFEAF4 |
| Texto | #F3F5F6 | #16181B |

Ambos os degradês usam 110° na convenção CSS. Texto Manrope 16 px, peso 800, centralizado. Altura mínima 54 px, raio de 28 px nessa altura, com extremidades semicirculares se crescer. Padding lateral interno de 12 px. No celular, ocupe a largura útil com 16 px de margem de cada lado e respeite a área segura inferior. No desktop, use a largura da coluna de ação. A altura pode crescer para acomodar traduções e fonte ampliada.

### Base técnica

Reutilize o componente do projeto. Os valores acima descrevem a captura aprovada. Se o componente divergir, ajuste os tokens compartilhados em revisão própria. Não copie estilos para cada página.

**Web** · Use `Button` de `src/components/ui/button.tsx`, variante padrão e utilitário `of-button` em `src/index.css`. O exemplo abaixo reproduz as duas camadas no protótipo. A superfície interna é opaca para que a borda não sature o fundo.

```css
[data-theme="dark"] {
  --action-fill-start: #163130;
  --action-fill-end: #1b2b37;
  --action-label: #f3f5f6;
}
[data-theme="light"] {
  --action-fill-start: #daf2ed;
  --action-fill-end: #dfeaf4;
  --action-label: #16181b;
}
.of-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 999px;
  background:
    linear-gradient(110deg, var(--action-fill-start), var(--action-fill-end)) padding-box,
    linear-gradient(110deg, #2cb498, #4c89bc) border-box;
  color: var(--action-label);
  font: 800 16px/1.375 Manrope, sans-serif;
  text-align: center;
  white-space: normal;
}
```

**Flutter** · Use `OnlyFitButton` em `lib/src/core/widgets/onlyfit_button.dart` e o estilo de `brand_button_style.dart`. Use unidades lógicas e texto escalável. Se for necessário reproduzir as camadas no componente, use duas cápsulas concêntricas com recuo interno de 1 e os mesmos degradês. Calcule a direção conforme as dimensões reais da cápsula. Não aplique opacidade ao conjunto para suavizar o fundo, pois isso reduz o contraste do rótulo.

```dart
OnlyFitButton(
  label: reviewAgreementLabel,
  emphasis: ButtonEmphasis.primary,
  fullWidth: true,
  loading: isLoading,
  onPressed: canReview && !isLoading ? onReview : null,
)
```

### Estados e revisão

- Repouso conforme a captura. Ao passar o ponteiro ou pressionar, realce o fundo discretamente sem mudar o tamanho. Mantenha o foco por teclado visível.
- Durante o carregamento, preserve largura e altura, anuncie o estado e bloqueie ações repetidas. Desabilitado, atenue o controle e impeça a interação. Preserve o nome acessível.
- Compare claro e escuro em 320 e 375–390 px, desktop e fonte ampliada. Confira contraste de texto de pelo menos 4,5:1, rótulos longos, rolagem, teclado e área segura. O rodapé nunca deve cobrir conteúdo.
- Antes de mudar esse padrão, compare com a captura nos dois temas e registre a nova decisão junto da evidência visual. Uma variação isolada de tela não substitui este padrão.
