# Entrega final — G2P Burger & Co.

## Estado da entrega — 23/12/2026

[Design no Figma pessoal](https://www.figma.com/design/daplmSY2ZiGAk3pmKZZ5b9/) · [Protótipo desktop](https://www.figma.com/proto/daplmSY2ZiGAk3pmKZZ5b9/?node-id=3153-1500&starting-point-node-id=3153%3A1500) · [Demonstração web](https://gdgui.github.io/g2p-burger-co/)

| Frente | Estado registrado |
|---|---|
| Implementação web | Publicada no GitHub Pages; último commit funcional `0d93b1f` (ajuste da sombra de Nossa Inspiração aprovado em desktop e mobile). |
| Git | `main`, `develop` e respectivas referências remotas no mesmo commit funcional, conforme terminal do PO. |
| Sprint 17.3 | Homologada pelo PO no escopo acadêmico. Regressão registrada: 77/77 testes locais. |
| Sprint 18 | Dispensada pelo PO; não executada nem homologada. |
| Figma pessoal | Duplicação homologada pelo PO em 11 itens, incluindo vídeos e animações. O arquivo estudantil permanece referência histórica. |
| Créditos | [Complemento de encerramento](CREDITOS-ENCERRAMENTO.md) versionado em `88ca1e8`; ressalvas remanescentes documentadas. |
| Encerramento administrativo | Revisão documental, confirmação de acesso ao protótipo e verificação das cópias de segurança antes da limpeza local. |

### Preservação e recuperação

O PO preparou cinco arquivos: código final em ZIP, histórico Git em bundle, arquivo histórico em ZIP, exportação .fig estudantil e exportação .fig pessoal. O ZIP do código e o histórico foram extraídos com sucesso; o bundle foi clonado e conferido com `git fsck --full`, sem indicação de corrupção. O manifesto SHA-256 permite conferir a integridade das cópias. A homologação do Figma online não equivale a testar novamente a importação de cada .fig.

Os backups de recuperação e o histórico de trabalho são separados do portfólio público. A cópia externa deve ser confirmada por download e comparação SHA-256 antes de excluir originais, e os arquivos de código, bundle e manifesto devem refletir a revisão documental concluída.

### Limites mantidos

A entrega é acadêmica e demonstrativa, sem operação comercial. A disponibilização técnica não certifica conformidade jurídica integral, direitos de terceiros, acessibilidade WCAG ou cobertura universal de dispositivos. As atribuições Solar, decisões relativas ao Golden Fresh e ao poster de Nossa Proposta e ressalvas de correspondência/licença estão no [complemento de créditos](CREDITOS-ENCERRAMENTO.md) e na [matriz de direitos](MATRIZ-DIREITOS-17.md). A limitação aceita do mapa em emulação mobile continua registrada. Os relatos de etapas anteriores abaixo são históricos.

## Histórico — pictogramas de contato (21/12/2026)

Por autorização do PO, a versão corrente de Home e Cardápio Digital (desktop e mobile) substitui os três logotipos de terceiros por pictogramas genéricos de galeria, comunidade e mensagem, gerados para o projeto com Figma AI e refinados com auxílio do ChatGPT. Os SVGs locais usam traço dourado #E0A96D, 24 × 24 px e rótulos explícitos (Instagram, Facebook e WhatsApp). Os nomes identificam apenas canais demonstrativos: não há perfis verificados, links comerciais, vínculo ou endosso. Não se reivindica exclusividade autoral dos pictogramas. A substituição não altera as demais restrições de mídia e publicação. Opção B homologada visualmente pelo PO no HTML desktop e mobile; a publicação ainda estava pendente naquela etapa. Registros anteriores sobre os logotipos descrevem estados históricos, não a composição atual.

## Histórico do ajuste de escopo — 21/12/2026

A seção ACOMPANHE A G2P passa a apresentar somente Instagram, Facebook e WhatsApp, com contatos demonstrativos e sem destinos externos. O quarto canal e seu SVG foram retirados da versão corrente por decisão do PO. Naquele momento, a remoção não liberava os direitos dos três ícones restantes nem dos demais ativos. A homologação do ajuste e a publicação ainda estavam pendentes naquela etapa.

## Consolidação final — registro histórico

A Sprint 17.3 foi homologada pelo PO no escopo acadêmico, incluindo a escolha rápida e os fluxos de personalização e sacola. A Sprint 18 (gravação) foi dispensada, não homologada. As quatro suítes executadas pelo PO em Chrome via Live Server local passaram 77/77 testes, sem falhas: motor 28, Personalize UI 11, Order Bag 23 e escolha rápida 15. Não se trata de nova execução E2E completa nem de certificação de acessibilidade. Os registros anteriores descrevem o estado de suas respectivas etapas.

O Figma foi organizado em oito páginas numeradas, com sete novos guias e índice inicial atualizado. Foram substituídas 24 instâncias sociais nas telas e modelos ativos e oito no arquivo histórico por SVGs locais; o PO aprovou visualmente as telas oficiais. As oito substituições históricas tiveram validação estrutural; inspeção visual final pendente. A exportação .fig, a revisão de direitos, a validação de hospedagem e a publicação definitiva permanecem pendentes. Não há novo commit, push ou deploy desta consolidação.

---

## Estado histórico — 16/12/2026

A referência homologada da implementação web é `v2.0.1-academic` (commit `7283beb2eca9bb134e137f63ea4761130df1891b`), enviada à branch `develop` em 13/12/2026. A Sprint 17.3 está em revisão editorial; não implica nova homologação, integração à main ou autorização de divulgação pública.

## Resumo executivo e objetivo

G2P Burger & Co. é uma hamburgueria fictícia criada para um projeto acadêmico de UX/UI e desenvolvimento front-end. A experiência apresenta a marca, um cardápio digital e uma simulação de escolha de produtos. Endereço, produtos e preços são fictícios. Não existe operação comercial real.

## Identidade, Design System e processo

A identidade combina superfícies cocoa e charcoal, dourado brass e off-white; Playfair Display compõe títulos editoriais e Inter, textos e controles. Fotografias, componentes com raio de 8 px, Golden Flow e movimentos pontuais sustentam a apresentação premium. O [Design System](DESIGN-SYSTEM.md) e o [handoff](FIGMA-HANDOFF.md) registram decisões e limitações. O [Figma pessoal](https://www.figma.com/design/daplmSY2ZiGAk3pmKZZ5b9/) é a referência visual vigente; suas telas foram adaptadas para HTML semântico, CSS responsivo e módulos JavaScript puros. Não há framework nem backend.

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

## Sprint 17.3 — estado local em avaliação

Em 16/12/2026, o Footer Premium Compact e os PDFs revisados foram integrados localmente com autorização específica do PO. O mapa incorporado mantém a ressalva aceita em emulação mobile; os ícones sociais e demais ativos pendentes continuam sem autorização pública irrestrita. A Sprint 17.3 foi homologada tecnicamente no escopo acadêmico, com ressalvas documentadas, sem autorização de publicação pública.

## Homologação técnica final da Sprint 17.3 — 16/12/2026

O Product Owner homologou tecnicamente a integração local no escopo acadêmico após avaliação manual dos dez itens: Home; Cardápio Digital; Footer Premium Compact; Golden Petit Gâteau no Cardápio e no Personalize; G2P Personalize; G2P Order Bag; Cardápio PDF; Política de Privacidade; Termos de Uso; e navegação/composição mobile.

Esta homologação preserva a limitação aceita do Google Maps mobile, as pendências de direitos e procedência dos ativos, a avaliação de privacidade do conteúdo externo, as limitações ambientais dos testes automatizados, a validação estrutural automatizada inconclusiva dos PDFs, a ausência de certificação integral de acessibilidade/jurídica e a sincronização futura com o Figma. Não constitui autorização de publicação pública.

## Consolidação de encerramento — ícones e mídias (22/12/2026)

Registro histórico da etapa de 22/12/2026; consulte o estado vigente de encerramento acima. Opção B (pictogramas genéricos) homologada no HTML desktop e mobile. Ícones de localização e horário homologados pelo PO em 320, 360, 390, 430 e 1440 px; CSS salvo conferido. Figma Mobile atualizado e aprovado visualmente; reconferência do componente desktop pendente. Nenhum commit, merge ou deploy confirmado nesta etapa.

- Localização: Solar Map Point Outline, 480 Design, [fonte](https://github.com/480-Design/Solar-Icon-Set), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) conforme identificação anterior da coleção; adaptação de cor dourada e dimensionamento. Correspondência individual e termos da versão original ainda a confirmar.
- Horário: candidato Solar Clock Square Bold Duotone; atribuição à coleção Solar/480 Design condicionada à confirmação individual.
- Golden Line: produção do grupo no Figma e reprodução no HTML, conforme declaração do PO.
- Poster separado Nossa Proposta: PO declara extração do vídeo Nossa Proposta (Pexels 5488025, Bonus Studio). Registro anterior da foto 5488051 permanece como evidência conflitante, não como origem confirmada. Correspondência técnica pendente.
- PDFs: tamanhos e SHA-256 atualizados conforme terminal do PO; revisão de conteúdo incorporado pendente.
- A licença geral não comprova a origem individual. Publicação condicionada à auditoria restante; não constitui parecer jurídico.
