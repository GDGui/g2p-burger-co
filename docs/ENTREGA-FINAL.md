# Entrega final — G2P Burger & Co.

## Estado vigente — 16/12/2026

A referência homologada da implementação web é `v2.0.1-academic` (commit `7283beb2eca9bb134e137f63ea4761130df1891b`), enviada à branch `develop` em 13/12/2026. A Sprint 17.3 está em revisão editorial; não implica nova homologação, integração à main ou autorização de divulgação pública.

## Resumo executivo e objetivo

G2P Burger & Co. é uma hamburgueria fictícia criada para um projeto acadêmico de UX/UI e desenvolvimento front-end. A experiência apresenta a marca, um cardápio digital e uma simulação de escolha de produtos. Endereço, produtos e preços são fictícios. Não existe operação comercial real.

## Identidade, Design System e processo

A identidade combina superfícies cocoa e charcoal, dourado brass e off-white; Playfair Display compõe títulos editoriais e Inter, textos e controles. Fotografias, componentes com raio de 8 px, Golden Flow e movimentos pontuais sustentam a apresentação premium. O [Design System](DESIGN-SYSTEM.md) e o [handoff](FIGMA-HANDOFF.md) registram decisões e limitações. O [Figma oficial](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/) é a referência visual; suas telas foram adaptadas para HTML semântico, CSS responsivo e módulos JavaScript puros. Não há framework nem backend.

Na Sprint 17.2, foram instalados o favicon institucional derivado da marca circular V2, a correção responsiva de Golden Reflection e a padronização visual da G2P Order Bag com o Personalize. O Header usa o rótulo CARDÁPIO. As seis capturas oficiais ficam em [`docs/screenshots/`](screenshots/). Esses refinamentos são posteriores à versão congelada na tag `v2.0.0-academic-final`.

## Experiência implementada

A Home responsiva reúne Header, Hero com vídeo e poster, Nossa Inspiração, Favoritos da Casa, Nosso Espaço e Footer. Os carrosséis, Golden Lift, Golden Line, Golden Flow, Signature Steam e Gran Finale compõem a experiência com alternativas a movimento reduzido. A versão acadêmica anterior está marcada pela tag `v1.0.0-academic`; a V2 funcional foi homologada pelo PO e congelada na tag `v2.0.0-academic-final`, commit `b456a3477448d12d11a59b245aaa953ab10e9b85`.

O Cardápio Digital apresenta 40 produtos em nove categorias, PDF local e navegação por categorias. O catálogo em `js/catalog.js` centraliza preços em centavos, nomes e opções. G2P Personalize aplica as regras por produto: ingredientes essenciais e removíveis, adicionais compatíveis, variantes, preferências, observações e quantidade. O footer cocoa é a decisão aprovada para o site; sua divergência com a tela atual do Figma permanece para sincronização.

G2P Order Bag agrupa configurações iguais, mantém as diferentes em linhas separadas e permite edição, remoção e esvaziamento com confirmação. A persistência versionada em `localStorage` compartilha configurações entre Home e Cardápio na mesma origem; preços são recalculados a partir do catálogo. Se o armazenamento falhar, a sacola permanece apenas em memória. A finalização pede confirmação e é **somente demonstrativa**: não cobra, envia pedidos nem coleta dados pessoais.

## Execução e testes

Sirva a raiz por HTTP, por exemplo com Live Server. No Windows, também é possível executar `powershell -NoProfile -ExecutionPolicy Bypass -File tests/http-server.ps1` e abrir `http://127.0.0.1:18765/`; `/demo/` simula um subdiretório. O servidor de teste não substitui hospedagem de produção. Abra as três páginas em `tests/`: `personalization.html`, `personalize-ui.html` e `order-bag.html`.

Na auditoria HTTP em Chrome headless foram comprovados 28/28 testes do motor, 11/11 de Personalize e 23/23 da sacola, além de verificações selecionadas de edição, simulação, persistência e duas abas. Oito larguras — 320, 360, 390, 430, 768, 1024, 1440 e 1920 px — foram medidas em estados selecionados de Home, Cardápio e sacola. Foram verificadas 92 relações de links, 41 na Home e 51 no Cardápio. Os vídeos foram exercitados para reprodução, pausa e retomada; houve teste de toque simulado, foco, teclado e movimento reduzido em casos selecionados. Evidências e limites estão em [PERSONALIZACAO.md](PERSONALIZACAO.md).

## Limitações e pendências

A navegação por teclado, foco visível, diálogos e movimento reduzido foram implementados e verificados em cenários selecionados, sem declaração de conformidade WCAG. Persistem testes complementares com leitores de tela e dispositivos físicos, sincronização futura do Figma e verificações de estados não cobertos. O [inventário](INVENTARIO.csv) e os [créditos](IMAGE-CREDITS.md) registram direitos de mídia incompletos; Signature Steam, Golden Fresh e outros recursos impedem publicação pública até esclarecimento.

## Equipe e contribuições

- **Guilherme Dourado Nascimento** — Product Owner, UX/UI Design, Design System e Desenvolvimento.
- **Pedro Viana Santos** — Desenvolvimento, UX/UI Design, Design System e Quality Assurance (QA).
- **Guilherme Rebouças** — Design Templates (Figma), UI Design e Desenvolvimento do Cardápio.

Conforme declaração do PO, os logos e selos foram criados pelo grupo no Figma. Os direitos de terceiros ainda exigem comprovação independente para publicação pública.

## Homologação e versão funcional

O PO homologou a Sprint 14 com ressalvas para entrega acadêmica (7/7 critérios manuais), a Sprint 15 sem ressalvas para o escopo web acadêmico (8/8), a Sprint 15.3 após aprovação visual e validação presencial e as Sprints 16 e 17 sem ressalvas para entrega acadêmica privada. A Sprint 15.2 conserva as ressalvas originalmente registradas; a Sprint 18 é a próxima etapa e ainda não está homologada. Consulte o [roadmap](ROADMAP.md) para os critérios. A navegação rápida por links foi aceita e pode ser refinada opcionalmente no futuro.

O clone limpo validado da tag V2 passou 28/28 testes do motor, 11/11 de Personalize e 23/23 da sacola; foram avaliadas oito larguras e 63 recursos por HTTP em cenários selecionados. A árvore da tag tem 144 arquivos, e o commit funcional teve 81 alterações. Esses resultados não certificam produção comercial ou acessibilidade integral.

Em 13/12/2026, o PO homologou o encerramento da Sprint 17.2 no escopo acadêmico, com as limitações documentadas. O commit e o push foram autorizados posteriormente e concluídos em 13/12/2026. Novas operações de versionamento, integração ou publicação exigem autorização específica.
