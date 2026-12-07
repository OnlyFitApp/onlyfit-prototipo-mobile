# Protótipo do app OnlyFit

Base das telas do app `onlyfit-mobile`. Toda mudança de tela começa aqui e só vai para o app depois da aprovação do Daniel.

## Abrir

```bash
python3 -m http.server 5196 --bind 127.0.0.1
```

Depois, abra `http://localhost:5196`. A barra de cima escolhe a área. Os botões logo abaixo levam a cada estado. Os dois telefones mostram a mesma tela em escuro e claro.

## Ordem de trabalho

1. Desenhe a mudança aqui, em escuro e claro.
2. Mostre ao Daniel e espere a aprovação.
3. Aplique no `onlyfit-mobile`.
4. Se o app ficar diferente do desenho, corrija o protótipo.

## Arquivos

- `index.html`: estilos, dados fictícios e telas. Não há etapa de build nem dependências.
- `img/` e `fonts/`: fotos do próprio app e as fontes Sora e Manrope.

Cada área é uma função que recebe o estado e devolve a tela. As ações ficam no objeto `A`, dentro de `mount`, e são chamadas por `data-a`. Um estado novo entra na lista da área (`JC` para Comunidades e Desafios, por exemplo).

Use só pessoas, negócios e preços inventados.
