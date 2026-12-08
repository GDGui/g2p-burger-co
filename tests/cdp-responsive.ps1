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
$dir=Join-Path (Get-Location) 'tests\capturas-sprint15'; New-Item -ItemType Directory -Force -Path $dir | Out-Null
foreach ($width in @(320,360,390,430,768,1024,1440,1920)) {
  Send-CDP 'Emulation.setDeviceMetricsOverride' @{width=$width;height=900;deviceScaleFactor=1;mobile=$false} | Out-Null
  foreach ($page in @('index.html','cardapio.html')) {
    Send-CDP 'Page.navigate' @{url="http://127.0.0.1:18765/demo/$page"} | Out-Null
    $ready=Eval "new Promise(resolve=>{const start=Date.now(); const t=setInterval(()=>{if(document.querySelector('.header-bag[data-ready]') && ($([bool]($page -eq 'index.html') | ForEach-Object { $_.ToString().ToLower() }) ? document.querySelector('.favorites[data-enhanced]') : document.querySelector('.menu-product'))){clearInterval(t);resolve(true)}else if(Date.now()-start>6000){clearInterval(t);resolve(false)}},30)})"
    $result=Eval "(async()=>{const views=[]; const measure=(name)=>{const d=document.querySelector('dialog[open]');const foot=d?.querySelector('footer');views.push({name,viewport:innerWidth,bodyOverflow:document.documentElement.scrollWidth>innerWidth,dialogOverflow:d?d.scrollWidth>d.clientWidth:false,footerVisible:foot?foot.getBoundingClientRect().bottom<=innerHeight+1:null})}; measure('page'); const source=document.querySelector('.header-bag[data-ready]'); source.click();measure('bag'); let d=document.querySelector('.order-bag[open]'); await new Promise(r=>{d.addEventListener('close',r,{once:true});d.close()}); const {openPersonalize}=await import('./js/personalize-ui.js');openPersonalize('classique',source);measure('personalize');d=document.querySelector('.personalize-dialog[open]'); await new Promise(r=>{d.addEventListener('close',r,{once:true});d.close()});return views})()"
    "$width $page $($result | ConvertTo-Json -Compress -Depth 10)"
    if ($width -in @(390,1440)) { $shot=Send-CDP 'Page.captureScreenshot' @{format='png';captureBeyondViewport=$false}; [IO.File]::WriteAllBytes((Join-Path $dir "$($page.Replace('.html',''))-$width.png"),[Convert]::FromBase64String($shot.data)) }
  }
}
Send-CDP 'Emulation.clearDeviceMetricsOverride' | Out-Null
$ws.Dispose()
