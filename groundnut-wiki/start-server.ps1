$port = 8080
$root = $PSScriptRoot
$dataDir = Join-Path $root "data"
$dbFile = Join-Path $dataDir "db.json"

if (-not (Test-Path $dataDir)) { New-Item -ItemType Directory -Path $dataDir | Out-Null }
if (-not (Test-Path $dbFile)) { '{"listings":[],"inquiries":[]}' | Set-Content -Path $dbFile -Encoding UTF8 }

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "GroundnutPedia local server running at http://localhost:$port/"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response
    $path = $req.Url.AbsolutePath

    if ($path -eq "/api/listings" -and $req.HttpMethod -eq "GET") {
      $json = Get-Content -Path $dbFile -Raw -Encoding UTF8
      $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
      $res.ContentType = "application/json; charset=utf-8"
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      $res.Close()
      continue
    }

    if (($path -eq "/api/listings" -or $path -eq "/api/inquiries") -and $req.HttpMethod -eq "POST") {
      $reader = New-Object System.IO.StreamReader($req.InputStream, $req.ContentEncoding)
      $body = $reader.ReadToEnd()
      $item = $body | ConvertFrom-Json
      $db = (Get-Content -Path $dbFile -Raw -Encoding UTF8) | ConvertFrom-Json
      if ($path -eq "/api/listings") {
        $db.listings = @($item) + @($db.listings)
      } else {
        $db.inquiries = @($item) + @($db.inquiries)
      }
      ($db | ConvertTo-Json -Depth 10) | Set-Content -Path $dbFile -Encoding UTF8
      $bytes = [System.Text.Encoding]::UTF8.GetBytes('{"ok":true}')
      $res.StatusCode = 201
      $res.ContentType = "application/json; charset=utf-8"
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      $res.Close()
      continue
    }

    if (($path -eq "/api/listings/delete" -or $path -eq "/api/inquiries/delete") -and $req.HttpMethod -eq "POST") {
      $reader = New-Object System.IO.StreamReader($req.InputStream, $req.ContentEncoding)
      $body = $reader.ReadToEnd()
      $payload = $body | ConvertFrom-Json
      $targetId = [string]$payload.id
      $db = (Get-Content -Path $dbFile -Raw -Encoding UTF8) | ConvertFrom-Json
      if ($path -eq "/api/listings/delete") {
        $db.listings = @($db.listings | Where-Object { [string]$_.id -ne $targetId })
      } else {
        $db.inquiries = @($db.inquiries | Where-Object { [string]$_.id -ne $targetId })
      }
      ($db | ConvertTo-Json -Depth 10) | Set-Content -Path $dbFile -Encoding UTF8
      $bytes = [System.Text.Encoding]::UTF8.GetBytes('{"ok":true}')
      $res.StatusCode = 200
      $res.ContentType = "application/json; charset=utf-8"
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
      $res.Close()
      continue
    }

    $rel = if ($path -eq "/") { "index.html" } else { $path.TrimStart("/") }
    $file = Join-Path $root $rel
    if (Test-Path $file -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($file)
      $res.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
      $bytes = [System.IO.File]::ReadAllBytes($file)
      $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $res.StatusCode = 404
    }
    $res.Close()
  }
} finally {
  $listener.Stop()
}
