# Classic ALZ-Bicep → AVM migration checks

> Status: planned. The classic ALZ-Bicep repository is scheduled to be archived on **16 Feb 2027**. Verify the date against the official announcement on the publish date.

## Goal
Help platform teams with forked classic ALZ-Bicep deployments move to the AVM-based platform landing zone:
- inventory fork customisations (policy assignments, exemptions, parameters)
- map them to the AVM starter module and Deployment Stacks
- **Pester checks** that assert parity before and after migration

## Planned layout
```
alz-avm-migration/
├── inventory/            # scripts to export current state (Az CLI / PowerShell)
├── mapping/              # classic module → AVM module mapping
├── tests/                # Pester parity tests
└── README.md
```
