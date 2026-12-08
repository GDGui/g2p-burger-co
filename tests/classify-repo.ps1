$tracked=@(git ls-files); $untracked=@(git ls-files --others --exclude-standard); $paths=@($tracked+$untracked+'docs/CLASSIFICACAO-REPOSITORIO.csv' | Sort-Object -Unique)
$assets=@{}; Import-Csv -Delimiter ';' -Encoding UTF8 docs/INVENTARIO.csv | ForEach-Object {$assets[$_.Arquivo]=$_}
$out=foreach($path in $paths) {
 $present=Test-Path -LiteralPath $path -PathType Leaf; $state=if(!$present){'Rastreado ausente no working tree'}elseif($tracked -contains $path){'Rastreado'}else{'Não rastreado'}
 $class='Código-fonte necessário'; $decision='Candidato a versionamento; revisar diff'
 if($path -eq 'README.md' -or $path -eq 'AGENTS.md' -or $path.StartsWith('docs/')) { $class='Documentação oficial'; $decision='Candidato a versionamento após revisão; sem presumir homologação' }
 elseif($path.StartsWith('assets/')) { $class='Recurso necessário à aplicação'; $decision='Revisar uso e direitos antes de distribuir'; $entry=$assets[$path]; if($entry) { if($entry.'Local de utilização' -like 'Não identificada*') {$class='Arquivo que exige revisão antes de publicação'; $decision='Uso indireto ou necessidade não confirmada; preservar e revisar'}; if($entry.'Situação de publicação' -like 'Publicação autorizada*' -or $entry.'Situação de publicação' -like 'Documento de licença*') {$decision='Candidato a distribuição com licença e condições OFL'} } }
 elseif($path.StartsWith('tests/capturas-sprint15/')) {$class='Evidências de auditoria'; $decision='Preservar; propor cópia externa e decidir versionamento'}
 elseif($path -match '^tests/(personalization|personalize-ui|order-bag)\.(html|js)$' -or $path -eq 'tests/check-path-case.ps1') {$class='Testes automatizados'; $decision='Candidato a versionamento junto ao código'}
 elseif($path -eq 'tests/http-server.ps1') {$class='Testes automatizados'; $decision='Candidato a versionamento para testes locais; não é servidor de produção'}
 elseif($path.StartsWith('tests/')) {$class='Evidências de auditoria'; $decision='Preservar; revisar dependências e decidir versionamento'}
 if(!$present) {$class='Arquivo que exige revisão antes de publicação';$decision='Exclusão anterior pendente de revisão; não restaurar nem remover automaticamente'}
 $right=if($assets[$path]){$assets[$path].'Situação de publicação'}else{''}
 [pscustomobject][ordered]@{Arquivo=$path;Estado=$state;Classificação=$class;Proposta=$decision;Direitos=$right}
}
$out | Export-Csv -NoTypeInformation -Delimiter ';' -Encoding UTF8 docs/CLASSIFICACAO-REPOSITORIO.csv
$out | Group-Object Classificação | Select-Object Name,Count
