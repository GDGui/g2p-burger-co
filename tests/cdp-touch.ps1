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
Send-CDP 'Emulation.setDeviceMetricsOverride' @{width=390;height=844;deviceScaleFactor=1;mobile=$true} | Out-Null
Send-CDP 'Emulation.setTouchEmulationEnabled' @{enabled=$true;maxTouchPoints=1} | Out-Null
Send-CDP 'Page.navigate' @{url='http://127.0.0.1:18765/demo/index.html'} | Out-Null
Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelector('.header-bag[data-ready]')){clearInterval(t);r(true)}},30);setTimeout(()=>{clearInterval(t);r(false)},5000)})" | Out-Null
$box=(Eval "(()=>{const r=document.querySelector('.header-bag[data-ready]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()" | Select-Object -Last 1).result.value
Send-CDP 'Input.dispatchTouchEvent' @{type='touchStart';touchPoints=@(@{x=$box.x;y=$box.y})} | Out-Null
Send-CDP 'Input.dispatchTouchEvent' @{type='touchEnd';touchPoints=@()} | Out-Null
Eval "({opened:!!document.querySelector('.order-bag[open]'),viewport:innerWidth,touchPoints:navigator.maxTouchPoints})" | ConvertTo-Json -Depth 10 -Compress
Eval "document.querySelector('.order-bag').close()" | Out-Null
Send-CDP 'Emulation.setTouchEmulationEnabled' @{enabled=$false} | Out-Null
Send-CDP 'Emulation.clearDeviceMetricsOverride' | Out-Null
$ws.Dispose()
