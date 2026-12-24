# G2P Burger & Co. — Design Handoff

## Referência vigente — Figma pessoal (23/12/2026)

[Design no Figma pessoal](https://www.figma.com/design/daplmSY2ZiGAk3pmKZZ5b9/) · [Protótipo desktop](https://www.figma.com/proto/daplmSY2ZiGAk3pmKZZ5b9/?node-id=3153-1500&starting-point-node-id=3153%3A1500) · [Demonstração web](https://gdgui.github.io/g2p-burger-co/)

O PO duplicou o projeto para a conta pessoal, preservando a estrutura e as interações. A primeira recuperação por importação de .fig não preservou todos os vídeos e animações; a duplicação posterior foi homologada pelo PO em todos os 11 itens conferidos. O link pessoal é a referência para apresentação e navegação pelos guias e fluxos desktop/mobile. O acesso anônimo ainda requer conferência independente.

Os links, IDs, medidas e variantes do arquivo estudantil permanecem abaixo como evidência histórica de implementação. Não são o ponto de partida vigente para apresentação. Não se presume correspondência geométrica integral de todos os componentes da cópia.

Nenhuma alteração funcional ou visual está incluída nesta revisão de documentação. Créditos dos ativos: [complemento de encerramento](CREDITOS-ENCERRAMENTO.md).

## Histórico — pictogramas de contato (21/12/2026)

Por autorização do PO, a versão corrente de Home e Cardápio Digital (desktop e mobile) substitui os três logotipos de terceiros por pictogramas genéricos de galeria, comunidade e mensagem, gerados para o projeto com Figma AI e refinados com auxílio do ChatGPT. Os SVGs locais usam traço dourado #E0A96D, 24 × 24 px e rótulos explícitos (Instagram, Facebook e WhatsApp). Os nomes identificam apenas canais demonstrativos: não há perfis verificados, links comerciais, vínculo ou endosso. Não se reivindica exclusividade autoral dos pictogramas. A substituição não altera as demais restrições de mídia e publicação. Opção B homologada visualmente pelo PO no HTML desktop e mobile; a publicação ainda estava pendente naquela etapa. Registros anteriores sobre os logotipos descrevem estados históricos, não a composição atual.

## Histórico do ajuste de escopo — 21/12/2026

A seção ACOMPANHE A G2P passa a apresentar somente Instagram, Facebook e WhatsApp, com contatos demonstrativos e sem destinos externos. O quarto canal e seu SVG foram retirados da versão corrente por decisão do PO. Naquele momento, a remoção não liberava os direitos dos três ícones restantes nem dos demais ativos. A homologação do ajuste e a publicação ainda estavam pendentes naquela etapa.

## Consolidação final — registro histórico

A Sprint 17.3 foi homologada pelo PO no escopo acadêmico, incluindo a escolha rápida e os fluxos de personalização e sacola. A Sprint 18 (gravação) foi dispensada, não homologada. As quatro suítes executadas pelo PO em Chrome via Live Server local passaram 77/77 testes, sem falhas: motor 28, Personalize UI 11, Order Bag 23 e escolha rápida 15. Não se trata de nova execução E2E completa nem de certificação de acessibilidade. Os registros anteriores descrevem o estado de suas respectivas etapas.

O Figma foi organizado em oito páginas numeradas, com sete novos guias e índice inicial atualizado. Foram substituídas 24 instâncias sociais nas telas e modelos ativos e oito no arquivo histórico por SVGs locais; o PO aprovou visualmente as telas oficiais. As oito substituições históricas tiveram validação estrutural; inspeção visual final pendente. A exportação .fig, a revisão de direitos, a validação de hospedagem e a publicação definitiva permanecem pendentes. Não há novo commit, push ou deploy desta consolidação.

---

## Estado histórico — 16/12/2026

A referência homologada da implementação web é `v2.0.1-academic` (commit `7283beb2eca9bb134e137f63ea4761130df1891b`), enviada à branch `develop` em 13/12/2026. A Sprint 17.3 está em revisão editorial; não implica nova homologação, integração à main ou autorização de divulgação pública. O Figma permanece referência de design. A comparação visual exaustiva com a versão atual ainda não foi realizada.

## Estado da entrega web — 08/12/2026

A V2 web foi homologada e congelada na tag `v2.0.0-academic-final`. A sincronização futura do Figma permanece pendente e não altera a homologação acadêmica web. Os registros abaixo preservam o histórico de cada etapa; a Sprint 15.2 mantém suas ressalvas originais e a 15.3 foi homologada após validação presencial.

## Sprint 15.2 — Smart Order Button

Alternativa B aprovada pelo PO e implementada na Home e no Cardápio: sacola integrada ao PEDIR AGORA desktop e botão compacto dourado antes do menu em larguras menores. A implementação foi homologada na web com as ressalvas originais; o Figma não foi alterado e a sincronização visual permanece pendente. Especificações em [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

## Regras comerciais homologadas — preparação da Sprint 14

Compatibilidade individual homologada: cada produto deve oferecer exclusivamente ingredientes, adicionais, substituições e preferências coerentes com sua composição. A associação detalhada de opções por produto ainda requer definição; a sacola e a personalização não foram implementadas nesta etapa.

- RN01 — Preservar o preço original do produto.
- RN02 — Remoções não geram descontos.
- RN03 — Adicionais possuem cobrança individual.
- RN04 — Preservar ingredientes essenciais.
- RN05 — Personalização específica por produto.
- RN06 — Permitir observações e quantidades.
- RN07 — Calcular subtotal automaticamente.
- RN08 — Permitir edição e exclusão na sacola.
- RN09 — Separar produtos com personalizações diferentes.
- RN10 — Persistir pedidos via localStorage.
- RN11 — Compartilhar a sacola entre Home e Cardápio.
- RN12 — Finalização demonstrativa, sem pagamento real.
- RN13 — Cada adicional possui contador independente de 0 a 4.
- RN14 — O limite aplica-se por adicional e por unidade do produto, admitindo limites específicos por ingrediente.
- RN15 — O preço do adicional é multiplicado pela quantidade selecionada.
- RN16 — A quantidade do produto multiplica o valor completo da personalização.
- RN17 — Configurações idênticas podem ser agrupadas na sacola.
- RN18 — Os adicionais podem ser editados após a inclusão na sacola.
- RN19 — O sistema valida quantidades, compatibilidade e preços antes de salvar o pedido.
- RN20 — Permitir restaurar a configuração original de qualquer produto.
- RN21 — Solicitar confirmação antes da restauração.
- RN22 — Preservar os demais produtos da sacola durante a restauração individual.
- RN23 — Permitir esvaziar completamente a sacola mediante confirmação.
- RN24 — Desabilitar a restauração quando o produto já estiver na configuração original.
- RN25 — Atualizar automaticamente subtotais, contador e persistência após confirmar alterações na sacola.

Adicionais em centavos: blend bovino 1200; cheddar 400; brie 700; bacon 500; cebola crispy 300; molho especial 590; cogumelos 500; sorvete 600; calda 300; frutas 400. As regras aguardam implementação na Sprint 14.

## Sprint 13 — cardápio web inicial

O catálogo central está em `js/catalog.js` e a página inicial em `cardapio.html`. A composição é provisória e não foi comparada ao cardápio do Figma. Fotografias são correspondências nominais sujeitas a validação. A Sprint 12 foi homologada com ressalvas; a Sprint 13 aguarda validação do PO.

## Atualização da identidade circular — Sprint 10.7

A marca circular V2 foi aprovada e sincronizada localmente em `assets/images/brand/logo-header-circular.webp`. O Golden Flow web usa a máscara raster `assets/images/brand/logo-header-circular-mask.png`, derivada diretamente da marca, com gradiente cônico, movimento horário linear contínuo e duração de 6 segundos. A marca permanece estática durante o reflexo; fallback e movimento reduzido preservam a apresentação sem animação.

Dimensões implementadas: desktop 140 px para a marca e 160 px para o Header; mobile 110 px para a marca e 130 px de altura útil. A navegação desktop usa Playfair Display SemiBold em 20 px. A validação visual do PO aprovou oito itens nas onze larguras testadas. A sincronização definitiva do Figma está em andamento sob responsabilidade do ChatGPT; este documento não altera o Figma.

Os arquivos horizontais e experimentais anteriores foram descontinuados após backup externo da Sprint 10.7; referências históricas anteriores permanecem neste documento.

Status: v1.0 — referência de implementação incremental, decisões funcionais homologadas pelo responsável em 01/12/2026. Fonte: leitura direta do Figma e decisões registradas na conversa. A exclusão autorizada da camada residual 23:1057 ocorreu na revisão anterior. Esta versão não altera o Figma e não autoriza por si só a edição de código, versionamento ou publicação. Pendências de implementação e validação permanecem na seção 13.

## 1. Referências históricas do arquivo estudantil

- [Home desktop](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/?node-id=1-1511): 1440 × 4151 px.
- [Home mobile](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/?node-id=2618-49): 390 × 5244,5 px.
- [Design System](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/?node-id=2081-47).

As alturas são medidas do protótipo, não alturas fixas obrigatórias no CSS. A ordem visual desktop é determinada pelas coordenadas Y, não pela ordem das camadas.

## 2. Geometria das seções

| Seção | ID desktop | X/Y desktop | L × A desktop | ID mobile | X/Y mobile | L × A mobile |
|---|---|---|---|---|---|---|
| Header | 3:5 | 0/0 | 1440 × 90 | 2618:50 | 0/0 | 390 × 141 |
| Apresentação | 4:77 | 0/229 | 1440 × 470 | 2618:51 | 0/141 | 390 × 468 |
| Nossa Inspiração | 4:136 | 55/802 | 1329 × 1277 | 2618:52 | 12/609 | 366 × 2130 |
| Favoritos | 2153:65 | 0/2160 | 1450 × 803 | 2618:53 | 0/2787 | 390 × 727 |
| Experiência | 2193:17 | -14/3054,99 | 1463 × 678 | 2618:54 | 0/3562 | 390 × 644 |
| Footer | 2210:99 | 0/3831 | 1440 × 320 | 2618:55 | 0/4206 | 390 × 1038,5 |

Desktop: slogan separado (4:82), x421 y126, 598 × 43. Marca estática 2210:102, x75,85 y7,6, 198,9 × 74,8; Golden Flow 2769:77, x75 y6,75, 200,6 × 76,5. Mobile: navegação expansível 2618:267, inicialmente invisível, x0 y164, 390 × 224. Respiros de 48 px entre Inspiração/Favoritos e Favoritos/Nosso Espaço. Não copiar o transbordamento desktop para a página web. Não presumir que a margem de 20 px se aplica a todas as seções; a seção de inspiração tem frame externo com 12 px de margem.

## 3. Variáveis locais confirmadas

30 primitivas, 9 aliases semânticos e 1 variável booleana de protótipo (Menu aberto, false). Os nomes CSS abaixo são convenção proposta, não código implementado.

| Variável Figma | Valor | CSS proposto |
|---|---|---|
| color/charcoal | #1A1A1A | --color-charcoal |
| color/cocoa | #2B1D14 | --color-cocoa |
| color/gold-brass | #E0A96D | --color-gold-brass |
| color/burnt-red | #C84B31 | --color-burnt-red |
| color/off-white | #F9F6F0 | --color-off-white |
| color/graphite | #333333 | --color-graphite |
| color/gold-on-light | #79502E | --color-gold-on-light |
| color/muted-on-dark | #BEB8B0 | --color-muted-on-dark |
| color/divider-dark | #51463E | --color-divider-dark |

Espaçamentos: 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 24, 32, 40, 48, 64 px. Convenção `--spacing-N`.
Raios: 2, 5, 6, 8, 12, 26 px. Convenção `--radius-N`.

| Alias | Primitiva |
|---|---|
| surface/dark | charcoal |
| surface/warm | cocoa |
| surface/light | off-white |
| text/on-dark | off-white |
| text/on-light | graphite |
| accent/on-dark | gold-brass |
| accent/on-light | gold-on-light |
| text/secondary-dark | muted-on-dark |
| border/on-dark | divider-dark |

## 4. Estilos tipográficos locais

Valores de entrelinha AUTO são automáticos no Figma; não representam uma medida fixa confirmada. Tracking em porcentagem do tamanho da fonte. Os estilos não provam sua aplicação em cada camada; a inspeção por seção é obrigatória.

| Grupo | Estilo | Família | Peso/estilo | px | Entrelinha | Tracking |
|---|---|---|---|---:|---|---|
| Web | Heading XL | Playfair Display | 700 | 40 | auto | 0 |
| Web | Heading L | Playfair Display | 700 | 36 | auto | 0 |
| Web | Heading M | Playfair Display | 700 | 32 | auto | 0 |
| Web | Body L | Inter | 400 | 20 | auto | 0 |
| Web | Body M | Inter | 400 | 16 | auto | 0 |
| Web | Label | Inter | 600 | 15 | auto | 0 |
| Menu | Heading | Playfair Display | 700 | 34 | auto | 0 |
| Menu | Product L | Playfair Display | 700 | 20 | auto | 0 |
| Menu | Product M | Playfair Display | 700 | 18 | auto | 0 |
| Menu | Editorial | Playfair Display | itálico 400 | 17 | auto | 0 |
| Menu | Body | Inter | 400 | 13 | auto | 0 |
| Menu | Body L | Inter | 400 | 14 | auto | 0 |
| Menu | Price | Inter | 500 | 15 | auto | 0 |
| Menu | Caption | Inter | 400 | 11 | auto | 0 |
| Mobile | Editorial | Playfair Display | 600 | 15 | auto | 0 |
| Mobile | Editorial | Playfair Display | 600 | 16 | auto | 0 |
| Mobile | Editorial | Playfair | 700 | 32 | 115% | 0 |
| Mobile | Rótulo | Inter | 600 | 13 | 150% | 0 |
| Mobile | Editorial | Playfair Display | 600 | 32 | 120% | 0 |
| Mobile | Texto | Open Sans | 400, largura 75% | 20 | 150% | 0 |
| Mobile | Editorial | Playfair Display | 600 | 30 | 120% | 0 |
| Mobile | Texto | Inter | 400 | 18 | 150% | 0 |
| Mobile | Rótulo | Inter | 600 | 16 | 150% | 0 |
| Mobile | Rótulo | Inter | 600 | 20 | 150% | 0 |
| Mobile | Texto | Inter | 400 | 15 | 150% | 0 |
| Mobile | Texto | Open Sans | 400 | 16 | 150% | 0 |
| Mobile | Rótulo | Inter | 600 | 13 | 150% | 2% |
| Mobile | Editorial | Playfair Display | 700 | 32 | 120% | 0 |
| Mobile | Texto | Inter | 400 | 16 | 150% | 0 |
| Mobile | Rótulo | Inter | 600 | 15 | 150% | 0 |
| Mobile | Rótulo | Inter | 600 | 14 | 150% | 1% |
| Mobile | Texto | Inter | 400 | 11 | auto | 0 |
| Mobile | Texto | Inter | 400 | 12 | 150% | -3% |
| Mobile | Editorial | Playfair Display | 700 | 30 | 120% | 2% |
| Mobile | Preço | Inter | 700 | 28 | 150% | 2% |
| Mobile | Editorial | Playfair Display | 700 | 28 | 140% | 2% |
| Mobile | Texto | Inter | 400 | 16 | 140% | 2% |
| Mobile | Rótulo | Inter | 600 | 15 | auto | 2% |

Há estilos mobile com nomes repetidos e métricas diferentes. Distinguir pelo valor e vínculo real; não unificar automaticamente. A assinatura Abhaya Libre e vários usos locais foram conferidos nas camadas (ver abaixo). Origem e licença dos arquivos de fonte pendentes.

## 5. Header e navegação

| Elemento | Desktop | Mobile |
|---|---|---|
| Fundo | #F9F6F0 | #F9F6F0 |
| Marca animada | 200,6 × 76,5; x75 y6,75 | 141,2 × 53,8; x19,4 y75,4 |
| Marca estática | 198,9 × 74,8 | 140 × 53 |
| Menu | Playfair Display 600 14 px; gap 40 px | Playfair Display 600 16 px; linhas 350 × 48, gap 4 |
| Botão | PEDIR AGORA, Inter 600 15 | Menu hambúrguer 44 × 44, x326 y80,5 |

Header mobile: padding Figma 76/20/12/20 (top/right/bottom/left), gap16. O topo de 76 px é uma referência de protótipo; na web adaptar à área segura real, sem duplicar a barra do navegador. Menu expansível inicialmente oculto, 390 × 224, padding lateral/inferior20, linhas O CARDÁPIO, NOSSA HISTÓRIA, UNIDADE, CONTATO. O acesso Cardápio separado (2618:57) está invisível; não renderizar. A camada residual 23:1057 foi excluída do Figma na revisão anterior; não transportar para G2P. Não alterar Figma sem autorização específica.

Reações verificadas: menu mobile alterna booleano Menu aberto e fecha ao selecionar destino. Header desktop e menu mobile: história 1800 ms, unidade 2500 ms, contato 2600 ms, ease-in-out. No protótipo, Cardápio abre PDF externo; no site, usar PDF local homologado na seção 18. CTA desktop deve navegar até Favoritos em 1800 ms, decisão homologada para a web. Proposta web: menu com aria-expanded, aria-controls, Escape, foco visível, transição suave, sem prender foco se não modal; abertura 400 ms e fechamento 350 ms conforme seção 14. Scroll com âncoras, compensação do header, cancelável pelo usuário e instantâneo em reduced motion.

Golden Flow: set 2720:120, quatro fases 2720:121/123/125/127; 50 ms de espera + 1450 ms de Smart Animate linear por fase, ciclo nominal 6 s. A implementação web atual usa a máscara raster circular aprovada em `assets/images/brand/logo-header-circular-mask.png`, com a marca estática `assets/images/brand/logo-header-circular.webp`; o reflexo fica limitado ao aro externo e há fallback estático com `prefers-reduced-motion`. A referência horizontal `logo-header.png` foi descontinuada na Sprint 10.7 e permanece somente como registro histórico no backup externo.

## 6. Hero

Slogan exato: **O PONTO ALTO DO SEU DIA.** Playfair (não Playfair Display), Bold 700, desktop 48 px, mobile 26 px, #1A1A1A. Desktop slogan x421 y126, vídeo frame y229, 1440 × 470, preenchimento CROP, camada 2068:48 (1443,8 × 765, x-1 y-294 relativo). Não esticar o vídeo. Mobile: fundo off-white, padding 24/20/64/20, gap20; slogan 350 × 30; vídeo 350 × 260 em x20 y74; botão dourado 350 × 50 em x20 y354, texto Inter 600 15 px charcoal, rola até favoritos em 1800 ms. Mídia hero-burger.mp4; VideoHash f40abe45c5f3937e103311cc22e020afc3ad0ab2 em ambas as telas. Recorte web deve ser comparado visualmente.

## 7. Nossa Inspiração

Desktop: frame 1329 × 1277, x55 y802. Mobile: frame 366 × 2130, x12 y609, conteúdo 350 px, x8 interno. Ordem: introdução, vídeo, bloco editorial, cuidado, ingredientes. Desktop vídeo à esquerda e editorial à direita; mobile empilhado.

| Texto exato | Desktop (fonte, peso, px) | Mobile (fonte, peso, px) |
|---|---|---|
| NOSSA INSPIRAÇÃO | Inter 600 13 | Inter 600 11 |
| A excelência começa na escolha. | Playfair Display 600 40 | Playfair Display 600 23 |
| Não é apenas sobre preparar hambúrgueres. É sobre valorizar cada ingrediente e transformar momentos simples em experiências memoráveis. | Open Sans Condensed 400 20 | Open Sans Condensed 400 18 |
| Nossa paixão está em cada detalhe. | Playfair Display 600 48 | Playfair Display 600 21 |
| Nossa proposta é valorizar cada ingrediente, cada preparo e cada detalhe para transformar uma refeição em um momento especial. | Inter 400 36 | Inter 400 16 |
| O ponto alto do seu dia começa aqui. | Inter 600 24 | Inter 600 16 |
| O cuidado está em cada detalhe. | Inter 600 24 | Inter 600 20 |
| Cada ingrediente tem uma história. | Inter 400 15 | Inter 400 15 |
| 1. O Blend / 2. O Pão / 3. Os Molhos | Inter 600 24 | Inter 600 20 |
| Descrições dos ingredientes | Open Sans 400 20 | Open Sans 400 16 |

Descrições na ordem: “Carne selecionada e preparada com cuidado para garantir sabor e suculência.”; “Pães especiais que complementam a textura e o sabor de cada hambúrguer.”; “Combinações de sabores que dão personalidade às nossas receitas.”

Desktop vídeo 380 × 543 (x54 y153 relativo); título editorial x490 y175, descrição x491 y293, 720 × 176, centrada. Frase ponto alto x615 y522; cuidado x477 y735; cada ingrediente x554 y789. Fotos 317 × 197 em x65/505/945, y835–836. Mobile vídeo 350 × 490 (y206), editorial y728 (217 px), cuidado/ingredientes y977 (73 px), cartões y1082/1426/1770, 350 × 312; fotos 350 × 218. Preservar respiro editorial; a distância de 96 px aprovada anteriormente deve ser conferida na composição real, não somada novamente ao layout. Não alterar sombreamento por iniciativa própria.

Mídias: nossa-inspiracao.mp4 (hash Figma 76a3da9310f5456f1471f2162326b23f44798cb4); imagens candidatas do inventário artisanal-beef.webp, brioche-buns.webp, house-sauce.webp, respectivamente hashes Figma 7cf8cf5f725a63fff798da58bf96331064cb4ae6, b153ee63ceceede908cce5cead8821f0053ef03c, df970642a11baa7252c2a8dafd92fab9bab6d540. Correspondência visual/arquivo convertido a conferir antes de implementar.

## 8. Favoritos da casa

Rótulo OS FAVORITOS DA CASA (Inter 600 13/11 desktop/mobile), título Feitos para despertar desejos. (Playfair Display 700 40/24), subtítulo Conheça algumas das nossas criações especiais. (Inter 400 20/15). Fundo charcoal, texto off-white, rótulos e preço gold-brass. Desktop foto 900 × 430, mobile 350 × 234, FILL no mobile. Desktop produto 36 px Playfair Display Bold, descrição 16 px Inter, preço 28 px Inter Bold. Botão + ADICIONAR 158 × 50 desktop, 350 × 50 mobile. Mobile conteúdo em coluna, gap12 nas variantes; fotos seguidas de rótulo, nome, descrição, preço, botão e indicadores. Indicadores desktop 19 px; mobile área de toque 44 × 44. Desktop referências 2153:65/81/97, mobile set 2618:140 (95/110/125).

| Rótulo | Nome | Preço | Descrição exata |
|---|---|---|---|
| 01 — CLÁSSICO DA CASA | Classique Burger | R$ 38,00 | Blend 180g, queijo derretido, alface fresca e molho especial da casa. |
| 02 — MAIS VENDIDO DA CASA | Double Smash Supremo | R$ 44,00 | Duplo blend 160g, queijo derretido, alface fresca, tomate, cebola roxa e molho especial cremoso no pão brioche. |
| 03 — FAVORITO DA CASA | Rustic Brie Burguer | R$ 42,00 | Blend 180g, queijo brie cremoso, bacon crocante, fatia de presunto/lombo, batata palha fina e maionese temperada no pão brioche. |

Grafia Burguer preservada; eventual revisão editorial exige autorização. Arquivos candidatos: classique-burger.webp, double-smash.webp, rustic-brie.webp; hashes Figma 76c59854f8bcf666da0593b718cfabd5a739e308, e057e8f4f8886937d933dbaefb62edb7b36f949a, da5e1a7a8620df4dc2e98ef630a3c20f93e4dbfc. Confirmar associação visual. Desktop troca via Move In 800 ms; mobile dots Dissolve 200 ms. Web: CSS Scroll Snap bidirecional, sincronizar dots, teclado, preservar rolagem vertical, sem autoplay nos favoritos. Não reproduzir navegação para frames separados como páginas novas. Adicionar abre confirmação demonstrativa, sem compra real: “Item adicionado!”, “Continue explorando os favoritos da casa.”, “CONTINUAR ESCOLHENDO”. Overlay desktop 540 × 300, mobile 350 × 213, dissolve 200 ms. Implementar diálogo acessível, foco retorna ao acionador.

## 9. Nosso Espaço

Rótulo NOSSO ESPAÇO (Inter 600 13/11), título Viva a experiência no local. (Playfair Display Bold 38/25), descrição Mais que um hambúrguer, um ambiente preparado para transformar sua refeição em um momento especial. (Inter 400 16 em ambos). Endereço Rua dos Gastrônomos, 1000 — Jardins; horário Terça a domingo, das 18h às 23h. (Inter 600 15). CTA COMO CHEGAR (Inter 600 15), desktop 171 × 50, mobile 350 × 50. Endereço fictício, mapa ilustrativo, não afirmar existência real.

Desktop galeria 600 × 420, x93 y99 relativo; informações x760 y136, 516 × 407. Mobile padding20 lateral; introdução y24, galeria y191 350 × 245, endereço y460, CTA y546. Respiro de 48 px antes da seção mobile; não acrescentar respiro extra antes do footer. Galeria: Ambiente1, Ambiente2, Ambiente3, Prato1, Prato2, Prato3, Prato4; espera 5 s por variante, desktop Smart Animate 3 s inicial e 4 s demais, mobile dissolve 600 ms. Web deve oferecer pausa e navegação acessível; reduced motion sem autoplay. Hashes na ordem: 8a491c7b51fe35dfb9129fea496a8eb56b45c6c2, 6824d7284ffb5dc8052219f5ce27f121932dfe6d, 85708914aa0000221e68899ddcc5b6c97a9bdb19, 04421be256466008348d79c84513cf2b4f7ae2b4, 61f1c9f2c2b619c820991cd5067dd2cf4418ccbd, 3019cefe51f0b79b04f579345b29233cc5f28659, f7b6cb8862134bbcb8d663e42581a1ff38ecc86c. Três ambientes e quatro combos disponíveis em assets/images/restaurant; associação e recortes precisam ser conferidos visualmente. Não copiar reação residual sem destino da variante desktop.

## 10. Footer, Signature Steam e Gran Finale

Desktop footer 1440 × 320; marca animada x30,5 y5, 230 × 249,17; Explore x428 y26, links 190 × 44; redes x749 y89, ícones 32 × 32; mapa x1110 y16, 306 × 188; linha divisória y259; copyright x34 y276; assinatura x630 y274, 180 × 36; links legais x1155 y276. Mobile footer 390 × 1038,5; vídeo x90 y32 210 × 227,5; divisórias x20, largura350 altura1, y275,5/429,5/882,5; Explore y292,5 (350 × 121), redes y446,5 (350 × 141), localização y603,5 (350 × 263), legais y899,5 (350 × 107). Links Explore em duas colunas de 171 × 44. Privacidade 165 × 44 e Termos 110 × 44 lado a lado; assinatura centralizada abaixo. Marca estática é alternativa, não exibir junto ao vídeo. Mapa local assets/images/restaurant/location-map.svg. Textos: EXPLORE; ACOMPANHE A G2P; Localização ilustrativa · Projeto acadêmico; Rua dos Gastrônomos, 1000 — Jardins; Ver no Google Maps ↗ (mobile); © 2026 G2P Burger & Co. Todos os direitos reservados. Redes sociais: apresentação demonstrativa, sem destinos externos, conforme homologação. Não inventar perfis ou números; não simular links funcionais.

Signature Steam: assets/videos/signature-steam.mp4, V6 Master, 2160 × 2340, 7 s, 25 FPS, H.264, 4.235.252 bytes; SHA-1 26065577f2c631a796814267b913dc793e748ee2 coincide com VideoHash das camadas 2766:409/410; SHA-256 70eebb9b8c25910b2ef0581eb92410f563d26b620b71cd0f16afc18c786fdc16 (relatório Codex). Preservar vídeo sem filtros, loop mudo, carregamento próximo ao rodapé, fallback logo-footer.png, reduced motion estático. Não criar fumaça alternativa.

Gran Finale: instâncias 2774:185 desktop e 2774:203 mobile, 180 × 36. Texto Non Ducor, Duco, Abhaya Libre Regular 16 px; bandeira vetorial simplificada 30 × 20, opacidade normal 48% confirmada no master mobile 2791:466, estado destacado 100%, texto #E0A96D. Desktop hover 300 ms ease-in-out; mobile toque Golden Pulse 300 ms, espera 2 s, retorno 300 ms. Teclado e foco equivalentes; sem navegação externa. Vetor exportado diretamente do Figma: bandeira-sp-g2p.svg (representação simplificada, não oficial); não substituir por emoji.

## 11. Links do protótipo e destinos web

- Cardápio: https://drive.google.com/file/d/14YINYV85osWkykUySF9eu2IWzNBHL9ql/view?usp=sharing
- Privacidade: https://drive.google.com/file/d/1BGM1Oea1L5Yv8ft3SvpbSqCLYPjImPZv/view?usp=sharing
- Termos: https://drive.google.com/file/d/14Hi6_PIkUA7LxcXymABz4fPKoHwJywP3/view?usp=sharing
- Maps: https://www.google.com/maps/search/?api=1&query=Rua%20dos%20Gastr%C3%B4nomos%2C%201000%20-%20Jardins%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%20Brasil
- Destinos web homologados (substituem os três links Drive acima): `assets/documents/cardapio-g2p.pdf`, `assets/documents/politica-de-privacidade-g2p.pdf`, `assets/documents/termos-de-uso-g2p.pdf`. Verificar caminhos no ambiente local antes de implementar.
- Footer desktop história/unidade/contato: scroll 1 s (contato aponta para ACOMPANHE A G2P). Mobile 1,8/2,5/2,6 s, contato aponta para bloco de redes. Não confundir com tempos do header desktop.

## 12. Arquitetura e critérios de aceitação (propostas web)

Home única, index.html, css/tokens.css, css/styles.css, js/main.js, navigation.js, carousel.js, menu.js, motion.js. Sem frameworks ou dependências. Mobile First; breakpoints intermediários propostos após inspeção visual, não inferidos como valores do Figma. Estrutura semântica header/nav/main/sections/footer; não criar CTA final independente que não existe nas telas atuais. Vídeos autoplay/muted/loop/playsinline com tentativa play() tratada e fallback; teste headless local anterior não garante autoplay em mobile. Pausar fora da área visível quando apropriado. Respeitar prefers-reduced-motion, teclado, foco, contraste, pausa de animações contínuas. Golden Reflection, revelações editorial/fotográfica, Golden Touch e linha desenhada: parâmetros e alvos documentados na seção 14; não improvisar valores fora das faixas homologadas.

Sequência: fundamentos e tokens; header; hero; inspiração; favoritos; espaço; footer; Gran Finale; integração e QA. Para cada seção, comparar 390 e 1440 px com referência oficial, testar 320/375/402/768/1024 como larguras propostas, ausência de overflow, textos/links, foco e reduced motion; reportar alterações e testes, aguardar aprovação. Não criar cardapio.html nesta fase. Não modificar ativos, Figma, GitHub, fazer commit/push/deploy ou instalar dependências sem autorização. Direitos de publicação pendentes. O arquivo é a referência documental v1.0; cada etapa exige autorização específica.

## 13. Pendências de implementação e validação

- Testar fidelidade visual do Golden Flow contínuo e Gran Finale no navegador; conferir fontes/arquivos/licenças. Geometria, gradiente e SVG extraídos nesta revisão.
- Medidas, cores, sombras, raios, recortes e entrelinhas específicas que ainda não foram extraídas por camada; não confundir tokens com aplicação real.
- Destinos CTA desktop e redes sociais resolvidos na seção 18; testar variantes e comportamento do menu expansível na web; parâmetros de motion extraídos na seção 14.
- Associação visual entre arquivos convertidos e hashes Figma das fotografias (os hashes dos arquivos convertidos não são necessariamente iguais aos originais); conferir galeria e ingredientes.
- Revisão visual com screenshots de referência atuais, sem copiar camadas fora dos limites ou alturas fixas artificiais. A referência documental foi consolidada; liberar cada etapa somente após resolver suas dependências. A fidelidade final será homologada no navegador.

## 14. Motion & Microinteractions — extração do Design System

Fonte: frames 2720:79/84/89/94/99/104/109/114 e 2774:221. São especificações aprovadas; não equivalem a testes de execução no navegador.

| Efeito | Alvo | Parâmetros documentados |
|---|---|---|
| Golden Flow | Header desktop/mobile | 6 s linear, contorno original separado da marca fixa |
| Signature Steam | Footer desktop/mobile | V6 H.264 2160 × 2340, 25 FPS, 7 s; sem filtros |
| Golden Reflection | Selos e mensagens Signature | 6 s, reflexo metálico com repouso; gradiente recortado no texto; proporção do repouso não especificada |
| Editorial Reveal | Rótulo → título → descrição | 700–800 ms, intervalo 150 ms, deslocamento 12–16 px; entrada única |
| Cinematic Reveal | Ingredientes e entrada de Favoritos | 1200–1500 ms, escala inicial 1,09 desktop / 1,06 mobile; moldura fixa; uma vez, não a cada troca de produto |
| Golden Touch | CTAs e botões | Toque 150 ms, hover 250 ms, escala 0,96; foco visível; ação independente da animação |
| Golden Line | Linha decorativa Nosso Espaço | 1200 ms, esquerda para direita, uma vez por entrada inicial em visibilidade |
| Smooth Navigation | Menu hambúrguer | Abertura 400 ms, fechamento 350 ms, ease-in-out, ícone em X; variável Figma sem interpolação |
| Gran Finale / Golden Pulse | Footer | Abhaya Libre Regular 16 px; hover 300 ms desktop; toque 300 ms, espera 2 s e retorno 300 ms mobile |

Golden Flow: stroke externo 1 px, elipse 234 × 88 no master 236 × 90, sem preenchimento. Stops: 0% #91602F, 28% #B77B32, 43% #E0A96D, 50% #F8D78B, 57% #E0A96D, 72% #B77B32, 100% #91602F. Matrizes Figma nas quatro fases: `[[1,0,0],[0,1,0]]`, `[[0,1,0],[-1,0,1]]`, `[[-1,0,1],[0,-1,1]]`, `[[0,-1,1],[1,0,0]]`. Cada fase 50 ms de espera + 1450 ms linear. Implementar fluxo contínuo sem rotacionar a marca nem a elipse física.

Golden Pulse normal (2791:466): lema x15 y8,5, 112 × 19, opacidade 100%; bandeira x135 y8, 30 × 20, opacidade 48%. Estado Pulse: bandeira 100%. SVG extraído de 2774:168, representação simplificada. Não afirmar que é o vetor oficial.

Acessibilidade: respeitar prefers-reduced-motion, permitir pausa dos efeitos contínuos, conteúdo legível sem movimento, interromper efeitos fora da tela. Valores dentro das faixas ainda exigem teste visual; não fixar arbitrariamente como homologados.

## 15. Auditoria e correspondência de mídias

Camada 23:1057 (Patinhas Douradas - Clínica Veterinária ®) excluída do header 3:5 por autorização do usuário. Header permaneceu 1440 × 90; nenhuma reação da página apontava para a camada. Busca textual por Patinhas, veterinária e Lorem Ipsum sem ocorrências nas seis páginas após exclusão. Não equivale a auditoria visual integral.

Correspondência SHA-1 exata entre hashes Figma e arquivos disponíveis nesta conversa (não é verificação do disco local do usuário):

| Mídia | Arquivo confirmado |
|---|---|
| Hero | assets/videos/hero-burger.mp4 em G2P-Assets-Consolidados.zip |
| Nossa Inspiração | assets/videos/nossa-inspiracao.mp4 no mesmo ZIP |
| Signature Steam | G2P-Signature-Steam-V6-Master.mp4 |
| Rustic Brie | Cheesebúrguer Duplo com Bacon Crocante.png |
| Ambiente 1 | pexels-lens-clickk-2148991298-30479386.jpg |
| Ambiente 2 | dinner-organization.jpg |
| Ambiente 3 | kitchen-sink.jpg |
| Prato 1 | first-combo.jpg |
| Prato 2 | second-combo.jpg (idêntico a pexels-marilena-baltzaki-346260-15082377.jpg) |
| Prato 3 | third-combo.png |
| Prato 4 | fourth-combo.jpg |

As fotografias originais acima foram verificadas no G2P-Assets-Originais.zip. Classique, Double Smash e três ingredientes ainda não têm correspondência binária confirmada. As versões WebP convertidas devem ser comparadas visualmente com os originais, assim como recortes. Hash idêntico confirma bytes, não direitos de publicação. Nenhuma alteração no GitHub ou VS Code.


## 16. Auditoria de fidelidade — efeitos e tipografia

Sombras visíveis nos frames oficiais (valores Figma, equivalência CSS a conferir por comparação visual):

| Camada | Deslocamento X/Y | Raio | Spread | Cor |
|---|---|---|---|---|
| Inspiração desktop 4:136 e mobile 2618:52 | 0/4 | 45,2 | 8 | rgba(0,0,0,.25) |
| Frase institucional desktop 2119:73 | 2/28 | 4,8 | 0 | rgba(0,0,0,.75) |
| Frase institucional mobile 2618:73 | 1/18 | 2,8 | 0 | rgba(0,0,0,.75) |
| Hero mobile 2618:64 | 0/4 | 12 | 0 | rgba(0,0,0,.12) |

Usar text-shadow na frase, box-shadow nos containers; comparar o resultado, pois a interpretação do raio pode variar. Não acrescentar filtros de mídia: exposure, contrast, saturation, temperature, tint, highlights e shadows são zero nas camadas de mídia diretamente inspecionadas das Homes.

| Texto mobile | Fonte/peso | px | Entrelinha | Alinhamento |
|---|---|---|---|---|
| Slogan 2618:63 | Playfair 700 | 26 | 115% | Centro |
| Menu expansível 2618:268/270/272/274 | Playfair Display 600 | 16 | Auto | Esquerda |
| Rótulo inspiração 2618:66 | Inter 600 | 11 | 150% | Esquerda |
| A excelência 2618:67 | Playfair Display 600 | 23 | 120% | Centro |
| Introdução 2618:68 | Open Sans 400, wdth 75 | 18 | 150% | Centro |
| Nossa paixão 2618:71 | Playfair Display 600 | 21 | 120% | Centro |
| Proposta 2618:72 | Inter 400 | 16 | 150% | Esquerda |
| Frase institucional 2618:73 | Inter 600 | 16 | 150% | Centro |
| O cuidado 2618:75 | Inter 600 | 20 | 150% | Centro |
| Cada ingrediente 2618:76 | Inter 400 | 15 | 150% | Centro |
| Títulos ingredientes | Inter 600 | 20 | 150% | Esquerda |
| Descrições ingredientes | Open Sans 400 | 16 | 150% | Esquerda |

Letter spacing 0% nos textos mobile acima. Footer desktop: títulos EXPLORE/ACOMPANHE Inter 600 14 px, letter spacing 1%; links Inter 400 20 px, entrelinha ~121%, letter spacing -3%; copyright Inter 400 12 px, 121,15%, -3%; links legais Inter 400 12 px, auto, 0%. Fontes web e licenças ainda precisam ser conferidas; não substituir silenciosamente.

## 17. Comparação visual e recortes

Comparação visual realizada entre screenshots Figma dos frames 2618:52, 2618:95 e 2618:110 e miniaturas dos WebP do G2P-Assets-Consolidados.zip. Os cinco itens sem correspondência SHA-1 da seção 15 correspondem visualmente às cenas esperadas: classique-burger.webp, double-smash.webp, artisanal-beef.webp, brioche-buns.webp, house-sauce.webp. Não é prova de igualdade binária, pixel a pixel, nem verificação do disco local. Conferir recortes no navegador. Galeria e Rustic Brie têm originais identificados por hash, mas comparação visual das conversões ainda pendente.

Ingredientes desktop 317 × 197, mobile 350 × 218. FILL; blend e molhos matriz identidade; pão matriz [[0.7034708858,0,0.1482645422],[0,1,0]]. Classique desktop 900 × 430 CROP, matriz [[1,0,0],[0,0.7171043754,0.1497862488]]. Hero desktop camada vídeo 1443,77 × 765 CROP (não confundir com frame visível); mobile 350 × 260 CROP. Inspiração vídeo desktop 380 × 543, mobile 350 × 490, FILL. Signature Steam desktop 230 × 249,17, mobile 210 × 227,5, FILL. Não traduzir matrizes Figma mecanicamente para CSS sem conferir visualmente.

## 18. Decisões funcionais homologadas — 01/12/2026

- CTA desktop PEDIR AGORA: container 2251:80 (x1159 y20, 158 × 50, #E0A96D), sem reação no protótipo. Na web, navegar até Favoritos em 1800 ms, como no mobile 2618:89. Respeitar cancelamento e movimento reduzido.
- Instagram, Facebook e WhatsApp: apresentação demonstrativa sem links externos. Preservar aparência e aviso acadêmico; não usar href="#" ou botões que prometam ação inexistente.
- Cardápio, Política de Privacidade e Termos de Uso: usar os três PDFs locais da seção 11. Preservar conteúdo e bytes. Os links Drive continuam apenas como registro histórico do protótipo.
- Cardápio HTML independente: fora do escopo até concluir a Home.
- Endereço fictício: preservar aviso acadêmico e não representar estabelecimento real. Destino Maps do protótipo documentado na seção 11; testar comportamento sem afirmar existência real.

## 19. Primeira entrega — fundamentos e arquitetura

Escopo proposto para planejamento pelo Codex: index.html, css/tokens.css, css/styles.css e js/main.js, com módulos adicionais somente quando suas respectivas seções forem autorizadas. Base semântica, metadados, tokens, estilos básicos, acessibilidade, responsividade e inicialização mínima. Não criar conteúdo visual provisório, seções completas, carrosséis ou animações nesta etapa. Não criar cardapio.html.

Antes de editar, apresentar plano com arquivos, responsabilidades, estratégia de fontes (Playfair, Playfair Display, Inter, Open Sans incluindo largura 75, Abhaya Libre), licenças e caminhos, proposta de breakpoints, forma de testar por HTTP local e critérios de aceitação. Não baixar fontes nem instalar dependências sem autorização. Se não houver fontes locais, registrar a dependência e propor solução; não substituir silenciosamente. A pasta de fontes e seus arquivos serão decididos após essa análise.

Vetor da bandeira exportado do Figma: bandeira-sp-g2p.svg, SHA-256 ff632ac35dd8be721ae96bf7a0b4a0504d93773d438c06aa116ce9d218bcce5a. Destino proposto assets/images/brand/bandeira-sp-g2p.svg, a incorporar e inventariar somente na etapa autorizada do rodapé; não integra os 37 ativos atualmente auditados pelo Codex.

Manter branch develop e alterações existentes. Não executar git add, commit, push, merge, deploy ou modificar ativos, documentação anterior ou Figma sem autorização específica. Direitos de publicação, fontes, recortes e conversões da galeria/Rustic Brie, fidelidade de animações e testes em dispositivos reais permanecem pendentes. A implementação local não equivale a autorização de publicação.

## Registro de integração local — Sprint 17.3

O Footer Premium Compact foi integrado no código local em 16/12/2026 conforme composição homologada pelo PO. Esta alteração não sincroniza o Figma nem declara equivalência visual integral; a futura sincronização permanece pendente. A ressalva aceita do Google Maps mobile e as restrições dos ícones sociais continuam aplicáveis.

## Próxima frente — sincronização definitiva do Figma

Após a homologação técnica acadêmica da Sprint 17.3, a sincronização definitiva do Figma permanece como próxima frente do Roadmap. As divergências conhecidas devem ser relacionadas e avaliadas antes de qualquer alteração no arquivo de design; nenhum arquivo Figma foi modificado nesta sprint.

### Divergências conhecidas para avaliação futura

- Footer cocoa/Premium Compact implementado na web e composição correspondente ainda pendente de sincronização no Figma.
- Mapa incorporado e ressalva de conteúdo externo/privacy na implementação web.
- Estados de movimento, pausa, foco e alternativas estáticas a conferir no confronto final.
- Diferenças de tipografia, recortes e espaçamentos já registradas neste handoff e no Design System.

## Consolidação de encerramento — ícones e mídias (22/12/2026)

Registro histórico da etapa de 22/12/2026; consulte o estado vigente de encerramento acima. Opção B (pictogramas genéricos) homologada no HTML desktop e mobile. Ícones de localização e horário homologados pelo PO em 320, 360, 390, 430 e 1440 px; CSS salvo conferido. Figma Mobile atualizado e aprovado visualmente; reconferência do componente desktop pendente. Nenhum commit, merge ou deploy confirmado nesta etapa.

Nosso Espaço: mobile 20 × 20 px, coluna 20 px, gap 10 px; desktop coluna 24 px, gap 12 px, dimensões intrínsecas; gap entre linhas 16 px. CSS desktop a partir de 68em. SVGs decorativos com alt vazio.
