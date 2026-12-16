<p align="center">
  <img src="assets/images/brand/logo-header-circular.webp" width="180" alt="G2P Burger & Co.">
</p>

<h1 align="center">G2P Burger & Co.</h1>
<p align="center"><strong>O PONTO ALTO DO SEU DIA.</strong></p>
<p align="center">
  <a href="https://gdgui.github.io/g2p-burger-co/">Demonstração online</a> ·
  <a href="https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/">Figma oficial</a> ·
  <a href="docs/README.md">Documentação</a> ·
  <a href="https://github.com/GDGui/g2p-burger-co">Repositório</a>
</p>

<p align="center"><strong>HTML5 · CSS3 · JavaScript · Figma</strong></p>

## Sobre o produto

G2P Burger & Co. é um projeto acadêmico de produto digital para uma hamburgueria fictícia. A proposta combina identidade visual premium, UX/UI, Design System e desenvolvimento front-end em uma experiência responsiva de descoberta, personalização demonstrativa e organização de uma sacola local.

O projeto não representa uma operação comercial real. Endereço, contatos, preços, produtos e perfis são demonstrativos; não há cadastro, backend próprio, pagamento, pedido real ou operação de entrega.

## Em números verificáveis

| Indicador | Resultado documentado |
|---|---:|
| Produtos no catálogo | 40 |
| Categorias | 9 |
| Testes automatizados | 62/62 — 28 motor, 11 Personalize UI, 23 Order Bag |
| Larguras responsivas auditadas | 320, 360, 390, 430, 768, 1024, 1440 e 1920 px, nos estados registrados |
| Verificações de links | 92 — 41 Home e 51 Cardápio |
| Versão acadêmica | `v2.0.1-academic` |

Os números não representam cobertura integral de dispositivos, leitores de tela, WCAG, desempenho ou todos os estados possíveis.

## Do conceito à implementação

O processo percorreu quatro frentes: definição de UX/UI e fluxos, consolidação do Design System, implementação modular em HTML/CSS/JavaScript e regressão orientada por sprints. O Figma oficial orienta a linguagem visual para Desktop, Mobile 390 px e Design System; a implementação traduz essa referência, sem declarar sincronização integral entre Figma e código.

## Experiências principais

- **Home responsiva:** Header, Hero, Nossa Inspiração, Favoritos da Casa, Nosso Espaço e Footer.
- **Cardápio Digital:** 40 produtos distribuídos em 9 categorias, navegação por categoria, preços, personalização e documentos legais.
- **G2P Personalize:** ingredientes, adicionais, variantes, preferências, quantidade, observações e subtotal demonstrativo.
- **G2P Order Bag:** agrupamento, edição, remoção, esvaziamento, total recalculado e persistência local.
- **Interações autorais:** Golden Flow, Golden Lift, Golden Reflection, Editorial Reveal, Cinematic Reveal, Golden Line, Signature Steam, Golden Touch e Gran Finale, com alternativas estáticas ou movimento reduzido quando previsto.

## Capturas oficiais

As seis capturas homologadas documentam a experiência real. As imagens apresentam os estados selecionados da versão acadêmica.

<p align="center"><img src="docs/screenshots/home-desktop.webp" width="720" alt="Home Desktop do G2P Burger & Co."></p>
<p align="center"><em>Home Desktop</em></p>

<p align="center"><img src="docs/screenshots/home-mobile.webp" width="390" alt="Home Mobile do G2P Burger & Co. em viewport estreita"></p>
<p align="center"><em>Home Mobile</em></p>

<p align="center"><img src="docs/screenshots/favoritos-da-casa.webp" width="720" alt="Seção Favoritos da Casa"></p>
<p align="center"><em>Favoritos da Casa</em></p>

<p align="center"><img src="docs/screenshots/cardapio-digital.webp" width="720" alt="Cardápio Digital com categorias e produtos"></p>
<p align="center"><em>Cardápio Digital</em></p>

<p align="center"><img src="docs/screenshots/g2p-personalize.webp" width="720" alt="Painel G2P Personalize aberto sobre o Cardápio Digital"></p>
<p align="center"><em>G2P Personalize</em></p>

<p align="center"><img src="docs/screenshots/g2p-order-bag.webp" width="720" alt="G2P Order Bag preenchida com produtos demonstrativos"></p>
<p align="center"><em>G2P Order Bag</em></p>

## Design System

