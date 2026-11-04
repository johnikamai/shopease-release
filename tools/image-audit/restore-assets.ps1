param([switch]$Apply, [switch]$SupersededPackagesOnly, [switch]$QualityUpgradesOnly, [switch]$RightsHeldOnly)
$ErrorActionPreference='Stop'
$repoRoot=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../..'))
$publicRoot=[IO.Path]::GetFullPath((Join-Path $repoRoot 'frontend/public'))
if (@(@($SupersededPackagesOnly,$QualityUpgradesOnly,$RightsHeldOnly) | Where-Object { $_ }).Count -gt 1) { throw 'Choose one archive scope.' }
$archiveDirectory=if ($RightsHeldOnly) { 'rights-held-assets' } elseif ($QualityUpgradesOnly) { 'quality-superseded-assets' } elseif ($SupersededPackagesOnly) { 'superseded-package-assets' } else { 'retired-assets' }
$archiveRoot=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot $archiveDirectory))
$rows=Get-Content -LiteralPath (Join-Path $PSScriptRoot ($archiveDirectory+'.json')) -Raw | ConvertFrom-Json
$copies=@()
foreach ($row in $rows) {
 $source=[IO.Path]::GetFullPath((Join-Path $repoRoot $row.archivedPath))
 $target=[IO.Path]::GetFullPath((Join-Path $publicRoot $row.originalUrl.TrimStart('/')))
 if (!$source.StartsWith($archiveRoot+[IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase) -or !$target.StartsWith($publicRoot+[IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)) { throw 'Restore path escaped its checked root.' }
 if ((Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash.ToLowerInvariant() -ne $row.sha256) { throw "Archive checksum mismatch: $($row.originalUrl)" }
 if (Test-Path -LiteralPath $target) {
  if ((Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash.ToLowerInvariant() -ne $row.sha256) { throw "Existing later asset differs: $($row.originalUrl). Nothing was copied." }
 } else { $copies += [pscustomobject]@{source=$source;target=$target;sha256=$row.sha256} }
}
Write-Output "Verified $($rows.Count) archived files; $($copies.Count) absent original paths."
if (!$Apply) { Write-Output 'Read-only check completed. Use -Apply only for an intended asset rollback.'; return }
foreach ($copy in $copies) {
 New-Item -ItemType Directory -Force -Path ([IO.Path]::GetDirectoryName($copy.target)) | Out-Null
 Copy-Item -LiteralPath $copy.source -Destination $copy.target -ErrorAction Stop
 if ((Get-FileHash -LiteralPath $copy.target -Algorithm SHA256).Hash.ToLowerInvariant() -ne $copy.sha256) { throw 'Restored asset failed checksum verification.' }
}
Write-Output "Restored $($copies.Count) files. The archive and database were not changed."
