# Design System — G2P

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
