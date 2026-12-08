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
Send-CDP 'Page.navigate' @{url='http://127.0.0.1:18765/demo/cardapio.html'} | Out-Null
Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelectorAll('.menu-product').length===40){clearInterval(t);r(true)}},30);setTimeout(()=>{clearInterval(t);r(false)},5000)})" | Out-Null
Eval "(async()=>{const c=await import('./js/catalog.js');const photos=c.products.filter(p=>p.image); const results=await Promise.all(photos.map(async p=>({id:p.id,status:(await fetch(p.image)).status}))); const links=[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'));return {products:c.products.length,categories:c.categories.length,photos:results,menuProducts:document.querySelectorAll('.menu-product').length,premiumSignature:!!document.querySelector('[data-product=truffle] .signature-badge'),links:links.filter(x=>/pdf|maps|index.html/.test(x))}})()" | ConvertTo-Json -Depth 20 -Compress
$ws.Dispose()
