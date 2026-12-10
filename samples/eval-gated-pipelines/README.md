# Eval-gated pipelines for Foundry hosted agents

> Status: planned. Companion to the post "One request, one change".

## Goal
One loop: a coding agent opens a PR → static gates (Bicep lint, Pester, what-if) → **Foundry evaluation gate** → deploy the hosted agent → continuous evaluation feeds regressions back into the backlog.

## Planned layout
```
eval-gated-pipelines/
├── agent/                 # minimal hosted agent definition
├── evals/                 # datasets, evaluators, thresholds
├── infra/                 # Bicep (AVM) for the Foundry project + dependencies
├── github/                # GitHub Actions workflow (eval gate)
├── azure-devops/          # Azure DevOps YAML template (eval gate)
└── tests/                 # Pester
```

## References (verify status on publish)
- Microsoft Learn: [Evaluation overview, incl. running evaluations in GitHub Actions or Azure DevOps](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview)
