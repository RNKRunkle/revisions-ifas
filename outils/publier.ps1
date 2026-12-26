<#
  Publie la copie hors ligne de « Révisions IFAS » sur GitHub Pages.

  Ce que fait le script :
   1. copie les fichiers du site depuis ton dossier (par défaut Documents\IFAS\Bloc 2\site) ;
   2. adapte index.html pour la copie : polices et three.js en local, bouton Signaler
      renvoyé vers le site principal, adresse mail retirée, installation sur l'écran d'accueil ;
   3. refait la liste des fichiers gardés hors ligne (sw.js) ;
   4. envoie le tout sur GitHub (git add, commit, push).

  Utilisation : double-clic sur publier.cmd (même dossier).
  Options : -Source "chemin du site"   -SansGit (prépare sans envoyer)
#>
param(
  [string]$Source = (Join-Path $env:USERPROFILE 'Documents\IFAS\Bloc 2\site'),
  [string]$Depot = (Split-Path -Parent $PSScriptRoot),
  [switch]$SansGit
)
$ErrorActionPreference = 'Stop'
$SITE_PRINCIPAL = 'https://claude.ai/artifact/2Y8CKp1kNWrkxnSWEnRoFx'
$THREE_VERSION = '0.170.0'
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Stop-Erreur([string]$msg) {
  Write-Host ''
  Write-Host "ERREUR : $msg" -ForegroundColor Red
  Write-Host 'Rien n''a été envoyé. Demande à Claude d''adapter le script si le site a changé.' -ForegroundColor Red
  exit 1
}
function Lire([string]$p) { [System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8) }
function Ecrire([string]$p, [string]$t) { [System.IO.File]::WriteAllText($p, $t, $utf8) }
# Remplace un motif qui doit apparaître exactement $n fois (sinon on s'arrête)
function Remplacer([string]$texte, [string]$motif, [string]$par, [string]$quoi, [int]$n = 1) {
  $nb = [regex]::Matches($texte, $motif).Count
  if ($nb -ne $n) { Stop-Erreur "index.html : « $quoi » trouvé $nb fois au lieu de $n." }
  $ev = [System.Text.RegularExpressions.MatchEvaluator] { param($m) $par }.GetNewClosure()
  return [regex]::Replace($texte, $motif, $ev)
}

Write-Host "Source : $Source"
Write-Host "Dépôt  : $Depot"
if (-not (Test-Path (Join-Path $Source 'index.html'))) { Stop-Erreur "index.html introuvable dans $Source" }
if (-not (Test-Path (Join-Path $Depot 'manifest.webmanifest'))) { Stop-Erreur "le dossier du dépôt n'est pas le bon : $Depot" }

# ---------- 1. Copie des fichiers ----------
Write-Host '1/4 Copie des fichiers du site...'
Get-ChildItem -Path $Depot -File | Where-Object { $_.Extension -in '.js', '.json', '.html' -and $_.Name -ne 'sw.js' } | Remove-Item -Force
$imgDepot = Join-Path $Depot 'img'
if (Test-Path $imgDepot) { Remove-Item $imgDepot -Recurse -Force }
New-Item -ItemType Directory -Force -Path $imgDepot | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $Depot 'fonts') | Out-Null
Get-ChildItem -Path $Source -File | Where-Object { $_.Extension -in '.js', '.json', '.html' } | Copy-Item -Destination $Depot -Force
if (Test-Path (Join-Path $Source 'img')) { Get-ChildItem (Join-Path $Source 'img') -File | Copy-Item -Destination $imgDepot -Force }
if (Test-Path (Join-Path $Source 'fonts')) { Get-ChildItem (Join-Path $Source 'fonts') -File | Copy-Item -Destination (Join-Path $Depot 'fonts') -Force }
# Les PDF de cours (dossier cours/) ne sont pas dans la copie : liste vide, le bouton « Mes cours » se cache.
$cl = Join-Path $Depot 'cours-liste.js'
if (Test-Path $cl) { [System.IO.File]::WriteAllText($cl, "/* Copie hors ligne : les PDF de cours sont seulement sur le site principal. */`nwindow.COURS=[];`n", (New-Object System.Text.UTF8Encoding($false))) }

