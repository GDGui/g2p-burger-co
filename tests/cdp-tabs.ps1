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
Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelector('.menu-product button')&&document.querySelector('.header-bag[data-ready]')){clearInterval(t);r(true)}},30);setTimeout(()=>{clearInterval(t);r(false)},5000)})" | Out-Null
Eval "(async()=>{const b=(await import('./js/order-bag.js')).orderBag;b.clear();document.querySelector('.menu-product button').click();const d=document.querySelector('.personalize-dialog');d.querySelector('[data-submit]').click();return b.snapshot().count})()" | ConvertTo-Json -Compress -Depth 10
$first=$ws
$created=Send-CDP 'Target.createTarget' @{url='http://127.0.0.1:18765/demo/index.html'}
$target2=(Invoke-RestMethod 'http://127.0.0.1:19222/json/list') | Where-Object id -eq $created.targetId
$ws=[Net.WebSockets.ClientWebSocket]::new(); $ws.ConnectAsync([Uri]$target2.webSocketDebuggerUrl,[Threading.CancellationToken]::None).GetAwaiter().GetResult() | Out-Null
Send-CDP 'Runtime.enable' | Out-Null
Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelector('.header-bag-count')?.textContent==='1'){clearInterval(t);r('entre páginas: 1')}},30);setTimeout(()=>{clearInterval(t);r('TIMEOUT')},5000)})" | ConvertTo-Json -Compress -Depth 10
Eval "(async()=>{const b=(await import('./js/order-bag.js')).orderBag;b.add(b.snapshot().items[0]);return b.snapshot().count})()" | ConvertTo-Json -Compress -Depth 10
$second=$ws; $ws=$first
Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelector('.header-bag-count')?.textContent==='2'){clearInterval(t);r('sincronização: 2')}},30);setTimeout(()=>{clearInterval(t);r('TIMEOUT')},5000)})" | ConvertTo-Json -Compress -Depth 10
Send-CDP 'Page.reload' @{} | Out-Null
Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelector('.header-bag-count')?.textContent==='2'){clearInterval(t);r('reload: 2')}},30);setTimeout(()=>{clearInterval(t);r('TIMEOUT')},5000)})" | ConvertTo-Json -Compress -Depth 10
Eval "(async()=>{(await import('./js/order-bag.js')).orderBag.clear();return true})()" | Out-Null
Send-CDP 'Target.closeTarget' @{targetId=$created.targetId} | Out-Null
$second.Dispose(); $first.Dispose()
