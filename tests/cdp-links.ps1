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
foreach($page in @('index.html','cardapio.html')) {
 Send-CDP 'Page.navigate' @{url="http://127.0.0.1:18765/demo/$page"} | Out-Null
 Eval "new Promise(r=>{const t=setInterval(()=>{if(document.readyState==='complete' && document.querySelector('.header-bag[data-ready]')){clearInterval(t);r(true)}},30);setTimeout(()=>{clearInterval(t);r(false)},7000)})" | Out-Null
 $js=@"
(async()=>{const nodes=[...document.querySelectorAll('[src], [data-src], a[href], link[href]')];const urls=[...new Set(nodes.flatMap(n=>[n.getAttribute('src'),n.getAttribute('data-src'),n.getAttribute('href')].filter(Boolean)).map(v=>new URL(v,location.href)).filter(u=>u.origin===location.origin&&u.protocol.startsWith('http')).map(u=>u.href.split('#')[0]))];const results=await Promise.all(urls.map(async url=>{try{return {url,status:(await fetch(url,{method:'HEAD'})).status}}catch(e){return {url,error:String(e)}}}));const fragments=[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(x=>x.length>1&&!document.getElementById(decodeURIComponent(x.slice(1))));return {page:location.pathname,checked:results.length,errors:results.filter(x=>x.error||x.status>=400),missingFragments:[...new Set(fragments)]}})()
"@
 Eval $js | ConvertTo-Json -Compress -Depth 20
}
$ws.Dispose()
