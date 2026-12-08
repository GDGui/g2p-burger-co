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
Send-CDP 'Page.navigate' @{url='http://127.0.0.1:18765/demo/index.html'} | Out-Null
Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelector('.header-bag[data-ready]')){clearInterval(t);r(true)}},30);setTimeout(()=>{clearInterval(t);r(false)},5000)})" | Out-Null
Eval "(async()=>{const {openPersonalize}=await import('./js/personalize-ui.js');openPersonalize('classique',document.querySelector('.header-bag[data-ready]'));document.querySelector('.personalize-counter button:last-child').click(); const restore=document.querySelector('.personalize-restore');restore.focus();restore.click();return {confirm:!!document.querySelector('.g2p-confirm[open]'),focus:document.activeElement.textContent}})()" | ConvertTo-Json -Compress -Depth 10
Send-CDP 'Input.dispatchKeyEvent' @{type='keyDown';key='Tab';code='Tab';windowsVirtualKeyCode=9} | Out-Null
Send-CDP 'Input.dispatchKeyEvent' @{type='keyUp';key='Tab';code='Tab';windowsVirtualKeyCode=9} | Out-Null
Eval "({focus:document.activeElement.textContent,inside:document.querySelector('.g2p-confirm').contains(document.activeElement)})" | ConvertTo-Json -Compress -Depth 10
Send-CDP 'Input.dispatchKeyEvent' @{type='keyDown';key='Escape';code='Escape';windowsVirtualKeyCode=27} | Out-Null
Eval "({beforeUp:[...document.querySelectorAll('dialog')].map(d=>({class:d.className,open:d.open})),focus:document.activeElement.textContent})" | ConvertTo-Json -Compress -Depth 10
Send-CDP 'Input.dispatchKeyEvent' @{type='keyUp';key='Escape';code='Escape';windowsVirtualKeyCode=27} | Out-Null
Eval "new Promise(r=>{let t=setInterval(()=>{if(!document.querySelector('.g2p-confirm[open]')){clearInterval(t);r({personalize:!!document.querySelector('.personalize-dialog[open]'),focus:document.activeElement.textContent})}},20);setTimeout(()=>{clearInterval(t);r('timeout')},3000)})" | ConvertTo-Json -Compress -Depth 10
$ws.Dispose()
