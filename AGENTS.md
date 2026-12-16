# G2P Burger & Co. — Diretrizes de desenvolvimento

## Estado vigente — 16/12/2026

O Figma permanece a referência de design; a V2.0.1 homologada é a referência da implementação para a futura sincronização. Divergências devem ser registradas antes de qualquer alteração.

## Referência e escopo
O protótipo v1.0 foi homologado em 01/12/2026. O Figma é a referência visual oficial: [Desktop](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/?node-id=1-1511), [Mobile 390 px](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/?node-id=2618-49) e Design System (página 2081:47). A base histórica não é referência de implementação.
Antes de trabalhar, leia README.md e docs/BRIEFING.md, docs/DESIGN-SYSTEM.md, docs/ROADMAP.md, docs/IMAGE-CREDITS.md e docs/CHANGELOG.md, quando disponíveis. Se houver divergência, falta de mídia ou acesso ao Figma, informe e aguarde esclarecimento; não invente conteúdo ou substitua imagens.

## Restrições
- HTML semântico, CSS responsivo e JavaScript puro. Não adicionar frameworks, dependências ou serviços sem aprovação.
- Preservar identidade, textos, preços, links, logotipos, hierarquia, espaçamentos, sombras e ordem das seções aprovadas. Não modificar o Figma nem a documentação homologada sem autorização específica.
- Preservar Golden Flow, Signature Steam com alternativa estática, Golden Pulse mobile (2 s, transições 300 ms), hover desktop e demais animações aprovadas. Implementar movimento reduzido, teclado e foco visível; não depender de hover em toque. Se houver limitações, apresentar alternativas antes de alterar a experiência.
- Não publicar mídias de direitos incertos, não adicionar credenciais, não alterar visibilidade do repositório.
- Trabalhar em branch de desenvolvimento, nunca diretamente em main. Não fazer merge, commit, push, deploy, exclusões ou alterações fora do escopo sem aprovação explícita. Não reverter mudanças do usuário nem executar comandos destrutivos.

## Fluxo de trabalho
1. Inspecionar o estado atual e apresentar plano e arquivos previstos; aguardar aprovação antes de editar.
2. Implementar apenas a etapa aprovada, com código legível e sem complexidade desnecessária.
3. Apresentar arquivos modificados, git diff --stat, testes efetivamente executados e pendências. Não afirmar que testes não executados passaram.
4. Aguardar validação antes de iniciar nova etapa ou integrar mudanças.

## Critérios de qualidade
Validar Desktop e Mobile, navegação, links, carrosséis com toque e teclado, contraste, movimento reduzido, desempenho e ausência de rolagem horizontal indesejada. Não prometer conformidade WCAG sem auditoria. A aprovação do Figma não substitui testes do site real.
