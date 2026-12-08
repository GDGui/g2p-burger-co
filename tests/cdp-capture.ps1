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
$dir=Join-Path (Get-Location) 'tests\capturas-sprint15'
foreach ($width in @(390,1440)) {
 Send-CDP 'Emulation.setDeviceMetricsOverride' @{width=$width;height=900;deviceScaleFactor=1;mobile=$false} | Out-Null
 Send-CDP 'Page.navigate' @{url='http://127.0.0.1:18765/demo/cardapio.html'} | Out-Null
 Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelector('.header-bag[data-ready]')){clearInterval(t);r(true)}},30);setTimeout(()=>{clearInterval(t);r(false)},5000)})" | Out-Null
 Eval "(async()=>{const {openPersonalize}=await import('./js/personalize-ui.js');openPersonalize('hazelnut',document.querySelector('.header-bag[data-ready]'));return true})()" | Out-Null
 Eval "Promise.all(document.querySelector('dialog[open]').getAnimations({subtree:true}).map(a=>a.finished.catch(()=>{})))" | Out-Null
 $shot=Send-CDP 'Page.captureScreenshot' @{format='png';captureBeyondViewport=$false}; [IO.File]::WriteAllBytes((Join-Path $dir "personalize-$width.png"),[Convert]::FromBase64String($shot.data))
 Eval "new Promise(r=>{let d=document.querySelector('.personalize-dialog');d.addEventListener('close',r,{once:true});d.close()})" | Out-Null
 Eval "(async()=>{const b=(await import('./js/order-bag.js')).orderBag;const {originalConfiguration}=await import('./js/personalization.js');b.clear();b.add(originalConfiguration('classique'));b.add(originalConfiguration('hazelnut'));b.add(originalConfiguration('golden-fresh'));document.querySelector('.header-bag[data-ready]').click();return true})()" | Out-Null
 Eval "Promise.all(document.querySelector('dialog[open]').getAnimations({subtree:true}).map(a=>a.finished.catch(()=>{})))" | Out-Null
 $shot=Send-CDP 'Page.captureScreenshot' @{format='png';captureBeyondViewport=$false}; [IO.File]::WriteAllBytes((Join-Path $dir "sacola-$width.png"),[Convert]::FromBase64String($shot.data))
 Eval "(async()=>{(await import('./js/order-bag.js')).orderBag.clear();document.querySelector('.order-bag').close();return true})()" | Out-Null
}
Send-CDP 'Emulation.clearDeviceMetricsOverride' | Out-Null
$ws.Dispose()
