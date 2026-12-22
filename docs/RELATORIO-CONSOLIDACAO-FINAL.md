# Consolidação final — Sprint 17.3

## Pictogramas de contato — opção B (21/12/2026)

Por autorização do PO, a versão corrente de Home e Cardápio Digital (desktop e mobile) substitui os três logotipos de terceiros por pictogramas genéricos de galeria, comunidade e mensagem, gerados para o projeto com Figma AI e refinados com auxílio do ChatGPT. Os SVGs locais usam traço dourado #E0A96D, 24 × 24 px e rótulos explícitos (Instagram, Facebook e WhatsApp). Os nomes identificam apenas canais demonstrativos: não há perfis verificados, links comerciais, vínculo ou endosso. Não se reivindica exclusividade autoral dos pictogramas. A substituição não altera as demais restrições de mídia e publicação. Opção B homologada visualmente pelo PO no HTML desktop e mobile; publicação permanece pendente. Registros anteriores sobre os logotipos descrevem estados históricos, não a composição atual.

## Histórico do ajuste de escopo — 21/12/2026

A seção ACOMPANHE A G2P passa a apresentar somente Instagram, Facebook e WhatsApp, com contatos demonstrativos e sem destinos externos. O quarto canal e seu SVG foram retirados da versão corrente por decisão do PO. Naquele momento, a remoção não liberava os direitos dos três ícones restantes nem dos demais ativos. Homologação do ajuste e publicação permanecem pendentes.

## Consolidação final — situação vigente

A Sprint 17.3 foi homologada pelo PO no escopo acadêmico, incluindo a escolha rápida e os fluxos de personalização e sacola. A Sprint 18 (gravação) foi dispensada, não homologada. As quatro suítes executadas pelo PO em Chrome via Live Server local passaram 77/77 testes, sem falhas: motor 28, Personalize UI 11, Order Bag 23 e escolha rápida 15. Não se trata de nova execução E2E completa nem de certificação de acessibilidade. Os registros anteriores descrevem o estado de suas respectivas etapas.

O Figma foi organizado em oito páginas numeradas, com sete novos guias e índice inicial atualizado. Foram substituídas 24 instâncias sociais nas telas e modelos ativos e oito no arquivo histórico por SVGs locais; o PO aprovou visualmente as telas oficiais. As oito substituições históricas tiveram validação estrutural; inspeção visual final pendente. A exportação .fig, a revisão de direitos, a validação de hospedagem e a publicação definitiva permanecem pendentes. Não há novo commit, push ou deploy desta consolidação.

---

Data: 18/12/2026. Estado: proposta implementada, aguardando validação do PO. Base: ZIP local de 17/12, associado ao estado de develop fc03df6 mais mudanças não versionadas. A versão acadêmica anteriormente homologada permanece preservada.

## Correções realizadas

- Figma Desktop: a Home ativa 3153:1500 contém o novo carrossel de variantes 3225:319 (instância 3226:277). Os indicadores alternam variantes no mesmo contexto, em vez de navegar para os frames históricos 2153:81/97. Cada produto abre seu painel de Personalize, que salva na sacola existente. A instância mantém a composição, as fotografias e os preços; os elementos originais foram ocultados e identificados como arquivo.
- Figma Mobile: os botões 2618:101/116/131 receberam as regras de inicialização dos três produtos e abrem respectivamente 3170:502, 3178:1009 e 3178:1152. Hotspot antigo 3170:501 ocultado. Foram reduzidos os pontos de partida das páginas desktop e mobile de três para um cada, sem excluir os frames históricos. O rodapé desktop recebeu espaçamento social de 18 px (anterior 12).
- Web: ao confirmar um Favorito, a sacola abre automaticamente; cancelar não inclui produto. Popup legado removido do HTML, JS e CSS. Escolha rápida acessível na sacola vazia e preenchida, com oito filtros sobre os 40 produtos de catalog.js; preço, quantidade, adicionais e armazenamento mantêm os motores existentes. Voltar retorna à sacola; cancelar personalização durante escolha rápida retorna ao filtro; confirmar abre a sacola. Espaçamento social web aumentado de 16 para 24 px.
- Guia Figma e capturas históricas preservados. O protótipo continua uma simulação; o site usa localStorage e não realiza pedidos comerciais.