A paleta institucional utiliza Charcoal `#1A1A1A`, Cocoa `#2B1D14`, Gold Brass `#E0A96D`, Off-white `#F9F6F0`, Burnt Red `#C84B31` e Graphite `#333333`.

**Playfair** identifica o slogan; **Playfair Display** compõe títulos editoriais e elementos do cardápio; **Inter** atende textos, controles e navegação. As famílias têm funções distintas e são acompanhadas pelas licenças OFL correspondentes.

## Arquitetura e decisões técnicas

A aplicação usa HTML semântico, CSS responsivo e JavaScript puro com ES Modules. Não há framework, backend próprio, serviço de pagamento ou build obrigatório.

```text
index.html  → js/main.js → navigation, hero, inspiration, favorites, space, footer, motion
cardapio.html → js/main.js + js/cardapio.js
              → catalog, personalization, personalize-ui, order-bag, order-bag-ui
```

O catálogo centraliza os 40 produtos, categorias, preços em centavos, adicionais e regras de personalização. A Order Bag persiste configurações demonstrativas na mesma origem e recalcula valores a partir do catálogo.

## Execução local

```sh
git clone --branch develop https://github.com/GDGui/g2p-burger-co.git
cd g2p-burger-co
```

No Windows, execute `powershell -NoProfile -ExecutionPolicy Bypass -File tests/http-server.ps1`. Em macOS, Linux ou ambientes com Python, use `python3 -m http.server 8000` — ou `python -m http.server 8000`. Acesse a URL indicada pelo servidor, incluindo `/cardapio.html` quando necessário. A execução por `file://` não é recomendada para módulos ES, mídia e persistência.

## Testes, validações e limites

As suítes estão em [Personalization](https://github.com/GDGui/g2p-burger-co/blob/develop/tests/personalization.html), [Personalize UI](https://github.com/GDGui/g2p-burger-co/blob/develop/tests/personalize-ui.html) e [Order Bag](https://github.com/GDGui/g2p-burger-co/blob/develop/tests/order-bag.html). A regressão registrada passou 62/62 testes. Há ainda 45 verificações E2E históricas e 92 verificações de links em execução anterior; elas não equivalem a cobertura integral.

As oito larguras listadas foram verificadas nos estados documentados. As verificações cobrem cenários selecionados; não constituem certificação de acessibilidade, avaliação de desempenho ou validação em todos os dispositivos físicos. Os detalhes de harness, API Pages, console persistente e limitações de publicação ficam na documentação técnica.

## Versionamento e documentação

`v2.0.0-academic-final` é a baseline acadêmica anterior. Os refinamentos posteriores foram versionados em `v2.0.1-academic`, commit `7283beb2eca9bb134e137f63ea4761130df1891b`, na branch `develop` remota. A tag `v1.0.0-academic` também permanece preservada.

Consulte o [índice documental](docs/README.md), o [Roadmap](docs/ROADMAP.md), o [Changelog](docs/CHANGELOG.md), o [Design System](docs/DESIGN-SYSTEM.md), o [handoff do Figma](docs/FIGMA-HANDOFF.md), a [entrega final](docs/ENTREGA-FINAL.md), a [personalização](docs/PERSONALIZACAO.md), os [créditos de mídia](docs/IMAGE-CREDITS.md) e a [matriz de direitos](docs/MATRIZ-DIREITOS-17.md).

## Equipe

- **Guilherme Dourado Nascimento** — Product Owner, UX/UI Design, Design System e desenvolvimento.
- **Pedro Viana Santos** — Desenvolvimento, UX/UI Design System, UX Design e QA.
- **Guilherme Rebouças** — Design Templates no Figma, UI Design e desenvolvimento do Cardápio.

## Créditos, direitos e limitações

O PO declarou que logos e selos foram criados pelo grupo no Figma. Essa declaração preserva a atribuição informada, mas não comprova integralmente os direitos de publicação pública de todos os elementos.

O repositório público e a disponibilidade HTTP observada não equivalem a autorização pública irrestrita. Fotografias, vídeos, posters, ícones, mapa, PDFs, fontes e materiais derivados têm condições individuais registradas na documentação. O vídeo Pexels 5488025 foi confirmado pelo PO como correspondente ao vídeo institucional de Nossa Proposta; essa correspondência não comprova, por si só, todas as permissões aplicáveis.

Este README descreve uma entrega acadêmica e demonstrativa. Não declara conformidade jurídica integral, operação comercial, licença universal dos materiais ou autorização de uso comercial.
