#Requires -Modules Pester
# Privacy guard: the public tracker must never contain internal tracker columns.

BeforeAll {
    $repoRoot = Split-Path -Parent $PSScriptRoot
    $publicCsv = Join-Path $repoRoot 'tracker/contributions.csv'
    $allowed = @(
        'ActivityID', 'Title', 'ActivityType', 'Role', 'StartDate', 'EndDate',
        'PrimaryTechArea', 'AdditionalTechAreas', 'TargetAudience', 'Description',
        'PublicURL', 'Venue', 'RecordingSlidesURL'
    )
    $internal = @(
        'ReachQty', 'ReachMetric', 'Status', 'EffortHours', 'Theme', 'Month',
        'MicrosoftContacts', 'ConfidentialityCheck', 'PaidOrEmployerFunded',
        'LastLinkVerified', 'RepurposedInto'
    )
}

Describe 'tracker/contributions.csv' {
    It 'exists' {
        $publicCsv | Should -Exist
    }

    It 'has exactly the public columns' {
        $header = Get-Content $publicCsv -TotalCount 1
        $header | Should -BeExactly ($allowed -join ',')
    }

    It 'contains no internal columns' {
        $header = (Get-Content $publicCsv -TotalCount 1) -split ','
        $header | Where-Object { $_ -in $internal } | Should -BeNullOrEmpty
    }

    It 'only has https public URLs' {
        $rows = Import-Csv $publicCsv
        foreach ($row in $rows) {
            $row.PublicURL | Should -Match '^https://' -Because "row $($row.ActivityID)"
        }
    }
}

Describe 'repository' {
    It 'does not contain a full internal tracker' {
        Join-Path $repoRoot 'tracker/tracker.csv' | Should -Not -Exist
    }
}
