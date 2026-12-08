# G2P Burger & Co.

**O PONTO ALTO DO SEU DIA.**

## V2.0.0 Academic Final

Versão web acadêmica homologada pelo Product Owner em 08/12/2026. A versão funcional está congelada na tag `v2.0.0-academic-final`, commit `b456a3477448d12d11a59b245aaa953ab10e9b85`. O repositório é privado; a Sprint 18, de gravação final, é a próxima etapa.

## Sobre o projeto

G2P Burger & Co. é uma hamburgueria fictícia apresentada em uma experiência digital responsiva. O projeto reúne Home, Cardápio Digital e uma simulação de escolha de produtos. Endereço, produtos e preços são fictícios; não há operação comercial real.

## Objetivos acadêmicos

Explorar UX/UI, identidade de marca, Design System, responsividade e desenvolvimento front-end, da prototipação à validação de uma experiência navegável.

## Identidade visual e Design System

A identidade combina cocoa, charcoal, dourado e off-white com tipografia editorial e componentes responsivos. Golden Flow, Signature Steam e demais movimentos possuem alternativas para movimento reduzido. Logos e selos foram criados pelo grupo no Figma, conforme declaração do PO. Decisões e limites estão no [Design System](docs/DESIGN-SYSTEM.md).

## Funcionalidades implementadas

- Home com vídeo, Nossa Inspiração, Favoritos da Casa, Nosso Espaço e Footer.
- Cardápio Digital com 40 produtos em nove categorias e PDF local.
- G2P Smart Order Button e Category Navigator responsivos.
- G2P Personalize com ingredientes, adicionais, variantes, observações e quantidade, conforme cada produto.
- G2P Order Bag com edição, agrupamento, remoção e persistência em `localStorage` na mesma origem; valores recalculados pelo catálogo.
- Finalização demonstrativa, sem cobrança, envio de pedido, pagamento ou coleta de dados pessoais.

## Tecnologias utilizadas

HTML semântico, CSS responsivo e JavaScript puro com ES Modules. Fontes e mídias são locais. Não há framework, backend ou serviço de pagamento.

## Arquitetura e organização

```text
assets/       imagens, vídeos, fontes, licenças e PDFs locais
css/          tokens, fontes e estilos responsivos
js/           catálogo, personalização, sacola, navegação e interações
docs/         documentação técnica, direitos, homologação e histórico
tests/        suítes e ferramentas locais de auditoria
index.html    Home
cardapio.html Cardápio Digital
```

## Execução local

Com acesso ao repositório privado:

```sh
git clone --branch develop https://github.com/GDGui/g2p-burger-co.git
cd g2p-burger-co
```

No Windows, execute `powershell -NoProfile -ExecutionPolicy Bypass -File tests/http-server.ps1` e abra `http://127.0.0.1:18765/` ou `http://127.0.0.1:18765/cardapio.html`. Encerre com Ctrl+C. Em outros sistemas, use um servidor HTTP disponível, por exemplo `python3 -m http.server 8000`, e abra `http://localhost:8000/`. A execução por `file://` não é recomendada. O prefixo `/demo/` do servidor de testes simula subdiretório, sem substituir a validação de hospedagem real.

## Testes e homologações

No clone limpo da tag V2, as suítes por HTTP passaram: 28/28 do motor, 11/11 de Personalize e 23/23 da sacola, totalizando 62/62. Foram avaliadas oito larguras, e 63 recursos responderam HTTP; testes selecionados cobriram mídia, navegação, persistência e painéis. A árvore da tag contém 144 arquivos; o commit funcional teve 81 alterações.

O PO homologou a Sprint 14 com ressalvas para entrega acadêmica, a Sprint 15 sem ressalvas no escopo web acadêmico, a 15.2 com as ressalvas originalmente registradas, a 15.3 após validação presencial e as Sprints 16 e 17 sem ressalvas para entrega privada acadêmica. A Sprint 18 ainda não foi homologada. Os critérios manuais e demais sprints estão no [roadmap](docs/ROADMAP.md). A navegação rápida por links foi aceita pelo PO; eventual refinamento é opcional.

Esses resultados não certificam produção comercial, conformidade integral de acessibilidade ou todos os dispositivos. Permanecem verificações complementares em aparelhos físicos, leitores de tela e hospedagem real.

## Documentação técnica

- [Briefing](docs/BRIEFING.md) e [Design System](docs/DESIGN-SYSTEM.md)
- [Roadmap e homologações](docs/ROADMAP.md), [histórico](docs/CHANGELOG.md) e [entrega acadêmica](docs/ENTREGA-FINAL.md)
- [Personalização e auditorias](docs/PERSONALIZACAO.md), [checklist](docs/CHECKLIST-HOMOLOGACAO.md) e [roteiro de apresentação](docs/ROTEIRO-APRESENTACAO.md)
- [Inventário](docs/INVENTARIO.csv), [créditos de mídia](docs/IMAGE-CREDITS.md) e [matriz de direitos](docs/MATRIZ-DIREITOS-17.md)
- [Handoff do Figma](docs/FIGMA-HANDOFF.md) e [preparação de versionamento](docs/PREPARACAO-SPRINT-17.md)

## Equipe e contribuições

- **Guilherme Dourado Nascimento** — Product Owner, UX/UI Design, Design System e Desenvolvimento.
- **Pedro Viana Santos** — Desenvolvimento, UX/UI Design, Design System e Quality Assurance (QA).
- **Guilherme Rebouças** — Design Templates (Figma), UI Design e Desenvolvimento do Cardápio.

## Créditos, licenciamento e limitações

O PO confirmou os recursos para compartilhamento acadêmico privado. Essa declaração não substitui evidências independentes de licenciamento ou condições de terceiros; consultar o [inventário](docs/INVENTARIO.csv), os [créditos](docs/IMAGE-CREDITS.md) e a [matriz](docs/MATRIZ-DIREITOS-17.md). Fontes sob OFL acompanham seus arquivos de licença. Não há autorização para publicação pública ou uso comercial. A sincronização futura do Figma permanece pendente.

## Figma oficial

[Protótipo G2P Burger & Co.](https://www.figma.com/design/SQloJFtpzJqTohIiZYxkb0/)