# ---------- 2. Adaptation de index.html ----------
Write-Host '2/4 Adaptation pour la copie hors ligne...'
$idx = Join-Path $Depot 'index.html'
$h = Lire $idx

# Polices Google -> copie locale
$h = Remplacer $h '<link[^>]*fonts\.googleapis\.com[^>]*>\s*' '' 'liens Google Fonts' 2
# three.js : CDN -> copie locale (vendor/three)
$v = [regex]::Matches($h, 'cdn\.jsdelivr\.net/npm/three@([0-9.]+)/') | ForEach-Object { $_.Groups[1].Value } | Select-Object -Unique
if ($v -ne $THREE_VERSION) { Stop-Erreur "le site utilise three.js $v, la copie locale est en $THREE_VERSION." }
$h = Remplacer $h 'https://cdn\.jsdelivr\.net/npm/three@[0-9.]+/build/' './vendor/three/' 'three.js (build)'
$h = Remplacer $h 'https://cdn\.jsdelivr\.net/npm/three@[0-9.]+/examples/' './vendor/three/examples/' 'three.js (addons)'
# Signalements : pas d'envoi ici, adresse mail retirée
$h = Remplacer $h 'const rpAddr=\(\)=>[^;\r\n]*;' 'const rpAddr=()=>'''';' 'adresse des signalements'
$h = Remplacer $h '<p class="pn-note">Le signalement contient[^<]*</p>' ('<p class="pn-note hl-rp">Cette copie hors ligne n''envoie pas les signalements. Pour signaler cette question, ouvre le <a href="' + $SITE_PRINCIPAL + '" target="_blank" rel="noopener">site principal</a> (connexion Internet nécessaire).</p>') 'texte du signalement'
# En-tête : polices locales, installation sur l'écran d'accueil
$tete = @"
<link rel="stylesheet" href="fonts/atkinson.css">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0f6684">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<style>#report .rp-opts,#report .rp-com,#rpCom,#rpSend{display:none!important}#foot .hl-note{margin:.5em 0 0}</style>
</head>
"@
$h = Remplacer $h '</head>' $tete 'balise </head>'
# Bas de page + mode hors ligne (service worker)
$pied = @"
<script>(function(){var f=document.getElementById('foot');if(f){var p=document.createElement('p');p.className='hl-note';p.innerHTML='Copie hors ligne. Pour signaler une question, utilise le <a href="$SITE_PRINCIPAL" target="_blank" rel="noopener">site principal<\/a>.';f.appendChild(p)}
if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(e){console.warn('Mode hors ligne indisponible',e)})})})();</script>
</body>
"@
$h = Remplacer $h '</body>' $pied 'balise </body>'
Ecrire $idx $h

# Modules three.js utilisés par le site : chacun doit exister dans vendor/ (sinon le corps 3D casse)
foreach ($f in Get-ChildItem -Path $Depot -File -Filter '*.js') {
  foreach ($m in [regex]::Matches((Lire $f.FullName), "from\s+['""]three/addons/([^'""]+)['""]")) {
    $mod = 'vendor/three/examples/jsm/' + $m.Groups[1].Value
    if (-not (Test-Path (Join-Path $Depot $mod))) { Stop-Erreur "$($f.Name) utilise $mod, absent de la copie : ajoute-le depuis three.js $THREE_VERSION." }
  }
}

# Prénom retiré des commentaires du code
foreach ($f in Get-ChildItem -Path $Depot -File -Filter '*.js') {
  $t = Lire $f.FullName
  $t2 = [regex]::Replace($t, '/\*[^*]*Corentin[^*]*\*/', '/* */')
  if ($t2 -ne $t) { Ecrire $f.FullName $t2 }
}

# ---------- Vérifications (rien de personnel, rien d'externe) ----------
$textes = Get-ChildItem -Path $Depot -File -Recurse | Where-Object { $_.FullName -notmatch '[\\/]\.git[\\/]' -and $_.Extension -in '.js', '.json', '.html', '.css', '.webmanifest' }
foreach ($f in $textes) {
  $t = Lire $f.FullName
  if ($t -match 'String\.fromCharCode\(\.\.\.\[') { Stop-Erreur "$($f.Name) contient encore l'adresse cachée des signalements." }
  if ($t -match '[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z0-9.-]*[A-Za-z]{2,}') { Stop-Erreur "$($f.Name) contient une adresse mail ($($Matches[0]))." }
  if ($t -match 'fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr') { Stop-Erreur "$($f.Name) charge encore un fichier depuis Internet." }
  if ($t -match 'Corentin') { Write-Host "  Attention : « Corentin » apparaît encore dans $($f.Name)." -ForegroundColor Yellow }
}

# ---------- 3. Liste des fichiers hors ligne (sw.js) ----------
Write-Host '3/4 Liste des fichiers gardés hors ligne...'
$racine = (Resolve-Path $Depot).Path.TrimEnd('\', '/')
$liste = Get-ChildItem -Path $Depot -File -Recurse | Where-Object {
  $rel = $_.FullName.Substring($racine.Length + 1) -replace '\\', '/'
  -not ($rel -match '^(\.git/|outils/)' -or $rel -in 'sw.js', 'LISEZMOI.md', 'README.md', '.nojekyll', '.gitattributes' -or $rel -match '/LICENSE$')
} | Sort-Object FullName
$empreintes = New-Object System.Text.StringBuilder
$noms = @()
$total = 0
foreach ($f in $liste) {
  $rel = $f.FullName.Substring($racine.Length + 1) -replace '\\', '/'
  $noms += $rel
  $total += $f.Length
  [void]$empreintes.Append($rel + ':' + (Get-FileHash $f.FullName -Algorithm SHA256).Hash + "`n")
}
$sha = [System.Security.Cryptography.SHA256]::Create()
$version = (($sha.ComputeHash($utf8.GetBytes($empreintes.ToString())) | ForEach-Object { $_.ToString('x2') }) -join '').Substring(0, 12)
$json = '[' + ((@('./') + $noms | ForEach-Object { "'" + $_ + "'" }) -join ', ') + ']'
$sw = (Lire (Join-Path $PSScriptRoot 'sw-modele.js')).Replace('__VERSION__', $version).Replace('__FICHIERS__', $json)
Ecrire (Join-Path $Depot 'sw.js') $sw
Write-Host ("  {0} fichiers, {1:N1} Mo, version {2}" -f $noms.Count, ($total / 1MB), $version)

# ---------- 4. Envoi sur GitHub ----------
if ($SansGit) { Write-Host '4/4 Envoi ignoré (-SansGit). Fichiers prêts.' -ForegroundColor Green; exit 0 }
Write-Host '4/4 Envoi sur GitHub...'
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Stop-Erreur 'Git n''est pas installé (https://git-scm.com/download/win).' }
Push-Location $Depot
try {
  if (-not (git config user.email)) {
    git config user.name 'RNKRunkle'
    git config user.email '164189857+RNKRunkle@users.noreply.github.com'
  }
  git add -A
  if (-not (git status --porcelain)) { Write-Host 'Aucun changement : le site en ligne est déjà à jour.' -ForegroundColor Green; exit 0 }
  git commit -q -m ("Mise à jour du site ({0})" -f (Get-Date -Format 'yyyy-MM-dd HH:mm'))
  git push -q
  if ($LASTEXITCODE -ne 0) { Stop-Erreur 'l''envoi (git push) a échoué. Vérifie ta connexion à GitHub.' }
} finally { Pop-Location }
Write-Host ''
Write-Host 'C''est envoyé ! Le site se met à jour dans 1 à 2 minutes :' -ForegroundColor Green
Write-Host '  https://rnkrunkle.github.io/revisions-ifas/'
Write-Host 'Sur ton téléphone, ouvre l''appli une fois avec Internet pour récupérer la nouvelle version.'
