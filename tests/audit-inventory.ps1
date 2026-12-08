$root=(Get-Location).Path
$old=@(Import-Csv -Encoding UTF8 -Delimiter ';' docs/INVENTARIO.csv)
$media=Get-Content -Raw -Encoding UTF8 (Join-Path $env:TEMP 'g2p-sprint16-media.json') | ConvertFrom-Json
$sourceFiles=@(Get-ChildItem index.html,cardapio.html,css,js -File -Recurse | ForEach-Object { [pscustomobject]@{Path=$_.FullName.Substring($root.Length+1).Replace('\','/');Text=[IO.File]::ReadAllText($_.FullName)} })
$files=@(Get-ChildItem assets -File -Recurse)
$existing=@{}; foreach($row in $old) { if($row.Arquivo) {$existing[$row.Arquivo]=$row} }
$output=@()
foreach($file in $files) {
 $path=$file.FullName.Substring($root.Length+1).Replace('\','/'); $previous=$existing[$path]; $meta=$media | Where-Object path -eq $path | Select-Object -First 1
 $origin='Não documentada'; $author='Não informado'; $url=''; $evidence='Não localizada'; $changes='Não documentadas'; $rights='Origem ou direitos não comprovados'
 if($previous) {
   if($previous.'Fonte candidata') {$origin=$previous.'Fonte candidata'; if($origin -match '^https?://') {$url=$origin}}
   if($previous.Autor) {$author=$previous.Autor}; if($previous.Direitos) {$evidence=$previous.Direitos}; if($previous.Observação) {$changes=$previous.Observação}
   if($previous.Direitos -match 'Fonte documentada|licença grátis|IA generativa|Pexels|Unsplash|mapa fictício|página individual inacessível|associação ao arquivo pendente|Preservadas pendências|Direitos de publicação pendentes') { $rights='Autorização condicionada ou documentação incompleta' }
 }
 if($file.Extension -eq '.woff2') { $license=Join-Path $file.DirectoryName 'OFL.txt'; $first=Get-Content -Encoding UTF8 $license | Select-Object -First 1; $author=$first; $origin='Fonte local; projeto indicado no arquivo OFL'; $evidence='SIL Open Font License 1.1; ver OFL.txt ao lado da fonte'; $changes='Subconjunto WOFF2 local; detalhes de conversão não informados'; $rights='Publicação autorizada com evidência, sujeita à licença OFL' }
 if($file.Name -eq 'OFL.txt') { $author=Get-Content -Encoding UTF8 $file.FullName | Select-Object -First 1; $origin='Texto de licença fornecido com a família de fonte'; $evidence='SIL Open Font License 1.1'; $changes='Documento de licença local'; $rights='Documento de licença; não contabilizado como mídia' }
 if($path -match 'signature-horizontal-uncropped') { $origin='Derivado de signature-horizontal-default.svg'; $changes='ViewBox ampliado de 58 para 60 px, conforme CHANGELOG'; $evidence='Direitos da identidade original não comprovados' }
 if($path -match 'logo-header-circular-mask') { $origin='Máscara derivada da marca circular'; $changes='Máscara raster do aro Golden Flow'; $evidence='Direitos da marca original não comprovados' }
 if($path -match 'logo-footer.webp') { $origin='Variante WebP de logo-footer.png'; $changes='Conversão para WebP'; $evidence='Direitos da identidade original não comprovados' }
 if($path -match 'nossa-proposta-video-poster') { $origin='Poster local da seção Nossa Proposta'; $changes='Poster integrado antes da auditoria; extração não comprovada'; $evidence='Origem e direitos do quadro não comprovados' }
 $locations=@($sourceFiles | Where-Object { $_.Text.Contains($file.Name) } | ForEach-Object { $_.Path }) -join ', '
 if(!$locations) {$locations='Não identificada por busca literal; verificar referências indiretas'}
 $dimensions=if($meta.dimensions) {$meta.dimensions} else {'Não aplicável ou não apurado'}; if($meta.duration) {$dimensions += ('; '+$meta.duration+' s')}
 $hash=(Get-FileHash -LiteralPath $file.FullName -Algorithm SHA256).Hash.ToLower()
 $output += [pscustomobject][ordered]@{Arquivo=$path;Original=if($previous){$previous.Original}else{''};'Validação de uso'=if($previous){$previous.'Validação de uso'}else{''};'Fonte candidata'=$origin;Autor=$author;Direitos=if($previous){$previous.Direitos}else{$evidence};Observação=$changes;'SHA-256'=$hash;Bytes=$file.Length;Tipo=$file.Extension.TrimStart('.').ToUpper();'Dimensões ou duração'=$dimensions;'URL original'=$url;'Evidência de licença ou autorização'=$evidence;'Local de utilização'=$locations;'Situação de publicação'=$rights;'Estado do arquivo'='Presente'}
 $existing.Remove($path)
}
foreach($row in $existing.Values) { $output += [pscustomobject][ordered]@{Arquivo=$row.Arquivo;Original=$row.Original;'Validação de uso'=$row.'Validação de uso';'Fonte candidata'=$row.'Fonte candidata';Autor=$row.Autor;Direitos=$row.Direitos;Observação=$row.Observação;'SHA-256'=$row.'SHA-256';Bytes=$row.Bytes;Tipo='Histórico';'Dimensões ou duração'='Não apurado';'URL original'='';'Evidência de licença ou autorização'=$row.Direitos;'Local de utilização'='Registro histórico';'Situação de publicação'='Não avaliado: arquivo ausente';'Estado do arquivo'='Ausente ou registro histórico'} }
$output | Sort-Object Arquivo | Export-Csv -NoTypeInformation -Encoding UTF8 -Delimiter ';' docs/INVENTARIO.csv
$output | Where-Object 'Estado do arquivo' -eq 'Presente' | Group-Object 'Situação de publicação' | Select-Object Name,Count
