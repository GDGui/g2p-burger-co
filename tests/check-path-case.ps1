# Confere referências literais locais e a grafia exata de cada caminho.
$root=(Get-Location).Path
$available=@{}; Get-ChildItem -Force -File -Recurse | Where-Object {$_.FullName -notmatch '\\.git\\'} | ForEach-Object { $p=$_.FullName.Substring($root.Length+1).Replace('\','/'); $available[$p.ToLowerInvariant()]=$p }
$issues=@(); $checked=0
foreach($file in (Get-ChildItem index.html,cardapio.html,css,js -File -Recurse)) {
 $content=[IO.File]::ReadAllText($file.FullName)
 $patterns=@('(?:src|href|data-src)\s*=\s*["'']([^"''#?]+)', 'url\(\s*["'']?([^"'')?#]+)', '(?:from\s*|import\s*\()\s*["'']([^"'']+)')
 foreach($pattern in $patterns) { foreach($match in [regex]::Matches($content,$pattern)) {
  $value=$match.Groups[1].Value.Trim(); if($value -match '^(https?:|data:|mailto:|tel:|#)' -or $value -notmatch '[./]') {continue}
  if($value.StartsWith('/')) { $resolved=[IO.Path]::GetFullPath((Join-Path $root $value.TrimStart('/'))) } elseif ($file.Extension -eq '.js' -and $pattern.StartsWith('(?:src')) { $resolved=[IO.Path]::GetFullPath((Join-Path $root $value)) } else { $resolved=[IO.Path]::GetFullPath((Join-Path $file.DirectoryName $value)) }
  if(!$resolved.StartsWith($root+[IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)) {continue}
  $relative=$resolved.Substring($root.Length+1).Replace('\','/'); $key=$relative.ToLowerInvariant(); $checked++
  if(!$available.ContainsKey($key)) { $issues+= "$($file.Name): ausente $relative" } elseif($available[$key] -cne $relative) { $issues+= "$($file.Name): grafia $relative != $($available[$key])" }
 } }
}
"Referências literais verificadas: $checked"; if($issues.Count){$issues|Sort-Object -Unique; exit 1}; 'Sem divergências de grafia nas referências identificadas.'
