# Roteiro do projeto

## Encerramento — estado vigente (23/12/2026)

- Sprint 17.3: homologada no escopo acadêmico; 77/77 testes locais registrados.
- Sprint 18: dispensada por decisão do PO, não homologada.
- Publicação do front-end e sincronização das branches realizadas; commit funcional de referência: `0d93b1f`.
- Migração para Figma pessoal homologada pelo PO após 11 verificações.
- Próxima etapa: finalizar a revisão documental, confirmar acesso ao protótipo pelo link, conferir o backup externo atualizado e obter a homologação administrativa do PO. Limpeza local apenas após confirmação de recuperação.

O [registro de entrega](ENTREGA-FINAL.md#estado-da-entrega--23122026) consolida os estados, créditos e limites atuais. As etapas anteriores permanecem como histórico; não há nova sprint funcional em execução.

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

Em 16/12/2026, o PO Guilherme Dourado Nascimento consolidou a declaração de autoria e autorização pública do grupo para logos, selos Signature, ícones institucionais, materiais gerados por IA e os três PDFs, preservadas as condições dos ativos incorporados. O inventário registrava 72 recursos presentes, cinco documentos OFL e um registro histórico ausente. Permanecem pendentes somente associações e correspondências de fotografias e vídeos externos listadas em `docs/IMAGE-CREDITS.md` e `docs/MATRIZ-DIREITOS-17.md`; nenhuma alteração funcional ou de ativo foi realizada.

O inventário contabiliza 11 pendências: dez recursos externos listados individualmente e o 11º recurso, `assets/images/restaurant/nossa-proposta-video-poster.webp`, poster efetivamente usado pelo vídeo de Nossa Proposta, cuja origem não foi comprovada. O PO confirmou a correspondência declaratória de `nossa-proposta.mp4` com o Pexels 5488025, sem substituir a comprovação técnica independente ou resolver as condições de publicação.

Integração autorizada do Golden Petit Gâteau em 16/12/2026: arquivo gerado pelo ChatGPT e homologado visualmente pelo PO, instalado em `assets/images/desserts/golden-petit-gateau.webp` sem alteração de referências, layout ou comportamento. WebP, 1536 × 1024, 441.314 bytes, SHA-256 `645652584e7b8170687d75eb5e4a37ac5ce7751a99dc06e35aae24aa7ce30eaf`. As fontes de sete imagens, três vídeos e quatro posters foram consolidadas como declarações do PO, mantendo ressalvas de verificação independente. A Sprint 17.3 permanece aguardando homologação final.

## Sprint 17.2 — acabamento e encerramento acadêmico — 13/12/2026

O Product Owner homologou os refinamentos visuais e funcionais no escopo acadêmico e autorizou a instalação do README definitivo e das seis capturas oficiais. Foram instalados o favicon derivado da marca circular V2, a correção responsiva de Golden Reflection, a padronização visual da G2P Order Bag e o rótulo CARDÁPIO no Header. As suítes registraram 28/28, 11/11 e 23/23; o cenário de duas configurações de Double Smash registrou R$ 93,90; 92 verificações de links e oito larguras responsivas foram verificadas em estados selecionados. A versão funcional congelada na tag `v2.0.0-academic-final` permanece preservada; os refinamentos da Sprint 17.2 foram versionados na tag `v2.0.1-academic` e enviados à develop. Integração à main e novas operações de publicação dependem de autorização específica.

## Registro histórico após homologação — 08/12/2026

A versão web `v2.0.0-academic-final` (commit `b456a3477448d12d11a59b245aaa953ab10e9b85`) foi homologada e congelada para entrega acadêmica privada. As entradas seguintes preservam o estado histórico de cada etapa.

- Sprints 01–08.2: encerramento acadêmico da V1. Sprints 09, 10, 11, 12 e 13: homologadas com ressalvas.
- Sprint 14: homologada com ressalvas para entrega acadêmica; 7/7 critérios manuais validados: abertura do Classique, retirada de alface e inclusão de bacon, quantidade dois, inclusão na sacola, edição com retirada de bacon, persistência após recarga e navegação Home/Cardápio, e finalização demonstrativa.
- Sprint 15: homologada sem ressalvas para o escopo web acadêmico; 8/8 critérios manuais validados: Header e navegação, Hero e Nossa Inspiração, Favoritos, Nosso Espaço, Footer, Cardápio Digital, Cervejas e Milkshakes e Mobile.
- Sprint 15.2: preservada a homologação web original com ressalvas. Sprint 15.3: homologada após aprovação visual e validação presencial.
- Sprints 16 e 17: homologadas sem ressalvas para entrega acadêmica privada. Sprint 18: próxima etapa, ainda não homologada.

A navegação por links foi considerada rápida pelo PO e aceita; eventual refinamento é melhoria futura opcional. Permanecem sincronização futura do Figma, verificações complementares em dispositivos físicos e leitores de tela, condições de terceiros sem comprovação independente e ausência de autorização de publicação pública. A homologação acadêmica não certifica produção comercial nem acessibilidade integral.

## Sprint 17.2 — documentos legais — homologação parcial — 13/12/2026

O Product Owner homologou sem ressalvas, no escopo acadêmico, a terceira proposta da Política de Privacidade e dos Termos de Uso e autorizou sua substituição local nos caminhos oficiais. Os documentos preservam a marca circular V2, Playfair Display, Inter, composição A4 de uma página, texto selecionável, fundo off-white, divisores dourados e rodapé. O conteúdo atualizado registra o uso efetivo de `localStorage`, persistência da sacola, produtos, quantidades, adicionais, personalizações e observações, além da ausência de backend próprio, pagamentos e pedidos reais, hospedagem pelo GitHub Pages e dependência de políticas de serviços externos.

O `cardapio-g2p.pdf` não foi alterado. O PO confirmou a correspondência do link institucional Pexels 5488025 com o vídeo utilizado em Nossa Proposta; essa confirmação de origem/correspondência não comprova, por si só, permissões de publicação pública. Não houve exclusão de arquivos. As 15 capturas locais de auditoria foram preservadas. Esta entrada registra a homologação dos dois documentos legais, não a homologação integral da Sprint 17.2; direitos de publicação pública, testes físicos e demais pendências permanecem condicionados às evidências e decisões correspondentes.

## Entrega V2 acadêmica privada — preparação final

O PO confirmou em 08/12/2026 identidade, selos, vídeos, fotografias e PDFs para a entrega privada e declarou os logos e selos criações do grupo no Figma. O registro não é comprovação independente de licença de terceiros nem autorização de publicação pública. A cópia isolada de 144 arquivos passou as 62 verificações e testes de HTTP e responsividade em cenários selecionados. A Sprint 15.2 permanece homologada na web com ressalvas; a 15.3 e demais sprints ainda não homologadas permanecem nesse estado. Sincronização do Figma e validação em dispositivos físicos continuam pendentes.

## Preparação técnica V2 para compartilhamento privado

Regressão por HTTP em Chrome: 62 verificações das suítes passaram; Home e Cardápio em oito larguras, personalização, sacola, persistência entre abas, vídeos e carrosséis em cenários selecionados, links locais e subdiretório simulado verificados. Ajustados scripts de auditoria que poderiam interagir antes da inicialização do Smart Order Button. O envio privado permanece condicionado à seleção revisada, backup verificado e autorização de commit e push. Direitos e publicação pública, verificações em dispositivos reais e sincronização futura do Figma continuam pendentes; nenhuma sprint foi homologada nesta etapa.

## Sprint 15.3 — registro anterior à homologação

Espaçamento editorial de Cervejas e Milkshakes ajustado localmente. Chrome por HTTP: em 320 e 390 px, título/subtítulo de 40 para 32 px e subtítulo/caixa do produto de 16 para 24 px; em 768, 1440 e 1920 px, de 40 para 48 px e de 16 para 32 px, respectivamente. Cervejas segue o mesmo espaço até a caixa do primeiro item. No desktop, o alinhamento superior da imagem contida elimina o vazio acima da foto sem alterar a moldura ou o enquadramento. Sem overflow medido; capturas preservadas no backup de auditoria, fora do pacote. A validação presencial e homologação da Sprint 15.3 estão pendentes.

## Sprint 15.2 — homologada na web com ressalvas

Smart Order Button integrado aos dois Headers; sacola anterior independente removida, sem alteração dos demais CTAs. Chrome headless por HTTP: suítes 28/28, 11/11 e 23/23; oito larguras nas duas páginas sem overflow medido nos estados testados; contador 123 sem deslocamento da navegação; toque simulado, teclado, hover, movimento reduzido e sincronização entre abas verificados em cenários selecionados. Capturas preservadas no backup de auditoria, fora do pacote. Homologação web concedida pelo PO em 08/12/2026, com ressalvas de sincronização do Figma e verificações em dispositivos físicos pendentes.

## Retomada — Sprint 17.1 e preparação da Sprint 18

- Em 08/12/2026, conferidos `develop`, a tag local `v1.0.0-academic` e a cobertura dos 154 caminhos rastreados ou não rastreados pela classificação. Duas exclusões anteriores continuam pendentes de revisão; nenhuma foi executada nesta retomada.
- A preparação de versionamento, integração futura, backup e recuperação e a matriz de direitos já estavam documentadas. Backup externo, revisão final dos arquivos e operações Git continuam dependentes de decisão e autorização específicas.
- Entrega final, roteiro de 5 a 7 minutos e checklist manual estão disponíveis. A direção visual geral foi aprovada pelo PO por vídeo; isso não substitui auditoria presencial nem homologa as sprints. Preservar Category Navigator, identidade, botões Personalizar Pedido, footer cocoa e composição dos painéis.
- Na auditoria presencial, registrar separadamente refinamentos estéticos observados, sem reformulação estrutural; verificar os fluxos e dispositivos do checklist. Nenhuma falha crítica nova foi comprovada nesta revisão documental.
- Publicação e divulgação da gravação permanecem bloqueadas por direitos e autorizações pendentes. Sprints 14–18 não foram homologadas nesta retomada.

## Sprint 14.1 — motor em validação

- Sprint 13 homologada com ressalvas pelo PO em 08/12/2026 às 02h00; pendências transferidas às Sprints 15 e 16. Sprint 14.1 autorizada, ainda não homologada.
- Motor independente em `js/personalization.js`; testes nativos em `tests/personalization.html`. A matriz conservadora requer validação comercial individual antes da interface e da sacola.

## Sprint 13 — encerramento técnico em andamento

- RN01–RN25 e compatibilidade individual documentadas; matriz de opções por produto reservada à Sprint 14. Inventário atualizado com o SVG horizontal derivado.
- Auditoria comercial por produto e validação funcional final permanecem pendentes; não há homologação da Sprint 13.

## Sprint 13 — verificação complementar

- Chrome headless: em 320, 360, 390, 430, 768, 1024, 1440 e 1920 px, o DOM apresentou 40 produtos e nove categorias, sem overflow horizontal medido ou imagens concluídas com erro. Isso não substitui testes interativos ou inspeção visual.
- Sprints 14–16: implementação de personalização e sacola; regressão e validação visual; revisão de autoria e licenças, respectivamente. Sprint 13 permanece não homologada.

## Sprint 13 — implementação inicial

- Sprint 12 homologada com ressalvas pelo PO em 07/12/2026 às 21h44. Sprint 13 em implementação, sem homologação.
- Catálogo central `js/catalog.js`: 40 registros, nove categorias e preços em centavos. Cardápio web inicial em `cardapio.html`; correspondências fotográficas e fidelidade visual ao Figma aguardam validação.
- Sprint 14: personalização, sacola e regras comerciais. Sprint 15: regressão e sincronização visual. Sprint 16: revisão documental e autoria.

## Sprint 12 — auditoria e preparação do Cardápio Digital

- Sprint 11 homologada pelo PO em 07/12/2026 após aprovação manual de 9/9 critérios; pendências complementares de sincronização do Figma e QA transferidas para a Sprint 15.
- Sprint 12 autorizada para auditoria de ativos e preparação técnica; o Cardápio Digital existente no Figma é a referência visual oficial, sem redesenho independente. Catálogo oficial informado pelo PO: 40 registros comerciais em nove categorias.
- A implementação do `cardapio.html` pertence à Sprint 13 e depende de validação do PO; Sprint 12 ainda não homologada.

## Sprint 10.7 — organização de ativos e documentação

- Sprints 10.3 a 10.6 homologadas explicitamente pelo PO em 07/12/2026 quanto à implementação e validação visual, incluindo a máscara Golden Flow.
- Ativos definitivos preservados: `logo-header-circular.webp`, `logo-header-circular-mask.png`, `logo-footer.png`, `logo-footer.webp` e Signature Steam.
- Ativos horizontais e experimentais descontinuados após cópia para backup externo da Sprint 10.7.
- Sincronização definitiva do Figma em andamento sob responsabilidade do ChatGPT.
- Sprint 10.7 homologada com ressalvas pelo PO em 07/12/2026. Sincronização funcional do protótipo Figma, inspeção visual final e testes complementares foram transferidos para a Sprint 15.

## Sprint 11 — implementação em validação

- Golden Lift aplicado às fotografias de ingredientes e Favoritos; COMO CHEGAR usa o destino demonstrativo do Footer; Gran Finale atualizado para `Non Dvcor, Dvco`.
- A sincronização dessas alterações no Figma permanece pendente. Sprint 11 ainda não homologada.

## G2P 2.0 — Sprint 09 encerrada com ressalvas

- Sprint 09.1 (auditoria) e Sprint 09.2 (estabilidade técnica) homologadas com ressalvas pelo PO em 07/12/2026.
- Evidências registradas: carregamento HTTP local e em subdiretório; execução no Chrome headless; isolamento de falhas de importação e inicialização; reprodução dos três vídeos; autoplay, pausa, retomada e movimento reduzido de Favoritos nas condições testadas; conteúdo editorial, imagens, posters e navegação básica presentes sem JavaScript.
- A causa original do incidente ocorrido na faculdade não foi confirmada.
- Sprint 10 — Identidade visual e Header: iniciada exclusivamente em fase de auditoria.
- Sprints futuras, sem homologação:
  - Sprint 11 — Refinamentos da Home e Golden Lift.
  - Sprint 12 — Design do cardápio web.
  - Sprint 13 — Implementação do cardápio.
  - Sprint 14 — G2P Order Bag.
  - Sprint 15 — Integração e Quality Assurance.
  - Sprint 16 — Documentação e autoria.
  - Sprint 17 — GitHub e publicação.
  - Sprint 18 — Gravação final.
- Transferências aprovadas para a Sprint 15: medição precisa dos 4.000 ms de Favoritos; navegação funcional e validação mobile sem JavaScript; regressão nas oito larguras; compatibilidade entre navegadores; auditoria de codecs e metadados; acessibilidade completa.
- Transferência aprovada para a Sprint 17: validação na hospedagem definitiva.

## Versão acadêmica v1.0.0-academic — 02/12/2026

As Sprints 01 a 08.2 estão concluídas operacionalmente para a entrega acadêmica; a Sprint 08.2 recebeu homologação expressa do PO após validação manual. Este marco congela a Home responsiva para demonstração, sem caracterizar aprovação de produção ou publicação.

Permanecem abertas a auditoria técnica integral em navegadores e dispositivos reais, a validação automatizada headless (indisponível no ambiente), a regularização de direitos de mídia e qualquer decisão de publicação. O histórico abaixo é preservado como registro das pendências e decisões anteriores.

## Consolidação local — Sprint 08

### Complemento 08.1

P02-01/P08-01/P08-02: Header ampliado com progressão responsiva; validação visual pendente. P04-01/P08-03: caixas de introdução e ingredientes ajustadas; validação visual pendente. P04-02/P08-06: poster fornecido pelo PO integrado e inventariado, recursos verificados; comportamento real pendente. P08-04: respiro desktop de 80 px aplicado. P08-05: mapa/endereço no mesmo eixo. P08-07: repouso muted e destaque dourado preservados; fundo do vídeo permanece impedimento visual. P08-08: identidade compartilhada dos controles implementada, incluindo controle institucional mínimo. P08-09: QA real das larguras, interações e dispositivos pendente. P08-10: documentação reconciliada incrementalmente; direitos preservados.

P04-03 e P05-01 a P05-05 permanecem sujeitos a homologação visual e funcional. O estado implementado não implica aprovação dos testes em navegador. A diferença do fundo Signature Steam não recebeu tratamento sem evidência visual.

Sprints 01, tipografia, 02, 02.1, 02.3, 03 e Header centralizado homologados pelo PO no histórico. Sprint 02.2 foi um experimento sucedido pela 02.3. Sprint 04 homologada com ressalvas; Sprint 05 implementada com pendências; Sprint 06.1 homologada. Sprint 07 e Sprint 08 aguardam homologação final.

- P02-01: links desktop ajustados para 15 px; validar composição.
- P04-01: especificidade das margens da introdução corrigida; validar centralização. P04-02: poster institucional ainda pendente de extração com decodificador funcional. P04-03: revisão visual e animações pendentes.
- P05-01 a P05-05: proporções desktop, diálogo escuro e cancelamento de transições refinados; fidelidade, indicadores, fluidez e raios aguardam teste visual.
- Footer: contido nas colunas, ícones mobile centralizados, alfinete oficial incorporado, Gran Finale muted em repouso e dourado no destaque. Fundo do Signature Steam ainda exige análise de pixels em navegador.
- Testes reais nas nove larguras, zoom, teclado, reduced motion, falhas de mídia e overflow durante animações pendentes. Não houve nova tentativa headless.
- Direitos de mídia e publicação permanecem pendentes. Etapas históricas abaixo descrevem o protótipo, sem certificar a aplicação.

## Roteiro histórico

- [x] 01 Identidade visual
- [x] 02 Landing page desktop
- [x] 03 Cardápio digital
- [x] 04 Curadoria e descrições
- [x] 05 Interações
- [x] 06 Aprovação do cardápio
- [x] 07 Repositório privado e integração
- [x] 08 Estrutura do Design System
- [x] 09 Vinculação de tokens e revisão preliminar
- [ ] 10 Auditoria de mídias — validação técnica local concluída para 34 mídias; direitos pendentes
- [ ] 11 Briefing e documentação — inventário técnico CSV consolidado no repositório local; documentação de direitos pendente
- [x] 12 Adaptar cardápio para PDF
- [x] 13 Exportar e testar PDF
- [x] 14 Hospedar e integrar cardápio
- [x] 15 Versão mobile
- [x] 16 Validar protótipo responsivo
- [ ] 17 HTML
- [ ] 18 CSS
- [ ] 19 JavaScript
- [ ] 20 Testes e publicação

Mapa esquemático aprovado e incorporado ao pacote local.

Homologação do protótipo: 01/12/2026. Etapas 10 e 11 mantidas abertas até concluir a revisão de direitos e sua documentação. Revalidar links, mídias, acessibilidade e responsividade no navegador antes da publicação. Não publicar mídias com direitos não esclarecidos.

## Sprint 14.2.1 — refinamento em validação

Painel, controles, confirmação de restauração e botões de personalização implementados; sacola permanece para a Sprint 14.3. Testes headless locais: 28 do motor e 11 de interface passaram. Auditoria visual, cinco larguras solicitadas, teclado e toque reais, contraste, movimento reduzido e subdiretório HTTP permanecem pendentes. Sprint não homologada.

## Sprints 14.3 e 14.4 — implementação em validação

Sacola persistente e finalização demonstrativa implementadas, sem operação comercial. Testes headless: 28 do motor, 11 de Personalize e 22 verificações de sacola; smoke de carregamento em Home e Cardápio. Sprint 15 deve validar a finalização ponta a ponta, HTTP e subdiretório, abas reais, larguras efetivas, interação, acessibilidade e fidelidade visual. Sprint 14 não homologada.

## Sprint 15 — auditoria integrada em andamento

HTTP local, suítes repetidas, fluxos principais e medições de oito viewports executados; correções e limites em PERSONALIZACAO.md. A verificação visual exaustiva, regressão de mídia e navegação, acessibilidade, fotos e PDF permanecem abertas. Sprint 16 pode iniciar a revisão de direitos, sem tratar as Sprints 14 ou 15 como homologadas.

## Sprint 16 — auditoria e documentação em validação

Inventário e classificação dos 63 recursos atuais, confronto documental do catálogo e verificações complementares registrados em IMAGE-CREDITS.md e PERSONALIZACAO.md. Publicação permanece bloqueada por direitos e pendências de validação. Sprint 17 pode preparar a proposta de versionamento, condicionada à revisão dos arquivos e evidências pelo PO; sem homologação das Sprints 14–16 naquele momento histórico.

## Preparação da Sprint 17

A revisão local de status, tamanhos, arquivos não rastreados, evidências e riscos de publicação está em `PREPARACAO-SPRINT-17.md`. A busca limitada de padrões de credenciais não substitui revisão de segredos. Publicação permanece bloqueada pelas pendências de direitos e validação, e exige autorização específica.

## Sprint 17.3 — integração local consolidada

O Footer Premium Compact homologado pelo PO foi integrado localmente em `index.html`, `cardapio.html` e `css/styles.css`. Foram instalados os PDFs revisados de Política de Privacidade e Cardápio Digital após conferência dos hashes fornecidos; Termos de Uso e o Golden Petit Gâteau homologado foram preservados. A ressalva aceita do Google Maps mobile, a pendência de direitos dos quatro ícones sociais e a sincronização futura com o Figma permanecem vigentes. A Sprint 17.3 foi homologada tecnicamente pelo PO no escopo acadêmico, com ressalvas documentadas; não há autorização de publicação pública.

### Homologação técnica final — 16/12/2026

O Product Owner homologou tecnicamente a integração local da Sprint 17.3 no escopo acadêmico, com os dez itens do checklist aprovados: Home; Cardápio Digital; Footer Premium Compact; Golden Petit Gâteau no Cardápio e Personalize; G2P Personalize; G2P Order Bag; Cardápio PDF; Política de Privacidade; Termos de Uso; e navegação/composição mobile. A homologação não autoriza publicação pública e preserva as ressalvas documentadas. A sincronização definitiva do Figma é a próxima frente, condicionada a nova autorização.

## Consolidação final da Sprint 17.3 — 18/12/2026

O PO autorizou a correção de fluxos dos Favoritos, integração da escolha rápida, ajustes pontuais de espaçamento e preparação da entrega. A Sprint 18 (gravação final) foi dispensada pelo PO, sem homologação fictícia. A consolidação segue em validação: ver [relatório](RELATORIO-CONSOLIDACAO-FINAL.md). Publicação depende de homologação do comportamento real e liberação de direitos; nenhum commit, merge ou deploy foi realizado nesta etapa.

## Consolidação de encerramento — ícones e mídias (22/12/2026)

Registro histórico da etapa de 22/12/2026; consulte o estado vigente de encerramento acima. Opção B (pictogramas genéricos) homologada no HTML desktop e mobile. Ícones de localização e horário homologados pelo PO em 320, 360, 390, 430 e 1440 px; CSS salvo conferido. Figma Mobile atualizado e aprovado visualmente; reconferência do componente desktop pendente. Nenhum commit, merge ou deploy confirmado nesta etapa.
