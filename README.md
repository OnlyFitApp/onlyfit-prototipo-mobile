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

## Página de venda em vídeo

Abra **Mercado → Página de venda em vídeo** ou [venda-video.html](venda-video.html). A barra de cima leva a cada estado: página, compra sem cadastro, Pix, cartão, obrigado e e-mail. O e-mail também abre sozinho em [venda-email.html](venda-email.html). Como o modelo aprovado, a página existe só no escuro. O aviso da compra no app fica em **My Fit → Compra na página de venda**.
