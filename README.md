# Protótipo do app OnlyFit

Base das telas do app `onlyfit-mobile`. Toda mudança de tela começa aqui e só vai para o app depois da aprovação do Daniel.

## Abrir

Na pasta do repositório, execute:

```bash
python3 -m http.server 5196 --bind 127.0.0.1
```

Depois, abra `http://localhost:5196`. A barra de cima escolhe a área. Os botões logo abaixo levam a cada estado. Os dois telefones mostram a mesma tela em escuro e claro.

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

- `index.html`: estilos, dados fictícios e telas. Não há etapa de build nem dependências.
- `img/` e `fonts/`: fotos do próprio app e as fontes Sora e Manrope.

Cada área é uma função que recebe o estado e devolve a tela. As ações ficam no objeto `A`, dentro de `mount`, e são chamadas por `data-a`. Um estado novo entra na lista da área (`JC` para Comunidades e Desafios, por exemplo).

Use só pessoas, negócios e preços inventados.

## Estúdio — adicionar link

Abra [links.html](links.html) para testar a escolha do destino, a configuração e os nove estilos. Os destinos e a verificação de endereços usam dados de demonstração.

## Mercado

Abra **Mercado → Mercado imersivo** no seletor de telas ou abra [mercado-hero.html](./mercado-hero.html) diretamente no navegador. A prévia inclui as fotos e fontes e funciona offline. Veja os [estados e critérios da capa](./mercado-hero.md).

## Área profissional

- [Prévia do app](./area-profissional/app.html)
- [Prévia da Web](./area-profissional/web.html)

Escolha um negócio, abra **Clientes** e selecione Sofia para conferir a fila de revisões e as parcelas externas. Em **Vendas**, abra o pedido **OF-2048** para conferir pagamento, acesso e entrega por componente. O primeiro reprocessamento da dieta simula uma falha temporária. Os dados são demonstrativos.
