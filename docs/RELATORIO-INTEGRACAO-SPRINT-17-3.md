# Relatório de integração local — Sprint 17.3

## Pictogramas de contato — opção B (21/12/2026)

Por autorização do PO, a versão corrente de Home e Cardápio Digital (desktop e mobile) substitui os três logotipos de terceiros por pictogramas genéricos de galeria, comunidade e mensagem, gerados para o projeto com Figma AI e refinados com auxílio do ChatGPT. Os SVGs locais usam traço dourado #E0A96D, 24 × 24 px e rótulos explícitos (Instagram, Facebook e WhatsApp). Os nomes identificam apenas canais demonstrativos: não há perfis verificados, links comerciais, vínculo ou endosso. Não se reivindica exclusividade autoral dos pictogramas. A substituição não altera as demais restrições de mídia e publicação. Opção B homologada visualmente pelo PO no HTML desktop e mobile; publicação permanece pendente. Registros anteriores sobre os logotipos descrevem estados históricos, não a composição atual.

## Histórico do ajuste de escopo — 21/12/2026

A seção ACOMPANHE A G2P passa a apresentar somente Instagram, Facebook e WhatsApp, com contatos demonstrativos e sem destinos externos. O quarto canal e seu SVG foram retirados da versão corrente por decisão do PO. Naquele momento, a remoção não liberava os direitos dos três ícones restantes nem dos demais ativos. Homologação do ajuste e publicação permanecem pendentes.

## Consolidação final — situação vigente

A Sprint 17.3 foi homologada pelo PO no escopo acadêmico, incluindo a escolha rápida e os fluxos de personalização e sacola. A Sprint 18 (gravação) foi dispensada, não homologada. As quatro suítes executadas pelo PO em Chrome via Live Server local passaram 77/77 testes, sem falhas: motor 28, Personalize UI 11, Order Bag 23 e escolha rápida 15. Não se trata de nova execução E2E completa nem de certificação de acessibilidade. Os registros anteriores descrevem o estado de suas respectivas etapas.

O Figma foi organizado em oito páginas numeradas, com sete novos guias e índice inicial atualizado. Foram substituídas 24 instâncias sociais nas telas e modelos ativos e oito no arquivo histórico por SVGs locais; o PO aprovou visualmente as telas oficiais. As oito substituições históricas tiveram validação estrutural; inspeção visual final pendente. A exportação .fig, a revisão de direitos, a validação de hospedagem e a publicação definitiva permanecem pendentes. Não há novo commit, push ou deploy desta consolidação.

---

Data: 16/12/2026
Branch: `develop`
HEAD anterior à integração: `fc03df6c364f76fb0d2f113db3af7e0af89a7ae0`

## Escopo executado

- Footer Premium Compact integrado pontualmente em `index.html`, `cardapio.html` e `css/styles.css`.
- Política de Privacidade e Cardápio Digital revisados instalados nos caminhos oficiais.
- Termos de Uso e Golden Petit Gâteau preservados sem alteração.
- Google Maps incorporado com título, `loading="lazy"`, `referrerpolicy` e link externo para exploração dos Jardins.
- Ícones sociais mantidos como demonstrativos e provisórios quanto à procedência/direitos.
- Documentação reconciliada sem remoção do histórico anterior.

## Backup e manifesto

Backup externo: `C:\Users\GOLDE\AppData\Local\Temp\g2p-sprint17-3-backup-20261216`
Manifesto: `C:\Users\GOLDE\AppData\Local\Temp\g2p-sprint17-3-backup-20261216\MANIFEST-SHA256.tsv`

O backup contém 32 arquivos/entradas, incluindo os arquivos-alvo, documentos relevantes e as três pastas de capturas não rastreadas. A conferência confirmou 9, 4 e 2 arquivos preservados nas pastas `capturas-sprint15`, `capturas-sprint15-2` e `capturas-sprint15-3`.

## Hashes relevantes

