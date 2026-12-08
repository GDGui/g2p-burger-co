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
Eval "(async()=>{await import('./js/personalize-ui.js').then(m=>m.openPersonalize('classique',document.querySelector('.header-bag[data-ready]')));const lum=h=>{const a=h.match(/\d+/g).slice(0,3).map(Number).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return .2126*a[0]+.7152*a[1]+.0722*a[2]};const check=(name,selector,bg)=>{const e=document.querySelector(selector),f=getComputedStyle(e).color,b=bg||getComputedStyle(e).backgroundColor;const l=[lum(f),lum(b)].sort((a,b)=>b-a);return {name,foreground:f,background:b,ratio:Math.round((l[0]+.05)/(l[1]+.05)*100)/100}};return [check('titulo painel','.personalize-dialog header h2',getComputedStyle(document.querySelector('.personalize-dialog header')).backgroundColor),check('texto essencial','.personalize-essential',getComputedStyle(document.querySelector('.personalize-dialog')).backgroundColor),check('ação principal','.personalize-dialog [data-submit]'),check('restaurar','.personalize-restore',getComputedStyle(document.querySelector('.personalize-dialog')).backgroundColor)]})()" | ConvertTo-Json -Compress -Depth 10
$ws.Dispose()
