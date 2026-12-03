# protect-files.ps1 — PreToolUse hook: blocks writes to protected files.
# Returns JSON {decision, reason} matching the Claude Code hook protocol.

$PROTECTED = @(
	".env",
	"package-lock.json",
	".git/",
	"CLAUDE.md",
	".claude/settings.json",
	".claude/settings.local.json",
	".claude/rules/",
	"package.json",
	"vite.config.js",
	"eslint.config.js",
	"index.html"
)

$data = $null
try { $data = ($input | Out-String) | ConvertFrom-Json } catch { exit 0 }

$toolName = "$($data.tool_name)"
if ($toolName -notin @("Write", "Edit")) { exit 0 }

$filePath = "$($data.tool_input.file_path)"
if (-not $filePath) { exit 0 }

$normalized = $filePath -replace '\\', '/'

foreach ($pattern in $PROTECTED) {
	if ($normalized -like "*$($pattern -replace '\\','/')*") {
		@{ decision = "block"; reason = "Blocked: '$filePath' matches protected pattern '$pattern'" } | ConvertTo-Json -Compress
		exit 0
	}
}

exit 0
