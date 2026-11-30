# statusline.ps1 — Claude Code status line for Windows
# Reads JSON from stdin and outputs: model name + context usage bar

$inputJson = [Console]::In.ReadToEnd()
$data      = $inputJson | ConvertFrom-Json

$model = if ($data.model.display_name) { $data.model.display_name }
         elseif ($data.model.id)       { $data.model.id }
         else                          { "Claude" }

$used = $data.context_window.used_percentage

$ESC    = [char]27
$CYAN   = "${ESC}[0;36m"
$GREEN  = "${ESC}[0;32m"
$YELLOW = "${ESC}[1;33m"
$RED    = "${ESC}[0;31m"
$DIM    = "${ESC}[2m"
$RESET  = "${ESC}[0m"

if ($null -eq $used) {
    [Console]::Write("${CYAN}${model}${RESET}")
    exit 0
}

$pct    = [int][Math]::Round([double]$used)
$width  = 20
$filled = [Math]::Min([Math]::Max([int][Math]::Round([double]$used * $width / 100), 0), $width)
$empty  = $width - $filled

$barFilled = [string]::new([char]0x2588, $filled)   # █
$barEmpty  = [string]::new([char]0x2591, $empty)    # ░

$barColor = if ($pct -ge 90)     { $RED }
            elseif ($pct -ge 70) { $YELLOW }
            else                 { $GREEN }

[Console]::Write("${CYAN}${model}${RESET} ${DIM}[${RESET}${barColor}${barFilled}${RESET}${DIM}${barEmpty}]${RESET} ${pct}%")
