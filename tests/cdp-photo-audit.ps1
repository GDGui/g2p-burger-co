param([string]$Url = 'http://127.0.0.1:18765/tests/order-bag.html')
$targets = Invoke-RestMethod 'http://127.0.0.1:19222/json/list'
$target = $targets | Where-Object type -eq 'page' | Select-Object -First 1
$ws = [Net.WebSockets.ClientWebSocket]::new()
$ws.ConnectAsync([Uri]$target.webSocketDebuggerUrl, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
$id=0
function Send-CDP([string]$method, $parameters = @{}) {
  $script:id++
  $message = @{id=$script:id; method=$method; params=$parameters} | ConvertTo-Json -Depth 30 -Compress
  $data=[Text.Encoding]::UTF8.GetBytes($message)
  $ws.SendAsync([ArraySegment[byte]]::new($data), [Net.WebSockets.WebSocketMessageType]::Text, $true, [Threading.CancellationToken]::None).GetAwaiter().GetResult()
  do {
    $buffer=[byte[]]::new(1048576); $memory=[IO.MemoryStream]::new()
    do { $part=$ws.ReceiveAsync([ArraySegment[byte]]::new($buffer), [Threading.CancellationToken]::None).GetAwaiter().GetResult(); $memory.Write($buffer,0,$part.Count) } while (!$part.EndOfMessage)
    $response=[Text.Encoding]::UTF8.GetString($memory.ToArray()) | ConvertFrom-Json
  } while ($response.id -ne $script:id)
  if ($response.error) { throw ($response.error | ConvertTo-Json -Compress) }
  return $response.result
}
function Eval([string]$expression) { return Send-CDP 'Runtime.evaluate' @{expression=$expression; awaitPromise=$true; returnByValue=$true} }
Send-CDP 'Page.enable' | Out-Null
Send-CDP 'Runtime.enable' | Out-Null
Send-CDP 'Emulation.setDeviceMetricsOverride' @{width=1200;height=1600;deviceScaleFactor=1;mobile=$false} | Out-Null
Send-CDP 'Page.navigate' @{url='http://127.0.0.1:18765/index.html'} | Out-Null
Eval "(async()=>{const {products}=await import('./js/catalog.js');document.body.innerHTML='';Object.assign(document.body.style,{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'12px',padding:'12px'});for(const p of products.filter(p=>p.image)){const d=document.createElement('div');const i=document.createElement('img');i.src=p.image;i.style.cssText='width:100%;height:300px;object-fit:contain;background:#222';const h=document.createElement('p');h.textContent=p.name;d.append(i,h);document.body.append(d)}await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));return document.images.length})()" | ConvertTo-Json -Compress -Depth 10
$dir=Join-Path (Get-Location) 'tests\capturas-sprint15'; New-Item -ItemType Directory -Force -Path $dir | Out-Null
$shot=Send-CDP 'Page.captureScreenshot' @{format='png';captureBeyondViewport=$true}; [IO.File]::WriteAllBytes((Join-Path $dir 'catalogo-contato.png'),[Convert]::FromBase64String($shot.data))
Send-CDP 'Emulation.clearDeviceMetricsOverride' | Out-Null
$ws.Dispose()
