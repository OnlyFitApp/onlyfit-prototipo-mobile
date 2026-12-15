---
name: OnlyFit
description: Desafios · referência visual comum de 15/12/2026
colors:
  gradient-start: "#2CB498"
  gradient-end: "#4C89BC"
  dark-background: "#0C0D0F"
  dark-surface: "#16181B"
  light-background: "#F7F7F6"
  light-surface: "#FFFFFF"
---
# OnlyFit · Sistema visual

**Referência vigente · 15/12/2026.** O detalhe de “30 dias de corrida leve” define a identidade das páginas novas e reformuladas. A fonte é o DESIGN.md de onlyfit-prototipo-mobile. Atualize o guia e as imagens juntos a cada nova aprovação. Se houver versões divergentes, confira a última referência aprovada no protótipo antes de editar.

## Abrir antes de desenhar

Use o visualizador de imagens para observar a captura principal nos dois temas e a mais próxima da tarefa. Ler o nome do arquivo ou o texto alternativo é insuficiente. Se o recurso estiver indisponível, abra o protótipo em navegador e observe a tela. Se nenhum estiver acessível, registre o bloqueio antes de decidir a aparência.

![Mural · escuro e claro](docs/visual/mural.png)

[Entrada pública e ação principal](docs/visual/entrada.png) · [Ranking e listas](docs/visual/ranking.png)

Observe a ordem do conteúdo, o contraste entre títulos e informações secundárias, o espaçamento das linhas e a cor reservada para ações. No claro, use o fundo suave e as superfícies brancas da captura. A moldura do telefone, os controles da demonstração e o banner do Safari ficam fora dos componentes do produto.

## Como aplicar

- Comece pela hierarquia. Título em Sora, leitura e controles em Manrope. Uma ação principal por contexto. Texto secundário curto e com contraste.
- Use os papéis de cor do tema. No escuro, a referência usa fundo #0C0D0F e superfície #16181B. O degradê #2CB498 → #4C89BC marca seleção, progresso e ações. Preserve a versão clara do protótipo. Evite cores literais espalhadas nos componentes.
- Mantenha o ritmo de 16 px nas laterais do celular, divisórias finas e agrupamentos por espaço. Na referência, blocos usam raios de 16 a 20 px. Evite empilhar cartões e contornar todo botão.
- Para páginas de detalhe com foto, use a capa integrada ao título, indicadores alinhados e abas com seleção discreta. Preserve o mesmo cabeçalho na versão pública e na interna. Adapte os dados à permissão de quem está vendo.
- Para formulários, listas e tabelas, preserve a tipografia, o alinhamento, as cores e a hierarquia. Use capa e indicadores apenas quando ajudarem a tarefa. No desktop, aproveite a largura para colunas e áreas de trabalho.
- Reutilize os componentes do produto e os tokens do tema. Se divergirem da referência, documente a diferença e proponha o ajuste compartilhado antes de criar variantes locais.

## Revisão visual

Antes de implementar, compare o protótipo com Desafios nos dois temas. Verifique celular estreito, celular comum, desktop quando aplicável, texto longo, carregamento, vazio e erro. Confira ações acessíveis, sem cortes ou sobreposição e com área de toque de pelo menos 44 × 44 pontos no iPhone. Após implementar, compare capturas da tela real com a prévia aprovada. Mantenha as aprovações exigidas por cada repositório.

## Aplicação nos projetos

1. Antes de editar, identifique a captura usada, o componente equivalente no projeto e os tokens compartilhados que atendem à mudança. Consulte o guia atual a cada trabalho, inclusive ao retomar uma tarefa.
2. Preserve o comportamento, a acessibilidade, as escalas técnicas e os componentes de cada plataforma. Este guia substitui as direções estéticas anteriores. Se faltar um token, resolva no tema compartilhado. Não aplique cores ou raios avulsos para imitar a captura.
3. Na entrega, indique as capturas comparadas, telas e temas verificados e diferenças que permaneceram. Mantenha as exigências de validação e aprovação do projeto.

[Prévia interativa de Desafios](./desafios-276-278.html) · Abra pelo servidor local do protótipo.
