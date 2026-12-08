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
Eval "new Promise(r=>{let t=setInterval(()=>{if(document.querySelector('.menu-proposal .inspiration-playback') && document.querySelector('.signature-badge')){clearInterval(t);r(true)}},30);setTimeout(()=>{clearInterval(t);r(false)},5000)})" | Out-Null
Eval "(async()=>{let f=document.querySelector('.menu-proposal .inspiration-video');f.scrollIntoView({block:'center',behavior:'instant'});let v=f.querySelector('video'),b=f.querySelector('button');let wait=async p=>{let t=Date.now();while(!p()&&Date.now()-t<8000)await new Promise(r=>setTimeout(r,50));return p()};let play=await wait(()=>!v.paused);b.click();let pause=await wait(()=>v.paused);b.click();let resume=await wait(()=>!v.paused);return {play,pause,resume,signature:!!document.querySelector('[data-product=truffle] .signature-badge'),goldenLine:!!document.querySelector('.editorial-signature img') }})()" | ConvertTo-Json -Compress -Depth 10
Send-CDP 'Emulation.setEmulatedMedia' @{features=@(@{name='prefers-reduced-motion';value='reduce'})} | Out-Null
Eval "(async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));let v=document.querySelector('.menu-proposal video');return {reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,paused:v.paused,poster:getComputedStyle(document.querySelector('.proposal-media .inspiration-poster')).display,reflection:getComputedStyle(document.querySelector('.signature-reflection')).animationName}})()" | ConvertTo-Json -Compress -Depth 10
Send-CDP 'Emulation.setEmulatedMedia' @{features=@()} | Out-Null
$ws.Dispose()
