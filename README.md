<p align="center">
  <img src="assets/images/brand/logo-header-circular.webp" width="180" alt="G2P Burger & Co.">
</p>

<h1 align="center">G2P Burger & Co.</h1>

<p align="center"><strong>O PONTO ALTO DO SEU DIA.</strong></p>

<p align="center">
  <a href="https://gdgui.github.io/g2p-burger-co/">Demonstração online</a> ·
  <a href="https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/">Figma oficial</a> ·
  <a href="https://github.com/GDGui/g2p-burger-co">Repositório</a>
</p>

## Sobre o projeto

G2P Burger & Co. é uma experiência digital acadêmica para uma hamburgueria fictícia. O projeto reúne identidade visual, UX/UI, Design System e desenvolvimento front-end em uma interface responsiva, com foco em descoberta de produtos, personalização demonstrativa e organização de uma sacola local.

O produto não representa uma operação comercial real. Endereço, contatos, perfis, preços, produtos e demais informações comerciais são demonstrativos.

## Principais funcionalidades

- Home responsiva com Hero, Nossa Inspiração, Favoritos da Casa, Nosso Espaço e Footer.
- Cardápio Digital com 40 produtos em 9 categorias, navegação por categoria, preços e acesso aos documentos legais.
- Seção Nossa Proposta posicionada no Cardápio Digital, com vídeo institucional demonstrativo.
- G2P Personalize com ingredientes, adicionais, variantes, preferências, quantidade, observações e subtotal.
- G2P Order Bag com agrupamento, edição, remoção, esvaziamento e total recalculado.
- Persistência local na mesma origem por `localStorage`, sem cadastro, backend próprio, pagamentos ou pedidos reais.
- Regras de negócio demonstrativas e cálculos monetários em centavos.
- Interações responsivas, controles de teclado, foco visível e alternativas para movimento reduzido quando previstas.

## Capturas da experiência

### Home Desktop

<p align="center">
  <img src="docs/screenshots/home-desktop.webp" width="720" alt="Home Desktop do G2P Burger & Co.">
</p>

### Home Mobile

<p align="center">
  <img src="docs/screenshots/home-mobile.webp" width="360" alt="Home Mobile do G2P Burger & Co.">
</p>

### Favoritos da Casa

<p align="center">
  <img src="docs/screenshots/favoritos-da-casa.webp" width="720" alt="Seção Favoritos da Casa.">
</p>

### Cardápio Digital

<p align="center">
  <img src="docs/screenshots/cardapio-digital.webp" width="720" alt="Cardápio Digital com categorias e produtos.">
</p>

### G2P Personalize

<p align="center">
  <img src="docs/screenshots/g2p-personalize.webp" width="720" alt="Painel G2P Personalize aberto sobre o Cardápio Digital.">
</p>

### G2P Order Bag

<p align="center">
  <img src="docs/screenshots/g2p-order-bag.webp" width="720" alt="G2P Order Bag preenchida com produtos demonstrativos.">
</p>

## Design System

A identidade utiliza superfícies charcoal e cocoa, dourado brass, off-white, burnt red e graphite:

| Token | Valor |
| --- | --- |
| Charcoal | `#1A1A1A` |
| Cocoa | `#2B1D14` |
| Gold Brass | `#E0A96D` |
| Off-white | `#F9F6F0` |
| Burnt Red | `#C84B31` |
| Graphite | `#333333` |

O favicon institucional deriva da marca circular V2; a Order Bag segue a hierarquia visual do Personalize.

A tipografia diferencia as funções editoriais: **Playfair** é usada no slogan; **Playfair Display** compõe títulos editoriais e elementos do cardápio; **Inter** atende textos, controles e navegação de interface. Essas famílias não são substitutas intercambiáveis.

As interações documentadas e implementadas incluem Golden Flow, Golden Lift, Golden Reflection, Editorial Reveal, Cinematic Reveal, Golden Line, Signature Steam, Golden Touch e Gran Finale. Há fallback estático ou comportamento reduzido nos casos previstos, sem declarar conformidade WCAG integral.

O [Figma oficial](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/) é a referência visual para Desktop, Mobile de 390 px e Design System. A implementação web traduz essa referência para HTML, CSS e JavaScript; isso não representa sincronização integral entre Figma e código.

## Arquitetura e tecnologias

A aplicação usa HTML semântico, CSS responsivo e JavaScript puro com ES Modules. Não há framework, backend próprio, serviço de pagamento ou etapa de build necessária para executar as páginas.

```text
index.html
└── js/main.js
    ├── navigation.js
    ├── hero.js
    ├── inspiration.js
    ├── favorites.js ── catalog.js ── personalization.js
    ├── space.js
    ├── footer.js
    └── motion.js ── motion-control.js

cardapio.html
├── js/main.js
└── js/cardapio.js
    ├── catalog.js
    ├── personalize-ui.js ── order-bag.js ── personalization.js
    └── order-bag-ui.js ── catalog.js / personalization.js / order-bag.js
```