## Evidências executadas

- 28/28 testes do motor JavaScript executados em Node, simulando exclusivamente a saída do documento de testes. Sem falhas.
- Cobertura de 40 produtos em exatamente um dos oito filtros: 3, 7, 7, 9, 3, 4, 6, 1.
- Sacola com os três Favoritos: R$ 124,00; reabertura a partir do armazenamento preserva 3 produtos e total R$ 124,00.
- Sintaxe JavaScript dos módulos conferida com Node.
- Interações Figma relidas: instanciação desktop, troca das variantes e entrada dos três produtos; mobile com ligações aos painéis correspondentes; Double Smash e Rustic Brie confirmam via atualização de variáveis e troca para Order Bag do dispositivo. Render da seção desktop inspecionado visualmente.
- Não foi possível executar Chromium/Playwright neste ambiente (binário ausente). Os testes de interface, navegador e dispositivo físico NÃO foram declarados aprovados. A nova regressão está em tests/quick-order-regression.html; tests/sprint15-e2e.js adaptado ao novo comportamento, pendente de execução.

## Homologação necessária

1. Abrir Home desktop e mobile pelo guia do Figma; testar os três Favoritos, retorno por setas/fechamento, indicadores, contador, sacola, escolha rápida e finalização simulada.
2. Servir o site localmente via HTTP; em 1440 e 390 px, testar os três Favoritos, sacola, filtros, retorno, cancelamento, edição, remoção, persistência e finalização. Incluir teclado, Escape, movimento reduzido e viewports de 320–1920 px.
3. Executar testes do motor, UI, sacola e nova regressão da escolha rápida em navegador, preferencialmente perfil isolado. Registrar evidências.
4. Capturar novas telas do HTML (home, favoritos, escolha rápida, Personalize, sacola e cardápio) após homologação e revisar links de documentação.
5. Rever mídias externas, ícones e origem dos posters conforme matriz vigente; pendências preservadas. Não publicar arquivos de direitos incertos.
6. Exportar .fig da versão validada para conta pessoal e backup; anexar a release somente após revisão de direitos de divulgação e tamanho.
7. Avaliar diff em develop, commit/push autorizados, merge por PR e GitHub Pages na branch de publicação configurada. Nenhum desses passos foi executado nesta etapa.

Sprint 18 — gravação final dispensada pelo PO; não há gravação obrigatória nem homologação declarada.

## Consolidação de encerramento — ícones e mídias (22/12/2026)

Este registro atualiza o estado corrente; registros anteriores são históricos. Opção B (pictogramas genéricos) homologada no HTML desktop e mobile. Ícones de localização e horário homologados pelo PO em 320, 360, 390, 430 e 1440 px; CSS salvo conferido. Figma Mobile atualizado e aprovado visualmente; reconferência do componente desktop pendente. Nenhum commit, merge ou deploy confirmado nesta etapa.

- Localização: Solar Map Point Outline, 480 Design, [fonte](https://github.com/480-Design/Solar-Icon-Set), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) conforme identificação anterior da coleção; adaptação de cor dourada e dimensionamento. Correspondência individual e termos da versão original ainda a confirmar.
- Horário: candidato Solar Clock Square Bold Duotone; atribuição à coleção Solar/480 Design condicionada à confirmação individual.
- Golden Line: produção do grupo no Figma e reprodução no HTML, conforme declaração do PO.
- Poster separado Nossa Proposta: PO declara extração do vídeo Nossa Proposta (Pexels 5488025, Bonus Studio). Registro anterior da foto 5488051 permanece como evidência conflitante, não como origem confirmada. Correspondência técnica pendente.
- PDFs: tamanhos e SHA-256 atualizados conforme terminal do PO; revisão de conteúdo incorporado pendente.
- A licença geral não comprova a origem individual. Publicação condicionada à auditoria restante; não constitui parecer jurídico.
