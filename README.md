# G2P Burger & Co.

## Identidade atual do Header

A marca circular aprovada usa `assets/images/brand/logo-header-circular.webp` (500 × 500 px) e a máscara `assets/images/brand/logo-header-circular-mask.png` (500 × 500 px) para o Golden Flow. No desktop, a marca mede 140 px e o Header 160 px; no mobile, a marca mede 110 px e a altura útil do Header é 130 px. A navegação desktop usa Playfair Display SemiBold em 20 px. O Golden Flow usa máscara raster, gradiente cônico, movimento horário linear contínuo e ciclo de 6 segundos, com fallback estático e suporte a `prefers-reduced-motion`.

Os antigos `logo-header.png`, `logo-header-golden-flow.png`, `logo-header-circular-v2.webp` e as prévias experimentais foram descontinuados após backup externo da Sprint 10.7. O Footer e o Signature Steam continuam usando seus ativos próprios.

Projeto acadêmico de uma hamburgueria premium, desenvolvido com foco em UX/UI, Design System, responsividade e front-end. A Home responsiva foi implementada e homologada para demonstração acadêmica em 02/12/2026, na versão local `v1.0.0-academic`.

## Tecnologias

- HTML5 semântico
- CSS3 responsivo, tokens e fontes locais
- JavaScript puro com ES Modules

Não há framework, dependência de execução externa, backend, pagamento, checkout comercial ou operação real. A sacola local e a finalização são exclusivamente demonstrativas.

## Executar localmente

Sirva a raiz do projeto por HTTP local, por exemplo com a extensão Live Server do editor ou outro servidor HTTP já disponível no ambiente. Depois, abra `index.html` pelo endereço HTTP fornecido pelo servidor. A execução por `file://` não é recomendada para validar vídeos, módulos e fontes.

Para outro integrante, após o futuro envio autorizado da V2 à branch privada `develop`:

```sh
git clone --branch develop https://github.com/GDGui/g2p-burger-co.git
cd g2p-burger-co
```

No Windows, execute `powershell -NoProfile -ExecutionPolicy Bypass -File tests/http-server.ps1` e acesse `http://127.0.0.1:18765/` ou `http://127.0.0.1:18765/cardapio.html`. Encerre o servidor com Ctrl+C. Em outros sistemas, use um servidor HTTP local disponível, por exemplo `python3 -m http.server 8000`, e acesse `http://localhost:8000/`. O clone atual ainda não contém as alterações V2 enquanto não houver commit e push autorizados. O prefixo `/demo/` é uma simulação do servidor de testes; a hospedagem real requer validação própria.

## Estrutura

```text
assets/       imagens, vídeos, fontes, licenças e PDFs locais
css/          tokens, fontes e estilos responsivos
js/           catálogo, personalização, sacola, navegação, mídia e interações
docs/         briefing, handoff, Design System, inventário, créditos e histórico
tests/        suítes de navegador, ferramentas locais de auditoria e capturas
index.html    Home
cardapio.html Cardápio Digital
```

## Funcionalidades implementadas

- Header responsivo, navegação expansível e Golden Flow.
- Hero com vídeo, poster local e controles acessíveis.
- Seções Nossa Inspiração, Favoritos da Casa e Nosso Espaço, incluindo carrosséis e interações demonstrativas.
- Footer, Signature Steam, Gran Finale, documentos PDF locais e preferência por movimento reduzido.
- Cardápio Digital com 40 produtos em nove categorias; catálogo e preços em centavos em `js/catalog.js`.
- G2P Personalize: ingredientes, adicionais, variantes, preferências, observações e quantidade conforme as regras de cada produto.
- G2P Order Bag: edição, agrupamento, remoção e persistência versionada em `localStorage`, compartilhada entre as páginas na mesma origem. Valores são recalculados pelo catálogo; armazenamento indisponível mantém a sacola somente na sessão.
- Finalização exclusivamente acadêmica, sem cobrança, envio, pagamento ou coleta de dados pessoais.

Os painéis usam diálogos com foco, teclado, rolagem independente e alternativa a movimento reduzido. A implementação responsiva e as animações foram verificadas parcialmente em navegador; dispositivos físicos, leitores de tela e auditoria completa de acessibilidade permanecem pendentes.

## Testes locais

Sirva a raiz por HTTP e abra `tests/personalization.html`, `tests/personalize-ui.html` e `tests/order-bag.html`. Cada página informa os testes aprovados e falhas. Em Windows, o servidor simples de auditoria pode ser iniciado com `powershell -NoProfile -ExecutionPolicy Bypass -File tests/http-server.ps1`, na porta 18765; `/demo/` simula caminhos em subdiretório. Ele é destinado a testes locais e não substitui um servidor de produção. Os scripts CDP em `tests/` exigem Chrome headless com depuração local na porta 19222; capturas são evidências de auditoria.

## Documentação

- [Briefing](docs/BRIEFING.md)
- [Design System](docs/DESIGN-SYSTEM.md)
- [Handoff do Figma](docs/FIGMA-HANDOFF.md)
- [Roadmap](docs/ROADMAP.md)
- [Inventário de ativos](docs/INVENTARIO.csv)
- [Créditos de mídia](docs/IMAGE-CREDITS.md)
- [Histórico de versões](docs/CHANGELOG.md)
- [Personalização, sacola e auditorias](docs/PERSONALIZACAO.md)
- [Entrega acadêmica](docs/ENTREGA-FINAL.md)
- [Roteiro de apresentação](docs/ROTEIRO-APRESENTACAO.md)
- [Checklist de homologação](docs/CHECKLIST-HOMOLOGACAO.md)
- [Preparação de versionamento](docs/PREPARACAO-SPRINT-17.md)

## Limitações e publicação

Marca, endereço, preços e produtos são fictícios. A versão `v1.0.0-academic` foi congelada para demonstração; as evoluções V2 e as Sprints 14 a 16 não foram homologadas. Há pendências de autoria, licenciamento, direitos de mídia, validação visual e acessibilidade registradas na documentação; o projeto não está autorizado para publicação pública ou uso comercial. Os testes em Chrome headless não substituem validação em dispositivos reais.

[Protótipo no Figma](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/)
