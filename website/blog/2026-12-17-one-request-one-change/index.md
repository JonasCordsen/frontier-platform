---
title: 'One request, one change: agentic devGenOps with Foundry hosted agents'
description: A single loop from coding-agent PR to evaluation gate to continuous evaluation, for Microsoft Foundry hosted agents.
slug: one-request-one-change
authors: [jonas]
tags: [foundry, agentic-devops, github-copilot, evaluations]
draft: true
---

:::warning Status
Draft. Product status (GA/preview) to be verified against Microsoft Learn on the publish date.
:::

Summary paragraph shown in the blog list.

<!-- truncate -->

## The problem

## Architecture

```mermaid
flowchart LR
  A[Request / work item] --> B[Copilot coding agent]
  B --> C[Pull request]
  C --> D{Gates: lint, Pester, what-if}
  D --> E{Foundry eval gate}
  E -->|pass| F[Deploy hosted agent]
  F --> G[Continuous evaluation]
  G -->|regression| A
```

## Implementation

## WAF mapping

| Pillar | How this addresses it |
|---|---|
| Reliability | |
| Security | |
| Cost Optimization | |
| Operational Excellence | |
| Performance Efficiency | |

## Limits and gotchas

## Try it

Sample: [`samples/eval-gated-pipelines`](https://github.com/JonasCordsen/frontier-platform/tree/main/samples/eval-gated-pipelines)