O catálogo centraliza produtos, categorias, preços em centavos, adicionais e definições de personalização. A sacola persiste configurações demonstrativas na mesma origem e recalcula valores a partir do catálogo.

## Estrutura do repositório

```text
assets/       imagens, vídeos, fontes, licenças e PDFs locais
css/          tokens, fontes e estilos responsivos
docs/         briefing, Design System, roadmap, direitos e histórico
js/           catálogo, personalização, sacola e interações
tests/        Suítes automatizadas e scripts de auditoria
index.html    Home
cardapio.html Cardápio Digital
```

## Execução local

A execução deve ocorrer por HTTP, pois módulos ES, fontes, mídia e persistência dependem de uma origem. A execução por `file://` não é recomendada.

```sh
git clone --branch develop https://github.com/GDGui/g2p-burger-co.git
cd g2p-burger-co
```

No Windows:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File tests/http-server.ps1
```

Abra `http://127.0.0.1:18765/` ou `http://127.0.0.1:18765/cardapio.html`.

Em macOS, Linux ou outro ambiente com Python:

```sh
python3 -m http.server 8000
```

Abra `http://localhost:8000/`. Se o executável disponível for `python`, use `python -m http.server 8000`. O prefixo `/demo/` do servidor de testes simula um subdiretório, sem substituir a validação da hospedagem real.

## Testes e validações

As suítes existentes podem ser acessadas pelo servidor HTTP:

- `tests/personalization.html` — motor de personalização.
- `tests/personalize-ui.html` — interface G2P Personalize.
- `tests/order-bag.html` — interface e regras da G2P Order Bag.

Os scripts CDP em `tests/cdp-*.ps1` executam verificações adicionais quando há Chrome com depuração remota disponível. A execução registrada separa:

- **62 testes automatizados:** 28/28 do motor, 11/11 de Personalize e 23/23 de Order Bag.
- **45 verificações E2E:** fluxos selecionados de Home, Cardápio, mídia, navegação, persistência e painéis.
- **92 verificações de links:** 41 na Home e 51 no Cardápio, em execução anterior.
- **Responsividade:** 320, 360, 390, 430, 768, 1024, 1440 e 1920 px, com medições de overflow na Home e no Cardápio e do rodapé da sacola preenchida nos estados testados.

O PO informou ter acessado manualmente o GitHub Pages; a disponibilidade não foi confirmada por verificação automatizada independente. Os resultados não constituem auditoria WCAG, teste físico em dispositivos ou prova de ausência de erros de console.

## Versionamento e documentação

O trabalho foi organizado por sprints de prototipação, identidade, implementação, personalização, sacola, responsividade, movimento, direitos e documentação. A versão funcional acadêmica está congelada na tag `v2.0.0-academic-final`, preservando também a tag `v1.0.0-academic`. Os refinamentos posteriores da Sprint 17.2 são alterações locais e não integram essa tag.

Documentação relacionada:

- [Briefing](docs/BRIEFING.md)
- [Design System](docs/DESIGN-SYSTEM.md)
- [Roadmap](docs/ROADMAP.md)
- [Changelog](docs/CHANGELOG.md)
- [Handoff do Figma](docs/FIGMA-HANDOFF.md)
- [Entrega final](docs/ENTREGA-FINAL.md)
- [Personalização e auditorias](docs/PERSONALIZACAO.md)
- [Créditos de mídia](docs/IMAGE-CREDITS.md)
- [Matriz de direitos](docs/MATRIZ-DIREITOS-17.md)

## Equipe e contribuições

- **Guilherme Dourado Nascimento** — Product Owner, UX/UI Design, Design System e desenvolvimento.
- **Pedro Viana Santos** — Desenvolvimento, UX/UI Design System, UX Design e QA — Quality Assurance.
- **Guilherme Rebouças** — Design Templates no Figma, UI Design e desenvolvimento do Cardápio.

Segundo o PO, os logos e selos foram desenvolvidos pelo grupo no Figma; a declaração não comprova integralmente os direitos de publicação.

## Limitações, créditos e direitos

A experiência é acadêmica e demonstrativa. Não há conformidade jurídica integral declarada, operação comercial, autorização pública ou comercial comprovada, nem garantia de que todos os materiais de terceiros estejam liberados para publicação pública.

Fontes locais devem permanecer acompanhadas das licenças correspondentes. Fotografias, vídeos, posters, ícones, mapa, PDFs e materiais derivados têm condições individuais registradas nos créditos e na matriz de direitos. A confirmação pelo PO de que o vídeo Pexels 5488025 corresponde ao vídeo institucional de Nossa Proposta confirma a correspondência utilizada no projeto, mas não comprova, por si só, as permissões necessárias para publicação pública.

Os documentos legais são demonstrativos e devem ser revisados conforme a evolução das funcionalidades e das condições de disponibilização do projeto.
