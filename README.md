# frontier-platform

Governed Azure platforms where coding agents and Microsoft Foundry agents ship through eval-gated pipelines.

This repo is my public portfolio:
- a **Docusaurus site** (blog, talks, patterns, activity log) hosted on **Azure Static Web Apps**
- **infrastructure as code** for the site itself (Bicep + Azure Verified Modules)
- runnable **samples** behind every post and talk

| Path | What |
|---|---|
| `website/` | Docusaurus site |
| `infra/` | Bicep (AVM) for Static Web App + Log Analytics + Application Insights |
| `samples/` | One folder per post/talk: runnable code |
| `tracker/contributions.csv` | Public contribution log (generates `website/docs/activity.md`) |
| `scripts/` | Tracker export and page generation (Node, no dependencies) |
| `tests/` | Pester tests (infra + privacy guard) |
| `.github/workflows/` | CI, site deploy (with PR previews), infra deploy (OIDC) |

## Local development

```bash
cd website
npm ci
npm run generate   # tracker/contributions.csv -> docs/activity.md
npm start
```

## Setup (one-time)

1. **Azure:** create a resource group and a federated credential (OIDC) for this repo's `main` branch and the `production` environment. Grant **Contributor** on the resource group.
2. **GitHub → Settings → Secrets and variables → Actions → Variables:** `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_SUBSCRIPTION_ID`, `AZURE_RESOURCE_GROUP`.
3. Run the **Deploy infra** workflow (manually). It runs `what-if` and then deploys.
4. Copy the Static Web App deployment token to the secret `AZURE_STATIC_WEB_APPS_API_TOKEN`, and the App Insights connection string to the variable `APPINSIGHTS_CONNECTION_STRING`. Set `SITE_URL` to the site's URL, and set the variable `SITE_DEPLOY_ENABLED` to `true`.
5. Push to `main`. **Deploy site** builds and publishes. Pull requests get preview environments.

## Updating the activity log

The full tracker (with internal fields) lives outside this repo. Export the public subset:

```bash
node scripts/export-public-tracker.mjs /path/to/tracker.csv tracker/contributions.csv
```

Only rows with Status `Delivered`/`Logged`, `PaidOrEmployerFunded = N` and a public URL are exported. Internal columns are dropped. The Pester privacy test fails CI if an internal column ever reaches the repo.

## Disclaimer

Views are my own. Examples are built in a personal lab tenant and contain no customer or employer-confidential material.

## License

[MIT](LICENSE)
