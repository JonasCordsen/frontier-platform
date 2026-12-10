metadata name = 'frontier-platform site'
metadata description = 'Azure Static Web App for the portfolio site, with Log Analytics + Application Insights for reach metrics. Built from Azure Verified Modules.'

targetScope = 'resourceGroup'

@description('Short workload name used in resource names.')
@maxLength(12)
param workload string = 'frontier'

@description('Environment suffix.')
@allowed([
  'prd'
  'dev'
])
param environment string = 'prd'

@description('Location for monitoring resources.')
param location string = resourceGroup().location

@description('Static Web Apps is available in a limited set of regions.')
@allowed([
  'westeurope'
  'centralus'
  'eastus2'
  'westus2'
  'eastasia'
])
param staticSiteLocation string = 'westeurope'

@description('Free is enough for a static portfolio. Standard adds SLA, private endpoints and more custom domains.')
@allowed([
  'Free'
  'Standard'
])
param staticSiteSku string = 'Free'

@description('Optional custom domains, e.g. [ \'blog.example.com\' ]. Create the CNAME first.')
param customDomains string[] = []

@description('Log Analytics retention in days.')
@minValue(30)
@maxValue(730)
param retentionInDays int = 90

param tags object = {
  workload: workload
  environment: environment
  'managed-by': 'bicep-avm'
  repo: 'github.com/JonasCordsen/frontier-platform'
}

var nameSuffix = '${workload}-${environment}'

module workspace 'br/public:avm/res/operational-insights/workspace:0.16.2' = {
  name: 'law-${nameSuffix}'
  params: {
    name: 'log-${nameSuffix}'
    location: location
    dataRetention: retentionInDays
    tags: tags
  }
}

module appInsights 'br/public:avm/res/insights/component:0.8.0' = {
  name: 'appi-${nameSuffix}'
  params: {
    name: 'appi-${nameSuffix}'
    location: location
    workspaceResourceId: workspace.outputs.resourceId
    retentionInDays: retentionInDays
    tags: tags
  }
}

module staticSite 'br/public:avm/res/web/static-site:0.9.6' = {
  name: 'stapp-${nameSuffix}'
  params: {
    name: 'stapp-${nameSuffix}'
    location: staticSiteLocation
    sku: staticSiteSku
    stagingEnvironmentPolicy: 'Enabled' // PR preview environments
    allowConfigFileUpdates: true
    customDomains: customDomains
    tags: tags
  }
}

output staticSiteName string = staticSite.outputs.name
output staticSiteDefaultHostname string = staticSite.outputs.defaultHostname
output appInsightsName string = appInsights.outputs.name
@description('Client-side connection string; not a secret, it ships in the page.')
output appInsightsConnectionString string = appInsights.outputs.connectionString
