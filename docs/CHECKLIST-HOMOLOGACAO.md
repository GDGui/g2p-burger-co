# Checklist de homologação do PO

## Pictogramas de contato — opção B (21/12/2026)

Por autorização do PO, a versão corrente de Home e Cardápio Digital (desktop e mobile) substitui os três logotipos de terceiros por pictogramas genéricos de galeria, comunidade e mensagem, gerados para o projeto com Figma AI e refinados com auxílio do ChatGPT. Os SVGs locais usam traço dourado #E0A96D, 24 × 24 px e rótulos explícitos (Instagram, Facebook e WhatsApp). Os nomes identificam apenas canais demonstrativos: não há perfis verificados, links comerciais, vínculo ou endosso. Não se reivindica exclusividade autoral dos pictogramas. A substituição não altera as demais restrições de mídia e publicação. Opção B homologada visualmente pelo PO no HTML desktop e mobile; publicação permanece pendente. Registros anteriores sobre os logotipos descrevem estados históricos, não a composição atual.

## Histórico do ajuste de escopo — 21/12/2026

A seção ACOMPANHE A G2P passa a apresentar somente Instagram, Facebook e WhatsApp, com contatos demonstrativos e sem destinos externos. O quarto canal e seu SVG foram retirados da versão corrente por decisão do PO. Naquele momento, a remoção não liberava os direitos dos três ícones restantes nem dos demais ativos. Homologação do ajuste e publicação permanecem pendentes.

## Consolidação final — situação vigente

A Sprint 17.3 foi homologada pelo PO no escopo acadêmico, incluindo a escolha rápida e os fluxos de personalização e sacola. A Sprint 18 (gravação) foi dispensada, não homologada. As quatro suítes executadas pelo PO em Chrome via Live Server local passaram 77/77 testes, sem falhas: motor 28, Personalize UI 11, Order Bag 23 e escolha rápida 15. Não se trata de nova execução E2E completa nem de certificação de acessibilidade. Os registros anteriores descrevem o estado de suas respectivas etapas.

O Figma foi organizado em oito páginas numeradas, com sete novos guias e índice inicial atualizado. Foram substituídas 24 instâncias sociais nas telas e modelos ativos e oito no arquivo histórico por SVGs locais; o PO aprovou visualmente as telas oficiais. As oito substituições históricas tiveram validação estrutural; inspeção visual final pendente. A exportação .fig, a revisão de direitos, a validação de hospedagem e a publicação definitiva permanecem pendentes. Não há novo commit, push ou deploy desta consolidação.

---

## Estado vigente — 16/12/2026

A Sprint 17.2 foi homologada no escopo acadêmico em 13/12/2026. Os itens complementares abaixo continuam sem marcação quando não há evidência específica.

## Resultado oficial do PO — 08/12/2026

A Sprint 14 foi homologada com ressalvas para entrega acadêmica após 7/7 critérios manuais: Classique, retirada de alface e inclusão de bacon, quantidade dois, inclusão, edição com retirada de bacon, persistência após recarga e navegação Home/Cardápio e finalização demonstrativa. A Sprint 15 foi homologada sem ressalvas no escopo web acadêmico após 8/8 critérios: Header/navegação, Hero/Nossa Inspiração, Favoritos, Nosso Espaço, Footer, Cardápio, Cervejas e Milkshakes e Mobile. A Sprint 15.3 foi homologada presencialmente; a 15.2 mantém as ressalvas originais. Sprints 16 e 17 foram homologadas sem ressalvas para entrega acadêmica privada; Sprint 18 ainda não foi homologada.

O checklist complementar abaixo é preservado para trabalhos futuros: seus itens não representam os 7 ou 8 critérios validados nem foram marcados sem evidência específica. Registrar resultado, navegador/dispositivo, largura e evidência de cada falha.

## Fidelidade visual e Header

- [ ] Comparar Home, Cardápio e painéis com Figma desktop e mobile, inclusive recortes de imagens, hierarquia e espaçamentos.
- [ ] Conferir marca circular, Golden Flow, menu, badge e abertura da sacola em Header; logo do Cardápio retorna à Home.
- [ ] Confirmar o footer cocoa aprovado de Personalize e registrar a sincronização pendente do Figma.

## Personalize e sacola

