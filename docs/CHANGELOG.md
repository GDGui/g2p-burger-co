# Histórico de versões

## v1.0.0-academic — 02/12/2026

- Sprint 08.2 homologada expressamente pelo Product Owner após validação manual da restauração do vídeo de Nossa Inspiração.
- Correção final registrada: o observador passou a acompanhar o contêiner visível da mídia, permitindo a inicialização do autoplay sem alterar o poster, o loop, a pausa manual ou o movimento reduzido.
- Congelada a entrega acadêmica local `v1.0.0-academic`, com as oito sprints concluídas operacionalmente para demonstração.
- A validação visual final foi manual; a automação headless permaneceu indisponível. Isso não constitui certificação de produção, acessibilidade integral ou compatibilidade em todos os dispositivos.
- Direitos de mídia, licenças de publicação e qualquer divulgação pública/comercial permanecem pendentes.

## Sprint 08 — consolidação local para avaliação

### Complemento Sprint 08.1 — implementação autorizada, homologação pendente

- Header desktop: links fluidos 16–18 px, logo de 170 a 228,735 px (altura proporcional), gap de links 12–40 px entre 1088 e 1440 px. Breakpoint 68em e altura mínima de 90 px preservados; navegação corrigida pelo diferencial de paddings.
- Ingredientes desktop: caixas de descrição independentes das fotos, máximos 387/369/338 px conforme medidas Figma recuperadas; fonte e imagens preservadas. Respiro inferior de Nosso Espaço: 80 px desktop.
- Mapa e endereço com largura/eixo compartilhados de até 306 px.
- Poster institucional fornecido pelo PO, 1080 × 1920, 214.958 bytes, integrado e inventariado. Vídeo carregado em visibilidade, fallback por erro/reduced motion/sem JS e novo controle individual acessível; pausa manual persistente.
- Controles individuais com classe comum, SVG consistente, área 44 × 44 px, círculo, cores semânticas e Golden Touch 150/250 ms. Nenhum controle global introduzido.
- Sintaxe dos nove módulos verificada em V8 após remover apenas declarações import/export para o parser de funções. Isso não substitui execução ES Modules no navegador.
- Verificação HTTP: 36 recursos referenciados no HTML responderam 200, sem falhas. Imports locais existentes; fontes locais sem espaços finais nas linhas e git diff --check sem erros. DOM simulado de Nossa Inspiração verificou início em visibilidade, pausa manual persistente, retomada e alternativa reduced motion; não equivale a execução no navegador.
- Testes visuais por largura, teclado real, mídia, zoom e console permanecem pendentes; automação headless anteriormente bloqueada não repetida. Fundo Signature Steam preservado sem máscara especulativa. Sem homologação integral ou autorização de publicação.

### Sprint 08.2 — correção pontual de reprodução institucional

- Corrigido o alvo do IntersectionObserver de `video` para o contêiner visível `.inspiration-video`. O vídeo permanecia em `display: none` até reproduzir; observar o próprio vídeo impedia sua entrada na viewport e bloqueava a chamada inicial de `play()`.
- Restaurado o atributo `autoplay`, preservando `muted`, `loop`, `playsinline`, poster, fallback, pausa manual, pausa fora da viewport e reduced motion.
- Correção limitada a `index.html` e `js/inspiration.js`. Homologação e publicação continuam pendentes.

- Corrigidas causas estáticas de overflow no Footer: faixa social absoluta sem referência local e colunas com mínimos/margens incompatíveis com larguras menores.
- Introdução de Nossa Inspiração com margem de maior especificidade; links desktop em 15 px; Favoritos com colunas proporcionais, interrupção de animações concorrentes e diálogo escuro com entrada de 200 ms.
- Gran Finale com repouso muted, destaque dourado e transição de 300 ms. Signature Steam respeita viewport real e oferece retomada quando autoplay é bloqueado.
- Alfinete oficial Figma 2244:71 adicionado e inventariado. Ativos originais, fontes e tokens preservados.
- Sem homologação final. Poster institucional, fundo do Signature Steam, variantes completas e QA real de navegador continuam pendentes. Controles individuais preservados.

## Consolidação técnica dos ativos — 01/12/2026

- Signature Steam recuperado do master informado pelo PO e incorporado ao inventário. Reprodução em modo mudo e loop validados no Chrome por HTTP local.
- Nomes dos PDFs de política de privacidade e termos de uso padronizados em minúsculas e com hífens. SHA-256 dos três PDFs preservados.
- Direitos de mídia e publicação permanecem pendentes.

## Protótipo v1.0 — 01/12/2026

Homologação da etapa de design, não da aplicação web em produção.

- Identidade visual, Home desktop e Home Mobile de 390 px aprovadas.
- Cardápio digital e PDF integrados ao protótipo.
- Refinamento da hierarquia, proximidade, espaçamentos e footer mobile.
- Navegação, carrosséis, Golden Flow, Signature Steam e assinatura Gran Finale.
- Golden Pulse no mobile validado pelo responsável pelo projeto em 01/12/2026.
- Base anterior preservada na página Arquivo de desenvolvimento, fora do fluxo oficial mobile.
- Design System atualizado para orientar o front-end.

### Próxima etapa
Implementar HTML semântico, CSS responsivo e JavaScript. Testar em navegadores e dispositivos, incluir alternativas de movimento reduzido e navegação por teclado. Resolver direitos de mídia e concluir inventário técnico antes da publicação. A aprovação do protótipo não constitui certificação WCAG nem teste da aplicação em produção.
