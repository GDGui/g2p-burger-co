# Design System — G2P

## Estado vigente — 16/12/2026

Na Sprint 17.2, o Header passou a usar CARDÁPIO; Golden Reflection passou a ter camada decorativa abaixo do texto; a Order Bag recebeu título editorial centralizado, cabeçalho e rodapé cocoa e ação principal dourada. O favicon deriva da marca circular V2. A sincronização do Figma e os testes físicos continuam pendentes.

## G2P Smart Order Button — Sprint 15.2

No Header, o botão abre a Order Bag mesmo vazia. Desktop: ícone, PEDIR AGORA e contador à direita em largura fixa; abaixo de 1088 px: botão compacto imediatamente antes do menu, com área de 44 × 44 px. O contador mostra unidades e fica oculto quando zero; nome acessível e anúncio informam a quantidade.

Inter Semibold, raio 8 px, fundo #E0A96D e conteúdo #2B1D14; badge cocoa com texto dourado. No hover, cores invertidas. Transição de 250 ms, Golden Touch de 150 ms com escala 0,96 e pulse de 300 ms ao aumentar a quantidade. Foco visível e movimento reduzido; nenhuma animação contínua. Homologado na web pelo PO em 08/12/2026, mantendo as ressalvas originais de sincronização do Figma e verificações físicas.

## Golden Lift — especificação da Sprint 11 (registro histórico)

Fotografias de ingredientes e Favoritos: hover em dispositivo compatível com escala 1,05 e deslocamento vertical de -6 px em 350 ms ease-out; toque com escala 1,03 e -3 px em 250 ms. As imagens permanecem recortadas em molduras de raio 8 px. Movimento reduzido desativa o efeito. A sincronização da inscrição `Non Dvcor, Dvco` e do botão COMO CHEGAR no Figma permanece pendente.

## Identidade circular do Header — Sprint 10.3–10.6

- Marca definitiva: `assets/images/brand/logo-header-circular.webp`, 500 × 500 px, transparência preservada.
- Máscara do Golden Flow: `assets/images/brand/logo-header-circular-mask.png`, 500 × 500 px, aplicada somente ao aro externo.
- Desktop: marca 140 px; Header 160 px. Mobile: marca 110 px; altura útil 130 px.
- Navegação desktop: Playfair Display SemiBold, 20 px.
- Golden Flow: máscara raster, gradiente cônico, sentido horário, linear, contínuo, duração de 6 segundos; fallback estático e `prefers-reduced-motion`.
- Validação visual do PO: oito itens aprovados; onze larguras testadas. Testes completos de teclado, foco, toque, dispositivos reais, regressão de animações, compensação de rolagem e compatibilidade foram transferidos para a Sprint 15.

A referência editável está no Figma. Este documento resume as decisões para implementação.

## Cores
| Token | Valor |
|---|---|
| charcoal | #1A1A1A |
| cocoa | #2B1D14 |
| gold-brass | #E0A96D |
| burnt-red | #C84B31 |
| off-white | #F9F6F0 |
| graphite | #333333 |
| gold-on-light | #79502E |
| muted-on-dark | #BEB8B0 |
| divider-dark | #51463E |

Usar dourado escuro sobre superfícies claras quando necessário para contraste. Vermelho queimado é cor de apoio, não obrigatória.

## Tipografia
Playfair Display para títulos e destaques editoriais; Inter para textos e controles. A Home ainda contém usos de Open Sans, a revisar sem alterar o protótipo aprovado indiscriminadamente.

Web: títulos 40/36/32 px, corpo 20/16 px, rótulos 15 px.
Cardápio: títulos 34 px, produtos 20/18 px, editorial 17 px, corpo 13/14 px, preços 15 px, legendas 11 px.

## Layout
Desktop de referência: 1440 px. Mobile aprovado: 390 px, margens de 20 px, controles de pelo menos 44 px quando possível. Fotografias com raio de 8 px. Espaçamentos e demais raios conforme variáveis locais do Figma.

## Componentes e movimento
Botões, cartões de produto, selos, navegação do índice, carrossel e fotografias com zoom. Preservar navegação por teclado, foco visível e alternativa a movimentos automáticos. Respeitar prefers-reduced-motion na implementação.

## Mapa ilustrativo
306 × 188 px, raio 8 px; ruas secundárias #BEB8B0 (1,35 px), avenida #F9F6F0 (2,4 px), marcador #E0A96D. SVG sem API externa. Incorporado ao desktop e mobile.

## Validação
Auditoria de contraste preliminar realizada no Figma; fundos fotográficos, opacidade e estados interativos ainda exigem revisão visual. Não há declaração de conformidade integral com WCAG.

## Motion e assinatura final
- Golden Flow: fluxo dourado no contorno do logotipo do header, desktop e mobile.
- Signature Steam: vídeo premium em loop no footer; preservar logotipo estático como alternativa.
- Gran Finale: Non Ducor, Duco, Abhaya Libre Regular 16 px; bandeira paulista vetorial simplificada 30 × 20 px, opacidade de 48% a 100%. Desktop: hover; mobile: toque, destaque por 2 s e retorno automático. Transições de 300 ms. Destaque dourado #E0A96D.
- No código, prever redução de movimento, foco visível, interação por teclado e alternativas estáticas. Não depender de hover em telas de toque.
- Referência final: Home desktop e Home Mobile 390 no Figma. A base anterior foi preservada em Arquivo de desenvolvimento, fora do fluxo oficial.
