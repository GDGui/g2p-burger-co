# A versão anterior dependia de pop-up, bloqueado pelo navegador headless.
# O teste com duas abas reais usa Target.createTarget e permanece em cdp-tabs.ps1.
powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'cdp-tabs.ps1')