| Arquivo | SHA-256 |
|---|---|
| `assets/documents/politica-de-privacidade-g2p.pdf` | `d50c9ca60a5cae697655522170dd2056c6d033e81cad396fa66d2a79dedd4700` |
| `assets/documents/cardapio-g2p.pdf` | `f12e0802b464a7651416d19eec4100e3749a48fbc42526545121e69a98b782ce` |
| `assets/documents/termos-de-uso-g2p.pdf` | `a2de0164806c51a33b926e3c5df49ee08f5128693f7595047b97bc523cc9d6fb` |
| `assets/images/desserts/golden-petit-gateau.webp` | `645652584e7b8170687d75eb5e4a37ac5ce7751a99dc06e35aae24aa7ce30eaf` |

## Validações executadas

- `git diff --check`: passou, sem erros; os avisos apresentados são apenas de conversão LF/CRLF do Git.
- `tests/check-path-case.ps1`: 268 referências verificadas, sem divergências de grafia.
- `tests/audit-inventory.ps1` e `tests/classify-repo.ps1`: executados; pendências de direitos permanecem registradas.
- HTTP local: Home, Cardápio, ambos os PDFs, Termos de Uso e Golden Petit Gâteau responderam `200`.
- PDFs: cabeçalho e marcador `%%EOF` válidos; Política com 1 marcador de página; Cardápio com 12 marcadores de página, 12 anotações e 2 referências URI; Termos com 1 marcador de página.
- Busca binária no Cardápio encontrou marcadores `Golden Petit` e `Voltar`, além de `video`; isso é evidência auxiliar, não substitui um parser PDF.
- Hashes do Termos de Uso, Golden Petit Gâteau e capturas históricas conferidos contra o backup.

## Validações inconclusivas ou não executadas

- A verificação completa de renderização, extração textual, sumário, retornos internos, marcadores e comparação página a página não foi concluída: o ambiente não possui `pdfinfo`, `pdftotext`, `qpdf`, `mutool` nem Chrome CDP na porta esperada.
- Capturas novas do footer desktop/mobile e do Golden Petit Gâteau não foram geradas pela mesma limitação de navegador automatizado. As capturas históricas foram preservadas.
- Testes de regressão browser-based, console, requisições, responsividade nos oito breakpoints, teclado, toque, movimento reduzido e fluxos Personalize/Order Bag não foram executados nesta rodada; não há navegador automatizado disponível.

## Pendências

O Google Maps mobile mantém a limitação de renderização/interação aceita pelo PO; não foi tratado como corrigido. Os quatro ícones sociais continuam provisórios e sem autorização pública irrestrita. A sincronização com o Figma, testes físicos e homologação técnica definitiva da Sprint 17.3 permanecem pendentes.

## Avaliação manual

Com o servidor local `tests/http-server.ps1`, acessar:

- `http://127.0.0.1:18765/`
- `http://127.0.0.1:18765/cardapio.html`

Nenhum commit, push, merge, tag, deploy, publicação, alteração no GitHub ou modificação no Figma foi realizada.

## Homologação técnica final — 16/12/2026

O Product Owner Guilherme Dourado Nascimento homologou tecnicamente a integração local da Sprint 17.3 no escopo acadêmico após avaliação manual dos dez itens do checklist:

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

Esta aprovação manual complementa os resultados automatizados e estáticos acima. A validação estrutural automatizada completa dos PDFs permaneceu inconclusiva e foi complementada pela aprovação manual do PO. Permanecem a limitação aceita do Google Maps mobile, pendências de direitos/procedência, avaliação de privacidade, limitações ambientais de automação, ausência de certificação integral de acessibilidade/jurídica e sincronização futura do Figma.

Status: homologada tecnicamente no escopo acadêmico, com ressalvas documentadas. A implementação fica congelada; a próxima etapa autorizável é somente a preparação/sincronização documental do Figma.

## Consolidação de encerramento — ícones e mídias (22/12/2026)

Este registro atualiza o estado corrente; registros anteriores são históricos. Opção B (pictogramas genéricos) homologada no HTML desktop e mobile. Ícones de localização e horário homologados pelo PO em 320, 360, 390, 430 e 1440 px; CSS salvo conferido. Figma Mobile atualizado e aprovado visualmente; reconferência do componente desktop pendente. Nenhum commit, merge ou deploy confirmado nesta etapa.

Nosso Espaço: mobile 20 × 20 px, coluna 20 px, gap 10 px; desktop coluna 24 px, gap 12 px, dimensões intrínsecas; gap entre linhas 16 px. CSS desktop a partir de 68em. SVGs decorativos com alt vazio.
