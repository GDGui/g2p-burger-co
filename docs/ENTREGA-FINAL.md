# Entrega final — G2P Burger & Co.

## Resumo executivo e objetivo

G2P Burger & Co. é uma hamburgueria fictícia criada para um projeto acadêmico de UX/UI e desenvolvimento front-end. A experiência apresenta a marca, um cardápio digital e uma simulação de escolha de produtos. Endereço, produtos e preços são fictícios. Não existe operação comercial real.

## Identidade, Design System e processo

A identidade combina superfícies cocoa e charcoal, dourado brass e off-white; Playfair Display compõe títulos editoriais e Inter, textos e controles. Fotografias, componentes com raio de 8 px, Golden Flow e movimentos pontuais sustentam a apresentação premium. O [Design System](DESIGN-SYSTEM.md) e o [handoff](FIGMA-HANDOFF.md) registram decisões e limitações. O [Figma oficial](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/) é a referência visual; suas telas foram adaptadas para HTML semântico, CSS responsivo e módulos JavaScript puros. Não há framework nem backend.

## Experiência implementada

A Home responsiva reúne Header, Hero com vídeo e poster, Nossa Inspiração, Favoritos da Casa, Nosso Espaço e Footer. Os carrosséis, Golden Lift, Golden Line, Golden Flow, Signature Steam e Gran Finale compõem a experiência com alternativas a movimento reduzido. A versão acadêmica anterior está marcada pela tag local `v1.0.0-academic`; a evolução V2 e as Sprints 14–18 não foram homologadas.

O Cardápio Digital apresenta 40 produtos em nove categorias, PDF local e navegação por categorias. O catálogo em `js/catalog.js` centraliza preços em centavos, nomes e opções. G2P Personalize aplica as regras por produto: ingredientes essenciais e removíveis, adicionais compatíveis, variantes, preferências, observações e quantidade. O footer cocoa é a decisão aprovada para o site; sua divergência com a tela atual do Figma permanece para sincronização.

G2P Order Bag agrupa configurações iguais, mantém as diferentes em linhas separadas e permite edição, remoção e esvaziamento com confirmação. A persistência versionada em `localStorage` compartilha configurações entre Home e Cardápio na mesma origem; preços são recalculados a partir do catálogo. Se o armazenamento falhar, a sacola permanece apenas em memória. A finalização pede confirmação e é **somente demonstrativa**: não cobra, envia pedidos nem coleta dados pessoais.

## Execução e testes

Sirva a raiz por HTTP, por exemplo com Live Server. No Windows, também é possível executar `powershell -NoProfile -ExecutionPolicy Bypass -File tests/http-server.ps1` e abrir `http://127.0.0.1:18765/`; `/demo/` simula um subdiretório. O servidor de teste não substitui hospedagem de produção. Abra as três páginas em `tests/`: `personalization.html`, `personalize-ui.html` e `order-bag.html`.

Na auditoria HTTP em Chrome headless foram comprovados 28/28 testes do motor, 11/11 de Personalize e 23/23 da sacola, além de verificações selecionadas de edição, simulação, persistência e duas abas. Oito larguras efetivas foram medidas para Home, Cardápio e estados selecionados dos painéis; o teste não equivale a auditoria de todos os estados. Os quatro vídeos foram exercitados para reprodução, pausa e retomada; houve teste de toque simulado e de movimento reduzido em casos selecionados. Evidências e limites estão em [PERSONALIZACAO.md](PERSONALIZACAO.md).

## Limitações e pendências

A navegação por teclado, foco visível, diálogos e movimento reduzido foram implementados e verificados em cenários selecionados, sem declaração de conformidade WCAG. Persistem testes com leitores de tela, toque e dispositivos físicos, regressão completa, comparação visual detalhada e homologação do PO. O [inventário](INVENTARIO.csv) e os [créditos](IMAGE-CREDITS.md) registram direitos de mídia incompletos; Signature Steam, Golden Fresh e outros recursos impedem publicação pública até esclarecimento. Não foram informados nomes, funções ou identificadores dos integrantes, portanto não são atribuídas contribuições aqui.
