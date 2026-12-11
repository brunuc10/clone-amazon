# Clone Amazon — HTML, CSS e JavaScript

Recriação da interface de um grande e-commerce, feita **do zero, sem
frameworks**, para demonstrar domínio de **HTML, CSS e JavaScript** puros.

> Projeto de estudo e portfólio, sem vínculo com a Amazon.
> Nenhuma compra real é feita aqui — produtos, preços e avaliações são fictícios.

## Como abrir

É só abrir o `index.html` no navegador. Se preferir um servidor local:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## O que funciona de verdade

- **Busca** de produtos (ignora acentos: "cafe" encontra "Cafeteira")
- **Filtro por categoria** no menu e na barra de pesquisa
- **Ordenação** por preço e avaliação
- **Carrossel** de banners automático, com setas e indicadores
- **Contagem regressiva** das ofertas do dia
- **Carrinho lateral** (drawer): adicionar, aumentar/diminuir quantidade,
  excluir, subtotal em tempo real e fechamento de pedido simulado
- **Persistência** do carrinho no `localStorage` — recarregue a página e ele continua lá
- **Layout responsivo**: do monitor grande ao celular

## Técnicas demonstradas

| Área       | O que foi usado                                                                 |
| ---------- | ------------------------------------------------------------------------------- |
| HTML5      | Tags semânticas (`header`, `nav`, `main`, `aside`, `footer`), acessibilidade (ARIA, labels, foco) |
| CSS        | Variáveis, Flexbox, **Grid** na vitrine, gradientes, transições, drawer animado, media queries |
| JavaScript | Renderização a partir de dados, estado da aplicação, eventos delegados, `localStorage`, timers, formatação `pt-BR` com `toLocaleString` |

## Estrutura

```
clone-amazon/
├── index.html   # Estrutura semântica da página
├── style.css    # Todo o visual (sem biblioteca de CSS)
└── script.js    # Dados, renderização, busca, carrossel e carrinho
```
