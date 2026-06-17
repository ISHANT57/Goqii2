$json = Get-Content -Raw "E:\Goqii app\goqii2\fetch xhr.har" | ConvertFrom-Json
$entry = $json.log.entries | Where-Object { $_.request.url -match "fetch_all_pro_classes" } | Select-Object -First 1
$body = $entry.response.content.text
$out = "export const CLASS_AVAILABILITY = " + $body + ";"
Out-File -FilePath "E:\Goqii app\goqii2\classAvailability_temp.js" -InputObject $out -Encoding utf8
