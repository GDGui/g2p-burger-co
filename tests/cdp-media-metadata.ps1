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
Send-CDP 'Page.navigate' @{url='http://127.0.0.1:18765/index.html'} | Out-Null
$root=(Get-Location).Path
$paths=@(Get-ChildItem assets/images,assets/videos -Recurse -File | ForEach-Object { $_.FullName.Substring($root.Length+1).Replace('\','/') })
$list=ConvertTo-Json -InputObject $paths -Compress
$js=@"
(async()=>{const paths=$list;return await Promise.all(paths.map(path=>new Promise(resolve=>{let e;if(path.endsWith('.mp4')){e=document.createElement('video');e.preload='metadata';e.onloadedmetadata=()=>resolve({path,dimensions:e.videoWidth+' x '+e.videoHeight,duration:e.duration});}else{e=new Image();e.onload=()=>resolve({path,dimensions:e.naturalWidth+' x '+e.naturalHeight});}e.onerror=()=>resolve({path,error:true});setTimeout(()=>resolve({path,timeout:true}),15000);e.src=path;})))})()
"@
$result=Eval $js
($result | Select-Object -Last 1).result.value | ConvertTo-Json -Depth 10 | Set-Content -Encoding UTF8 (Join-Path $env:TEMP 'g2p-sprint16-media.json')
Get-Content -Raw -Encoding UTF8 (Join-Path $env:TEMP 'g2p-sprint16-media.json')
$ws.Dispose()
