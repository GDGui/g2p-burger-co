# Preparação local — Sprint 17

## Estado atual — 08/12/2026

A entrega privada foi versionada em `v2.0.0-academic-final` e a Sprint 17 foi homologada sem ressalvas para a entrega acadêmica privada. A preparação e as propostas abaixo são registros históricos, não instruções atuais de commit ou tag. Publicação pública continua sem autorização e condicionada à comprovação de direitos e validações aplicáveis.

No momento da proposta, ela não autorizava commit, push, publicação ou alteração de visibilidade; as Sprints 14–16 ainda não estavam homologadas.

## Estado observado

- Branch `develop`; 83 caminhos rastreados e 62 não rastreados na verificação local. Há alterações anteriores e exclusões já presentes no working tree, que precisam ser revisadas sem reversão automática.
- Área de trabalho sem `.git`: aproximadamente 53,2 MB; `.git`: aproximadamente 52,8 MB. Maiores arquivos: vídeo Nossa Inspiração 20.133.064 bytes e Cardápio PDF 8.568.999 bytes; cada arquivo está abaixo de 100 MB. O tamanho não implica autorização de publicação.
- `.gitignore` já cobre `.env`, variantes, arquivos temporários, ZIPs, `node_modules`, backups e originais. A busca local por padrões selecionados de chaves privadas, AWS, OpenAI e GitHub não encontrou correspondências; não é auditoria exaustiva de segredos.
- As capturas e os scripts CDP em `tests/` são evidências de auditoria; exigem revisão antes de decidir se serão versionados. As três suítes HTML/JS e o servidor local são candidatos a integrar o projeto; verificar portabilidade e uso antes de versionar. Não excluir evidências automaticamente.

## Proposta para revisão

1. Revisar `git status --short --untracked-files=all` e o diff completo, inclusive ativos removidos anteriormente e todo conteúdo ainda não rastreado. Decidir separadamente quais evidências de teste serão preservadas no repositório.
2. Resolver direitos e autoria em `IMAGE-CREDITS.md` e `INVENTARIO.csv`, principalmente Signature Steam, Golden Fresh, identidade e mídias com vínculo incompleto. O catálogo visual e o PDF incorporam mídias: a revisão inclui também documentos derivados.
3. Finalizar as verificações abertas em `PERSONALIZACAO.md`, preservar a versão acadêmica congelada e obter as homologações necessárias.
4. Validar o site por HTTP no caminho de subdiretório real da hospedagem, incluindo links, mídias, persistência e testes em navegadores/dispositivos. A simulação `/demo/` local não garante o comportamento da hospedagem definitiva.
5. Somente após autorização específica, preparar uma seleção revisável dos arquivos e propor commit, envio e publicação. Não mudar visibilidade do repositório sem autorização.

## Proposta concreta de versão V2 — Sprint 17.1

Na proposta anterior de 96 caminhos, 15 capturas eram incluídas como evidência. `ARQUIVOS-V2.txt` relaciona agora os 81 caminhos de alterações propostos para o pacote de release, incluindo as duas exclusões anteriores e as mídias ainda dependentes de esclarecimento. As capturas permanecem no backup e fora do pacote. A lista é uma proposta, não prova autorização de distribuição nem representa o índice parcial atual; revisar o diff antes de qualquer commit autorizado.

- **Escopo:** Home e Cardápio, catálogo de 40 produtos, Personalize, Order Bag, persistência local e finalização demonstrativa; sem backend ou pagamento. Incluir código, recursos indispensáveis, fontes com OFL, PDFs autorizados, documentação e três suítes de navegador. A relação individual e o estado atual estão em `CLASSIFICACAO-REPOSITORIO.csv`; itens com direitos pendentes precisam de decisão antes de qualquer publicação.
- **Evidências:** capturas e scripts especializados de auditoria podem ser guardados fora da distribuição pública, em cópia com hashes e índice. Não removê-los do workspace sem autorização. O servidor e as suítes são candidatos a versionamento após revisão de portabilidade.
- **Mensagem sugerida:** `feat: add digital menu and demonstrative order experience`. **Tag sugerida após validação:** `v2.0.0`; o nome não implica que a versão esteja aprovada ou pronta para uso comercial.
- **Versão anterior:** a tag anotada local `v1.0.0-academic` aponta para o commit `e3d06f4c6d6dd6b379408fb7b35e932f9784378d`. Preservar a tag e o commit, sem reescrevê-los. O working tree atual contém mudanças não commitadas que a tag não captura.
- **Backup antes de qualquer operação futura:** obter cópia íntegra do workspace atual, incluindo arquivos rastreados, não rastreados e histórico `.git`, em destino externo escolhido pelo responsável; incluir evidências e inventário, conferir existência, tamanhos e hashes de arquivos críticos e testar a leitura da cópia. Um bundle Git sozinho não inclui alterações não commitadas nem arquivos não rastreados. Não sobrepor backups existentes.
- **Recuperação:** trabalhar a partir de uma cópia verificada do backup, validar a tag acadêmica e o conteúdo não commitado e comparar hashes antes de retomar. Não substituir o workspace atual sem decisão explícita.
- **Integração futura:** depois de revisar o diff e os arquivos classificados, resolver direitos e obter homologação e autorização específicas, criar commit(s) em `develop`, validar a versão exata e propor integração revisável para `main`. A escolha e execução do merge, tag, push ou deploy dependem de autorização específica.
- **Publicação:** resolver a [matriz de direitos](MATRIZ-DIREITOS-17.md), conteúdo incorporado nos PDFs, autoria e acesso a fontes; completar checklist de dispositivos, acessibilidade e fidelidade; testar o subdiretório real; obter autorização expressa de publicação e manter a visibilidade escolhida pelo responsável.
