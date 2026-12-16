# Motor de personalização — Sprint 14.1

## Estado vigente — 16/12/2026

Na regressão da Sprint 17.2 foram registrados 28/28 testes do motor, 11/11 de Personalize UI e 23/23 de Order Bag. Duas configurações de Double Smash permaneceram após recarga, com contador 2 e total R$ 93,90. São evidências de cenários selecionados.

## Registro de homologação — 08/12/2026

O PO homologou a Sprint 14 com ressalvas para entrega acadêmica após 7/7 critérios manuais: Classique, retirada de alface e inclusão de bacon, quantidade dois, inclusão na sacola, edição com retirada de bacon, persistência após recarga e navegação entre páginas, e finalização demonstrativa. Sprint 15 foi homologada sem ressalvas no escopo web acadêmico após 8/8 critérios; Sprint 15.2 mantém suas ressalvas originais e 15.3 foi homologada presencialmente. Os relatos abaixo preservam resultados e pendências como observados em suas datas, não o estado atual de homologação.

No clone limpo da V2, as suítes passaram 28/28, 11/11 e 23/23; oito larguras e 63 recursos HTTP foram verificados em cenários selecionados. Permanecem testes complementares em aparelhos físicos e leitores de tela, condições de terceiros e sincronização futura do Figma. Não há certificação de acessibilidade integral ou autorização de publicação pública.

`js/catalog.js` fornece produtos e preços; `js/personalization.js` fornece a matriz por ID e funções puras `originalConfiguration`, `normalizeConfiguration`, `calculateConfiguration` e `configurationKey`. O cálculo usa centavos e consulta preços oficiais, ignorando preços enviados pela interface. A chave exclui quantidade para permitir agrupamento futuro.

A matriz executável contém uma entrada para cada ID do catálogo; suas listas `essential`, `removable`, `extras`, `variants`, `substitutions` e `preferences` são a referência técnica. Combos reutilizam as remoções e adicionais do hambúrguer associado, mantendo o preço base do combo; componentes do combo não podem ser removidos. Bebidas preparadas Golden Fresh, limonada e sucos naturais oferecem a preferência `sem gelo`. Substituições têm suporte estrutural, mas nenhuma está autorizada. O limite geral é quatro por adicional. Ingredientes e adicionais indicados por coerência não configuram garantia comercial ou de ausência de alérgenos; pode haver contaminação cruzada.

## Matriz resumida por produto

| IDs | Configuração efetiva |
|---|---|
| classique, double-smash, rustic-brie, truffle, golden-bacon, mushroom, classic-cheese, bacon-classic, smash-original, cheese-salad | Blend essencial; remoções e adicionais específicos conforme `definitions` do módulo. |
| batatas, onion-rings, molho-g2p | Sem opções declaradas. |
| golden-fries | Cheddar e bacon removíveis ou adicionais. |
| combo-classique, combo-double, combo-essencial | Componentes essenciais; hambúrguer personalizável segundo o ID associado; refrigerante como variante. |
| golden-fresh | Maracujá e laranja essenciais; hortelã removível; sem gelo. |
| limonada, suco-laranja, suco-maracuja | Preferência sem gelo; demais opções vazias. |
| agua-sem-gas, agua-com-gas, guarana, sprite, heineken, corona, stella, ipa | Sem opções declaradas. |
| coca-cola | Variantes Coca-Cola e Zero. |
| golden-shake | Baunilha essencial; caramelo e crocante removíveis. |
| vanilla-shake, chocolate-shake | Sem opções declaradas por falta de composição detalhada. |
| petit-gateau, dulce-pancakes, hazelnut, berry, cookie, churros, golden-signature | Ingrediente principal essencial; remoções e adicionais específicos conforme `definitions`. |

O PO homologou Coca-Cola, Coca-Cola Zero (valor interno `Zero`), Guaraná Antarctica e Sprite como escolhas sem custo dos três combos, com Coca-Cola inicial; homologou `sem gelo` para Golden Fresh, limonada e os dois sucos naturais. Ingredientes essenciais preservam a identidade individual e substituições continuam desabilitadas.

## Sprint 14.2 — interface inicial

`openPersonalize(id, source, existing)` em `js/personalize-ui.js` abre o diálogo compartilhado. A ação de teste emite `g2p:personalization-test` com a configuração normalizada; não há armazenamento nem confirmação de inclusão em sacola. A interface ainda requer validação completa de teclado, foco, responsividade e fidelidade visual antes de integrar a Sprint 14.3.

