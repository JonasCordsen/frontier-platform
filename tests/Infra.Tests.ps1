#Requires -Modules Pester
# Infra tests: Bicep compiles cleanly and follows repo conventions.

BeforeAll {
    $repoRoot = Split-Path -Parent $PSScriptRoot
    $infraDir = Join-Path $repoRoot 'infra'
    $mainBicep = Join-Path $infraDir 'main.bicep'
}

Describe 'infra/main.bicep' {
    It 'builds without errors or warnings' {
        # Diagnostics go to stderr; the compiled template goes to TestDrive.
        $diagnostics = & az bicep build --file $mainBicep --outdir $TestDrive 2>&1
        $LASTEXITCODE | Should -Be 0 -Because ($diagnostics | Out-String)
        ($diagnostics | Out-String) | Should -Not -Match '\b(Warning|Error) [A-Z]*\d*|: (Warning|Error) '
    }

    It 'uses only Azure Verified Modules from the public registry' {
        $modules = Select-String -Path $mainBicep -Pattern "^\s*module\s+\S+\s+'([^']+)'" -AllMatches |
            ForEach-Object { $_.Matches.Groups[1].Value }
        $modules | Should -Not -BeNullOrEmpty
        $modules | ForEach-Object { $_ | Should -Match '^br/public:avm/(res|ptn|utl)/.+:\d+\.\d+\.\d+$' }
    }

    It 'has a bicepparam file' {
        Join-Path $infraDir 'main.bicepparam' | Should -Exist
    }
}
