# Protótipo OnlyFit

Duas camadas, escolhidas na abertura: **Mobile** (app `onlyfit-mobile`) e **Web** (portal `onlyfit-web`). Este arquivo começa pelo Mobile; a Web está em [Web](#web).

Base das telas do app `onlyfit-mobile`. Toda mudança de tela começa aqui e só vai para o app depois da aprovação do Daniel.

## Mercado e ofertas

[Desafio à venda](mercado-ofertas.html#desafio/start) · [Coprodução](mercado-ofertas.html#coproducao/start) · [Treino](mercado-ofertas.html#treino/start) · [Programa](mercado-ofertas.html#programa/start)

Consulte o [sistema visual](DESIGN.md#mercado-coprodução-e-entrega) para ver os dois temas, as medidas e os estados de cada fluxo.

## iPhone: App Store e cartão ou Pix (OF-214, espera aprovação)

[Oferta](index.html#@ofe:iPhone:%20App%20Store%20e%20cartão%20ou%20Pix) · [Compra rápida do Clube](index.html#desafios/clu-compra-iphone)

- Vale para conteúdo digital no iPhone, iOS 26.5 ou mais novo, loja do Brasil. Nos outros casos, a tela continua só com a App Store.
- Menor de 18 anos e conta sem data de nascimento veem só a App Store.
- Assinatura aceita App Store e cartão, sem Pix.
- `auditoria/loja.js` guarda os dois botões e o aviso. A arte "Compra no App" e o texto do aviso são da Apple: não mudar.

## Onde você atende (OF-215, telas esperam aprovação)

[App](index.html#atendimento/oferta) · [Web](web/index.html#atendimento/mundo)

- Especificação aprovada pelo Daniel em 01/01/2027. A regra é a mesma para todo tipo de oferta.
- O vendedor escolhe mundo todo ou só alguns lugares: países, estados, cidades e distância de um endereço, misturados como quiser. Oferta já publicada continua no mundo todo.
- O Mercado mostra as ofertas que atendem o país da pessoa; a que atende só parte traz o aviso no cartão.
- A compra pede só o que falta para saber se atende. Se não atende, nada é cobrado.
- Produto físico tem um frete por país e um para os demais países.

## Abrir

Na pasta do repositório, execute:

```bash
python3 -m http.server 5196 --bind 127.0.0.1
```

Depois, abra `http://localhost:5196` e escolha **Mobile**. O protótipo é um app só: navegue tocando, como o usuário. **Telas** abre o índice com busca, com toda tela e estado; **Estados** alterna a tela atual; o botão ao lado troca escuro e claro. O endereço `#area/id` abre uma tela direto.

**Regra:** o protótipo guarda só a última versão aprovada de cada tela. Tela nova ou redesenhada entra no índice e ligada pelos toques; a versão substituída sai (o histórico fica no git).

| Arquivo | O que é |
|---|---|
| `index.html`, `shell.js` | app único e índice |
| `app.html` | telas principais, interativas |
| `auditoria/areas/*.js` | demais telas, por área |
| `rotas/*.js` | o que cada toque abre (`node rotas/checa.mjs` confere) |
| `auditoria/index.html` | visor só do que espera aprovação |
| `web/` | portal web: padrão, componentes e telas |

## Web

**Proposta em aprovação, por área.** Na abertura, escolha **Web** ou abra [web/index.html](web/index.html). O índice fica à esquerda, a tela no meio e a proposta à direita: como é hoje, o que muda e as referências do Mobbin. **Aprovar**, **Ajustar** e **Não mudar** ficam guardados no navegador de quem responde; **Copiar respostas** junta as respostas da área para enviar. Os botões de cima trocam a largura (computador, notebook, tablet e celular) e o tema.

- [web/PADRAO.md](web/PADRAO.md) é o padrão visual da web. Toda tela nova do portal começa por ele e usa só os componentes de `web/kit.js`. A área **Padrão visual** mostra os componentes ao vivo.
- Cada área é um arquivo em `web/areas/`. A ordem está em `web/areas/lista.js`.
- `node web/checa.mjs` confere telas, destinos, ícones e imagens. `web/medir.js` mede rolagem lateral e contraste nas quatro larguras.
- Nada daqui vai para o `onlyfit-web` antes da aprovação da área.

## Ordem de trabalho

1. Desenhe a mudança aqui, em escuro e claro.
2. Mostre ao Daniel e espere a aprovação.
3. Aplique no `onlyfit-mobile`.
4. Se o app ficar diferente do desenho, corrija o protótipo.

## Escuro e claro

- Toda tela e todo estado saem nas duas versões, escura e clara, no mesmo trabalho. Não mostre uma mudança com uma versão só.
- Toda imagem fixa do app tem uma versão para cada modo. No claro, use uma foto de fundo claro, com texto escuro. O arquivo claro termina em `-light.webp`.
- Fotos publicadas por pessoas e negócios (posts, ofertas, lojas e perfis) são as mesmas nos dois modos.
- Antes de publicar, confira os dois telefones lado a lado: leitura do texto, contraste dos ícones e recorte da foto.

## Arquivos

- `app.html`: estilos, dados fictícios e telas principais. Não há etapa de build nem dependências.
- `img/` e `fonts/`: fotos do próprio app e as fontes Sora e Manrope.

Cada área é uma função que recebe o estado e devolve a tela. As ações ficam no objeto `A`, dentro de `mount`, e são chamadas por `data-a`. Um estado novo entra na lista da área (`JC` para Comunidades e Desafios, por exemplo).

Use só pessoas, negócios e preços inventados.

## Convidar pessoa para um desafio

Abra **Criar desafio → Convite: ninguém convidado ainda** (OF-200). Em desafio só por convite, quem administra vê **Convide a primeira pessoa** no lugar da linha de participantes, até convidar alguém. O toque abre os participantes já com a busca. A lista filtra por nome ou usuário a partir de duas letras, e por e-mail só com o endereço completo. O e-mail nunca aparece na lista.

## Conteúdos que inspiram: foto ou vídeo e troca

Abra **My Fit e Feed**. O box tem proporção 16:9 e a largura dos outros cartões do My Fit (em tela de 390 pt: 358 × 201 pt); a prévia da capa no Estúdio usa o mesmo 16:9. O box aceita foto ou vídeo horizontal de até 15 s; o vídeo toca sem som, em repetição, e o toque abre o post.

- **Conteúdos que inspiram com vídeo**: o box do My Fit com um item de vídeo.
- **Estúdio: My Fit cheio, troca de foto** e **troca por vídeo**: a conta já está no limite de itens ao mesmo tempo. Ao publicar com capa ou vídeo, a folha mostra o item que sai e o que entra. **Trocar** publica e o mais antigo sai do box; **Cancelar** volta ao Estúdio sem publicar.

## My Fit: títulos de Treino e Nutrição

Abra **My Fit e Feed → My Fit**. O nome do treino de hoje e o da refeição usam Sora 600 de 18 pt, com entrelinha 1,25, no lugar de Sora 400 de 24 pt.

## Estúdio — adicionar link

Abra [links.html](links.html) para testar a escolha do destino, a configuração e os nove estilos. Os destinos e a verificação de endereços usam dados de demonstração.

## Fotos do app sem degradê

Abra **My Fit e Feed → Fotos do app sem degradê** ou [fotos-do-app.html](fotos-do-app.html). Reúne as fotos que no app têm degradê e não aparecem nas telas do `index.html`: entrada, detalhe do treino, Biblioteca, Saúde, prova ao vivo, áreas de membros, coprodução, página de venda e Estúdio.

## Embaixadores no Explorar

**Aprovado pelo Daniel em 26/12/2026.** Abra **Explorar → Conteúdo**. Cartão quadrado, menor que a foto do Perfil e com o mesmo corte. A foto preenche o cartão inteiro, sem degradê, embaçado ou moldura, e nunca define o tamanho dele. Nome e modalidade ficam embaixo, sobre a própria foto, sem fundo de outra cor. Sem foto, o cartão é escuro nos dois modos.

## Mercado

Abra **Mercado** no seletor de telas. **Com campanha** mostra o topo com a foto do anúncio: sem degradê, sem faixa de identificação e com pontos no pé da foto. Ela passa sozinha, aceita arrastar e para enquanto o dedo segura. **Sem campanha** mostra o topo com busca e categorias. **Minhas compras** abre pelo cartão abaixo da busca, para quem já comprou, e tem busca com filtro e volta ao Mercado.

## Exercícios de um treino

Toda lista de exercícios mostra o vídeo ao lado do nome, em 100 × 75, sem ícone de play (OF-199). Tocar no vídeo abre o vídeo grande. O nome aparece inteiro. Exercício sem vídeo mostra o halter no mesmo espaço e não abre nada.

O componente é um só: `exV` desenha o vídeo e `exR` a linha. Tocam sem som só os dois vídeos mais visíveis, como no app; os outros ficam parados.

Estados: **Treino** (Biblioteca, ficha, treino feito e musculação), **Criar treino** (com exercícios, blocos, etapa e revisão), **Assistente** (treino proposto) e **Saúde** (evolução por exercício). A montagem do treino dentro de uma oferta usa o mesmo cartão de **Criar treino → Com exercícios**.

## Assistir a um curso

**Aprovado pelo Daniel em 21/12/2026, app e web.** É a referência exata do app e da web: qualquer diferença é defeito. O desenvolvimento é a OF-204; o andamento fica em `onlyfit-brain/projects/onlyfit/assistir-curso-plano.md`. Abra **Mercado → Assistir a um curso** ou [curso.html](curso.html). **Todas as telas** mostra cada estado em escuro e claro. O vídeo é simulado: cada aula dura cerca de 25 segundos.

- **Formato do vídeo:** o profissional marca vertical (9:16) ou horizontal (16:9) em cada aula. A aula nova começa com o formato da anterior.
- **Aula vertical:** o vídeo ocupa a largura toda e encolhe quando a pessoa rola para ler. A tela cheia fica em pé.
- **Aula horizontal:** o vídeo fica fixo no topo. A tela cheia gira para o lado.
- **Abaixo do vídeo:** Sobre, Materiais e Comentários ficam em abas. Materiais só aparece quando a aula tem arquivo. A página do curso reúne os materiais de todas as aulas.
- **Troca de aula:** o lugar do vídeo não muda de tamanho e mostra a aula que está abrindo. O aviso de outro aparelho só aparece quando há mesmo outro aparelho.
- **Fim:** a última aula tem **Concluir curso**. Se ficou aula para trás, a folha mostra qual falta e permite concluir mesmo assim. Depois, o curso e a compra mostram **Rever curso**.
- **Web:** abra [curso-web.html](curso-web.html). No computador, a aula horizontal usa o vídeo grande com a lista de aulas ao lado. A aula vertical usa o vídeo em pé, com o texto e a lista ao lado. No celular, a web segue o desenho do app. As regras e os textos são os mesmos.
- **Folhas:** fundo opaco nos dois modos, inclusive a lista de aulas com a reprodução automática.

## Página de venda em vídeo

Abra **Mercado → Página de venda em vídeo** ou [venda-video.html](venda-video.html). A barra de cima leva a cada estado: página, identificação (Google, Apple ou e-mail digitado), Pix, cartão, obrigado e e-mail de compra. O e-mail também abre sozinho em [venda-email.html](venda-email.html). Como o modelo aprovado, a página existe só no escuro. **Página comum** mostra a mesma compra nas outras páginas de venda, no escuro e no claro. **Mensalidade** mostra a compra com cobrança mensal. O aviso da compra no app fica em **My Fit → Compra na página de venda**.

No celular, o vídeo 9:16 cabe inteiro na tela, e **Comprar** desce até a oferta. A oferta aparece desde o início, salvo quando o vendedor marca um momento do vídeo.

[venda-modelos.html](venda-modelos.html) mostra a escolha do modelo e o editor, no escuro e no claro. **Vídeo de vendas (VSL)** vem primeiro, com borda e o selo "Mais usado". O vendedor só coloca o vídeo no espaço 9:16 e publica; o resto fica em **Personalizar**. O envio aceita MP4, MOV e WebM e é simulado: o arquivo não sai do navegador.

O modelo em vídeo é recurso do plano Business (OF-191). Estados: **Sem plano**, **Planos Business** e **Fora do ar**. Os outros modelos seguem livres.

Regras de toda página de venda, aprovadas em 19/12/2026:

- A pessoa se identifica antes de pagar, sem código, com Google, Apple ou nome e e-mail digitado duas vezes. Uma caixa única, desmarcada, reúne a maioridade e o aceite dos termos.
- Com Google ou Apple, o nome e o e-mail voltam preenchidos e travados. O link **Trocar conta** vale até seguir para o pagamento, também quando o navegador já estava logado.
- A Apple sem nome pede só o nome. O e-mail oculto da Apple é recusado.
- Dentro do Instagram, o Google não aparece, porque ele bloqueia esse navegador. A Apple só entra ali se passar no teste.
- O e-mail digitado precisa ter formato válido e ser igual nos dois campos. Não há sugestão de correção.
- Do pagamento em diante, o e-mail não muda. O suporte corrige quando for preciso.
- O e-mail liga a compra à conta, entrando no app por e-mail, Google ou Apple.
- A mensalidade segue a mesma jornada, só no cartão.
- O aviso no app aparece uma vez, na primeira entrada depois da compra.

## Ofertas, página de venda e cursos

**Aprovado pelo Daniel em 24/12/2026.** São 292 telas em [auditoria/index.html#ofertas/](auditoria/index.html#ofertas/), com o código em `auditoria/areas/ofertas.js`: criar e gerenciar oferta, entrega, treinos e programas do negócio, criação de curso, página de venda e editor, cupons e complementos, compra, Only Play e área de membros. No `index.html`, o botão aparece em **Mercado**, **Oferta** e **Menu do Perfil**. Onde uma tela antiga do `index.html` for diferente, vale a aprovada.

## Desafios, comunidades e clube

**Aprovado pelo Daniel em 24/12/2026.** São 207 telas em [auditoria/index.html#desafios/](auditoria/index.html#desafios/), com o código em `auditoria/areas/desafios.js`: desafios, check-in, recados, pontuação diária, corrida ao vivo, comunidades, Clube (assinante e dono) e planos Premium. No `index.html`, o botão aparece em **Comunidades e Desafios**, **Criar desafio**, **Desafio por registros**, **Link da comunidade** e **Planos**. Onde uma tela antiga do `index.html` for diferente, vale a aprovada.

## Combo: vários itens em uma oferta (OF-101)

Desenho aprovado pelo Daniel em 27/12/2026; falta desenvolver. Um tipo de oferta com um preço e tudo o que o profissional vende: treino, programa, dieta, protocolo, curso, arquivo, produto físico, consultoria, desafio, comunidade e Clube. App: `auditoria/areas/combo.js`, a partir de **Nova oferta** (`#combo/tipo`) e de **Minhas compras › 10 km completo**. Web: `web/areas/combo.js`, a partir de `web/#combo/tipo`.

**E-book ou planilha com outros conteúdos (OF-211, proposta em aprovação):** a página da compra lista tudo o que a oferta entrega, nas mesmas seções do Combo. App: `#mercado/compra-conteudos`, a partir de **Minhas compras › Guia dos 10 km**. Web: `web/#mercado/compra-conteudos`.

- O combo precisa de pelo menos 2 itens para publicar. Nenhum tipo é obrigatório.
- O pagamento é único. Consultoria e Clube entram com tempo definido e terminam sem nova cobrança.
- Produto físico tem unidades por combo, estoque, frete e entrega. Sem estoque, o combo inteiro para de vender.
- A compra pede endereço só quando há produto físico, e o termo só quando há consultoria.
- A página de venda mostra **O que está incluso** e marca o que a pessoa já tem.
- Item removido sai só das vendas novas.

**Como a pessoa usa.** A página comprada é a mesma para qualquer combinação e só mostra as seções que têm item.

- No alto fica uma ação só. Ordem: o que tem dia marcado para hoje, depois a próxima aula, depois o primeiro item ainda não começado.
- Curso: Assistir. Treino: Treinar ou escolher dias. Programa: Começar em uma data. Dieta: Usar, com aviso se troca a atual. Protocolo: Começar. Arquivo: Ler. Produto físico: Acompanhar. Consultoria: Responder o questionário e depois Conversar. Desafio: Participar. Comunidade: Entrar. Clube: Abrir.
- Treino, programa, dieta e protocolo entram na biblioteca da pessoa na compra. **Organizar meu calendário** põe todos no calendário de uma vez.
- Curso + treino: o treino pode aparecer em uma aula. É o mesmo treino na aula, na compra e na biblioteca. Ao terminar o treino, a pessoa segue para a próxima aula.
- A venda dentro do app de combo com item digital e não digital depende da regra da App Store e do Google Play. **Venda indisponível no app** mostra o caso bloqueado.

## Ofertas em nome do usuário

A equipe cria e gerencia ofertas na conta do usuário em [ofertas-em-nome-cockpit.html](ofertas-em-nome-cockpit.html).

## Convite para a equipe sem perfil profissional (OF-202)

Uma pessoa sem perfil profissional pode ser convidada como Administrador, Editor ou Apoio. App: abra **Menu** no seletor de telas, nos estados "Equipe: ..." e "Convite: ...". Web: [convite-equipe-web.html](convite-equipe-web.html). Os dois em escuro e claro.

- O aviso abre o convite, com o papel, o que ele permite, **Recusar** e **Aceitar convite**. Aceitar abre o negócio.
- Sem perfil profissional, **Negócios** aparece fora do grupo "Profissional", com o convite pendente marcado. Sem convite e sem equipe, o item some.
- Cada papel vê só as próprias áreas. O Apoio não vê Clientes nem Agenda.
- Treino, dieta, protocolo e dados de saúde só com perfil profissional. Saque só do dono.

## O que falta no check-in

Abra **Desafio por registros → Check-in: falta a foto** (OF-206). "Fazer check-in" não fica apagado: o toque com algo faltando mostra, acima do botão, o que falta, e o aviso some quando a pessoa resolve. O check-in nunca pergunta o esporte, mesmo quando o desafio aceita mais de um.

## Miniaturas de vídeo sem ícone de play

Regra do Daniel em 23/12/2026: miniatura de vídeo não leva ícone de play (Explorar, perfil, exercícios, posts, My Fit). O ícone fica só em botão de ação e no vídeo grande pausado.