`originalConfiguration(id)` restaura a configuração padrão e quantidade um. `normalizeConfiguration` rejeita IDs, remoções, adicionais, variantes e quantidades inválidos. `calculateConfiguration` retorna valor unitário e subtotal. A confirmação de restauração, operações de sacola, persistência, edição e finalização não estão implementadas; serão integradas nas sub-sprints seguintes. Testes no navegador: `tests/personalization.html` servido por HTTP.

## Sprint 14.2.1 — refinamento em validação

O painel recebeu identidade visual, controles acessíveis, atualização sem reconstruir os controles durante a edição e confirmação G2P reutilizável para restauração. `confirmG2P` pode ser reutilizado na integração futura; a ação temporária continua emitindo `g2p:personalization-test`, sem sacola ou persistência. O catálogo e o motor permanecem inalterados. Produtos sem imagem cadastrada continuam sem fotografia.

Verificação local em Chrome headless por `file://` com acesso local a módulos: 28 testes do motor e 11 verificações de interface passaram. Home e Cardápio renderizaram os botões no DOM. Ainda faltam testes interativos nas larguras 320, 390, 768, 1440 e 1920 px, teclado e Escape reais, toque, movimento reduzido, contraste, subdiretório HTTP e comparação visual detalhada. A correspondência das imagens cadastradas continua sujeita à validação anterior. Sprint não homologada; integração da sacola pertence à 14.3.

## Sprints 14.3 e 14.4 — sacola e simulação em validação

`js/order-bag.js` centraliza a sacola; usa `normalizeConfiguration`, `configurationKey` e `calculateConfiguration` para validar, agrupar e recalcular a partir do catálogo. O armazenamento `g2p-order-bag-v1` contém `{ version: 1, items: [...] }`, apenas configurações, sem preços ou dados pessoais. Configurações idênticas são agrupadas somando quantidades; editar substitui a linha e agrupa com outra idêntica. Operações inválidas não alteram o estado. JSON inválido ou versão incompatível iniciam uma sacola vazia; armazenamento indisponível mantém a sessão em memória. O evento `storage` atualiza outras abas; entradas inválidas recebidas são ignoradas.

`js/order-bag-ui.js` fornece o drawer compartilhado, contador, edição, confirmações e finalização acadêmica. Cancelar a edição preserva os itens; alterações externas no item editado bloqueiam o salvamento. A confirmação de finalização mostra itens e total, avisa que não há processamento real e limpa a sacola somente após confirmação, desde que ela não tenha mudado. A confirmação de esvaziar também verifica alterações simultâneas. O evento provisório de teste foi substituído pela inclusão real. O fluxo não envia pedidos nem coleta dados pessoais.

Chrome headless com arquivos locais: 28 testes do motor, 11 de Personalize e 22 verificações da sacola passaram; carregamento da Home e do Cardápio em janelas solicitadas de 390 e 1440 px apresentou o botão de sacola e nenhuma mensagem de console JavaScript capturada. Os testes não comprovam larguras efetivas, toque, foco/Escape reais, overflow, sincronização entre abas reais ou persistência em HTTP. A tentativa de servidor HTTP local retornou conexão recusada. A confirmação final e o estado de sucesso estão implementados, mas sua execução ponta a ponta não foi comprovada pelo teste headless: o fechamento assíncrono do diálogo não foi concluído dentro do teste. Validar manualmente e em HTTP na Sprint 15. A comparação visual exaustiva e auditoria de acessibilidade também permanecem pendentes. Sprint 14 não homologada.

## Sprint 15 — auditoria integrada em andamento