- [ ] Personalizar hambúrguer e sobremesa: removíveis, essenciais, adicionais até quatro, observações, quantidade e subtotal.
- [ ] Testar variante de combo e preferência de bebida; confirmar restauração e cancelamento sem perda de escolhas.
- [ ] Adicionar itens iguais e diferentes, editar e cancelar edição, remover um item e esvaziar com cancelamento e confirmação.
- [ ] Conferir contador, total, recarga e passagem entre Home e Cardápio na mesma origem.
- [ ] Cancelar finalização e conferir itens preservados; confirmar simulação, mensagem de sucesso e sacola vazia. Não há cobrança ou envio.

## Responsividade, movimento e acessibilidade física

- [ ] Usar desktop e telefone reais, incluindo telas estreitas, zoom, safe areas, toque e rolagem dos painéis; verificar sobreposição e cortes.
- [ ] Percorrer com teclado: Tab, Shift+Tab, foco visível, Escape em diálogo aninhado e retorno ao acionador.
- [ ] Verificar com leitor de tela nomes, estados e anúncios relevantes; testar contraste real e movimento reduzido sem prometer conformidade integral.
- [ ] Conferir Golden Flow, Golden Lift, vídeos e alternativas estáticas, carrosséis, Golden Line, Signature Steam, selos e Gran Finale, inclusive pausa e retomada.
- [ ] Testar navegação, links internos, PDF e destinos externos apropriados; não tratar endereço fictício como unidade real.

## Direitos, autoria e publicação

- [ ] Revisar cada pendência da [matriz de direitos](MATRIZ-DIREITOS-17.md), incluindo Signature Steam, Golden Fresh, marcas, fotos, posters e PDFs derivados.
- [ ] Confirmar licenças e direitos de terceiros antes de eventual divulgação pública; os integrantes e suas contribuições foram informados pelo PO e constam na entrega final.
- [ ] Revisar a [proposta de versionamento](https://github.com/GDGui/g2p-burger-co/blob/develop/docs/PREPARACAO-SPRINT-17.md), seleção de arquivos e backup; autorizar separadamente operações futuras.
- [ ] Validar caminhos e mídia no subdiretório da hospedagem final. Decidir sobre direitos, homologação e publicação separadamente; nenhuma dessas decisões está presumida.

## Sprint 17.3 — integração local

- [x] Integrar localmente o Footer Premium Compact em Home e Cardápio Digital, preservando Signature Steam, controles e barra institucional.
- [x] Instalar os PDFs revisados após conferência de hash; preservar Termos de Uso e Golden Petit Gâteau.
- [x] Registrar a ressalva aceita do Google Maps mobile e as restrições de direitos dos ícones sociais.
- [x] Avaliação técnica final do PO e homologação técnica acadêmica da Sprint 17.3, com ressalvas.

## Resultado final do PO — Sprint 17.3 — 16/12/2026

Os dez itens abaixo foram aprovados manualmente pelo Product Owner no escopo acadêmico:

1. Home: carregamento, navegação e animações.
2. Cardápio Digital: categorias, produtos e preços.
3. Footer Premium Compact nas duas páginas.
4. Golden Petit Gâteau no Cardápio e no Personalize.
5. G2P Personalize: personalização e adição à sacola.
6. G2P Order Bag: edição, remoção e cálculo do total.
7. Cardápio PDF: abertura, imagem atualizada e navegação interna.
8. Política de Privacidade revisada.
9. Termos de Uso.
10. Navegação e composição mobile.

Resultado: homologada tecnicamente no escopo acadêmico, com ressalvas. A aprovação manual complementa os testes automatizados, verificações estáticas e resultados inconclusivos registrados em `docs/RELATORIO-INTEGRACAO-SPRINT-17-3.md`; não declara conformidade integral de acessibilidade ou jurídica, nem autorização de publicação pública.

## Consolidação de encerramento — ícones e mídias (22/12/2026)

Este registro atualiza o estado corrente; registros anteriores são históricos. Opção B (pictogramas genéricos) homologada no HTML desktop e mobile. Ícones de localização e horário homologados pelo PO em 320, 360, 390, 430 e 1440 px; CSS salvo conferido. Figma Mobile atualizado e aprovado visualmente; reconferência do componente desktop pendente. Nenhum commit, merge ou deploy confirmado nesta etapa.

Nosso Espaço: mobile 20 × 20 px, coluna 20 px, gap 10 px; desktop coluna 24 px, gap 12 px, dimensões intrínsecas; gap entre linhas 16 px. CSS desktop a partir de 68em. SVGs decorativos com alt vazio.
