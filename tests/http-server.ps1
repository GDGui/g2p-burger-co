param([int]$Port = 18765)
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $Port)
$listener.Start()
Write-Output "Serving $root on http://127.0.0.1:$Port/"
while ($true) {
  $client = $listener.AcceptTcpClient()
  try {
    $stream = $client.GetStream()
    $reader = [IO.StreamReader]::new($stream, [Text.Encoding]::ASCII, $false, 4096, $true)
    $request = $reader.ReadLine()
    while ($reader.ReadLine()) { }
    $target = ($request -split ' ')[1].Split('?')[0]
    $target = [Uri]::UnescapeDataString($target).TrimStart('/')
    if ($target.StartsWith('demo/')) { $target = $target.Substring(5) }
    if (!$target) { $target = 'index.html' }
    $path = [IO.Path]::GetFullPath((Join-Path $root $target))
    if (!$path.StartsWith($root + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase) -or !(Test-Path -LiteralPath $path -PathType Leaf)) { $status='404 Not Found'; $body=[byte[]]@(); $type='text/plain' }
    else { $status='200 OK'; $body=[IO.File]::ReadAllBytes($path); $types=@{'.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.webp'='image/webp'; '.png'='image/png'; '.svg'='image/svg+xml'; '.woff2'='font/woff2'; '.woff'='font/woff'; '.mp4'='video/mp4'; '.pdf'='application/pdf'}; $type=$types[[IO.Path]::GetExtension($path).ToLower()]; if (!$type) { $type='application/octet-stream' } }
    $header=[Text.Encoding]::ASCII.GetBytes("HTTP/1.1 $status`r`nContent-Type: $type`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n")
    $stream.Write($header,0,$header.Length); if (!$request.StartsWith('HEAD ')) { $stream.Write($body,0,$body.Length) }; $stream.Flush()
  } catch { Write-Output "Request error: $_" } finally { $client.Close() }
}