- Correções: sintaxe que impedia importação da sacola; Escape em confirmação aninhada (mantém Personalize aberto e devolve foco); proteção contra remoção de item alterado em outra aba; seta de voltar na sacola; selo Signature do Truffle, identificado na referência Figma 2389:96. Testes de fechamento passaram a aguardar evento `close` com timeout.
- Ambiente: `HttpListener` retornava `PlatformNotSupportedException`; servidor local de auditoria baseado em TCP serviu a raiz e o prefixo `/demo/`. Amostras de Home, Cardápio, CSS, módulo JS, fonte, imagem, vídeo, PDF e teste retornaram HTTP 200 em ambos os caminhos. Servidor de teste básico não valida requisições de faixa de vídeo nem hospedagem definitiva.
- Duas rodadas consecutivas no Chrome por HTTP: personalização 28/28, interface 11/11 e sacola 23/23. Fluxos automatizados cobriram inclusão pela Home e Cardápio, presença das opções dos 40 produtos, limite de adicionais, edição, quantidade, observações, subtotal, cancelamento e confirmação da simulação, remoção e esvaziamento. Persistência após reload, Home/Cardápio, duas abas e JSON corrompido foram exercitados em HTTP. Os testes de 40 produtos conferem a presença das opções, não todas as combinações possíveis.
- Chrome com viewports efetivos 320, 360, 390, 430, 768, 1024, 1440 e 1920 × 900: medidas de Home e Cardápio, sacola vazia e Personalize com Classique não mostraram overflow horizontal; rodapés estavam visíveis. Isso não cobre todos os conteúdos, zoom, safe areas físicas, diálogos e dispositivos. Teclado CDP verificou Tab/Escape, retorno de foco e confirmação aninhada; `prefers-reduced-motion` eliminou a animação do painel no caso testado.
- Figma: textos das nove páginas comerciais foram consultados; nomes, descrições, medidas e valores do catálogo conferem com a leitura dessas páginas. Os 16 caminhos de fotografia retornaram 200, mas a correspondência visual de cada fotografia e a comparação com o PDF não foram completadas. O selo na página Premium corresponde ao Truffle. Não foram alterados textos ou preços.
- Capturas de viewport para Home, Cardápio, Personalize e sacola a 390 e 1440 px foram preservadas no backup de auditoria, fora do pacote. A inspeção dos painéis aponta diferenças restantes em relação ao Figma, incluindo hierarquia e espaçamento de Personalize; o footer cocoa/dourado segue a instrução explícita da Sprint 14.2.1, enquanto a referência atual apresenta footer claro. Comparação exaustiva, sincronização de Header, Gran Finale, Golden Lift e demais protótipos ainda requerem auditoria.
- Pendentes: regressão real de vídeos e carrosséis, toque, contraste, leitores de tela, links externos, console e recursos em toda a navegação, conteúdo longo e muitos itens, safe areas físicas, auditoria visual completa, PDF e fotos individuais, além de direitos de mídia na Sprint 16. Não se declara conformidade WCAG nem homologação das Sprints 14 ou 15.

## Auditoria complementar 15.1 e Sprint 16

A extração local do PDF oficial com `pdftotext -layout -enc UTF-8` encontrou nomes, descrições disponíveis, medidas e preços dos 40 produtos nas respectivas páginas de categoria. A extração em colunas não comprova sozinha a associação individual de todos os preços; a leitura das nove páginas comerciais do Figma fornece a referência adicional. As 16 fotografias cadastradas foram comparadas visualmente às telas do Figma e mostram as mesmas cenas; não é prova de equivalência binária ou direitos. O selo ao lado de Truffle consta no Figma `2389:96` e no PDF página 5.

Em Chrome headless via HTTP, Hero, Nossa Inspiração, Nossa Proposta e Signature Steam reproduziram, pausaram e retomaram; autoplay e navegação de Favoritos e navegação da galeria foram exercitados. Golden Flow tinha animação ativa, Golden Line e selo Premium estavam presentes. Em movimento reduzido, o vídeo de Nossa Proposta pausou, o poster ficou visível e o reflexo do selo não animou. Um toque simulado a 390 px abriu a sacola. Esses testes não equivalem a toque físico, análise completa das animações ou teste em dispositivo real.

Com 40 linhas, observações longas e quantidade 123 por linha, a sacola não apresentou overflow horizontal em 320, 390 e 1440 px, rolou independentemente e manteve o footer visível. Contraste nominal medido no Personalize: título dourado/cocoa 7,81:1, texto cocoa/off-white 15,11:1, ação principal 7,81:1 e restauração 6,49:1; não substitui auditoria de todos os estados ou fundos. O footer cocoa permanece por aprovação do PO; sincronização com o Figma claro é pendência documental, sem alteração do Figma.

Inventário atualizado: 63 recursos atuais, sendo seis fontes com licença OFL local, 32 com documentação incompleta ou condições pendentes e 25 com origem ou direitos não comprovados. Consulte `IMAGE-CREDITS.md` e `INVENTARIO.csv` para limitações e bloqueadores. Continuam pendentes a regressão integral de links e carrosséis, acessibilidade com leitores de tela, toque e dispositivos físicos, estados não cobertos e auditoria visual detalhada. Na data deste registro histórico, as Sprints 14, 15 e 16 ainda não estavam homologadas; consulte o estado vigente acima e o Roadmap.
