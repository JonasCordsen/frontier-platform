using './main.bicep'

param workload = 'frontier'
param environment = 'prd'
param staticSiteLocation = 'westeurope'
param staticSiteSku = 'Free'
param customDomains = []
param retentionInDays = 90
