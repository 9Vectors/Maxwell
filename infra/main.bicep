// Azure Infrastructure as Code for Maxwell.ai
// Deploys App Service Plan, Web Apps, and supporting resources

@description('The environment name (dev, staging, prod)')
param environment string = 'dev'

@description('The Azure region for resources')
param location string = resourceGroup().location

@description('The SKU for the App Service Plan')
param appServicePlanSku string = 'B1'

var baseName = 'maxwell-${environment}'
var appServicePlanName = '${baseName}-plan'
var clientAppName = '${baseName}-client'
var serverAppName = '${baseName}-api'
var appInsightsName = '${baseName}-insights'
var logAnalyticsName = '${baseName}-logs'

// Log Analytics Workspace
resource logAnalytics 'Microsoft.OperationalInsights/workspaces@2022-10-01' = {
  name: logAnalyticsName
  location: location
  properties: {
    sku: {
      name: 'PerGB2018'
    }
    retentionInDays: 30
  }
}

// Application Insights
resource appInsights 'Microsoft.Insights/components@2020-02-02' = {
  name: appInsightsName
  location: location
  kind: 'web'
  properties: {
    Application_Type: 'web'
    WorkspaceResourceId: logAnalytics.id
  }
}

// App Service Plan
resource appServicePlan 'Microsoft.Web/serverfarms@2022-09-01' = {
  name: appServicePlanName
  location: location
  sku: {
    name: appServicePlanSku
  }
  kind: 'linux'
  properties: {
    reserved: true
  }
}

// Client Web App (Static React app)
resource clientApp 'Microsoft.Web/sites@2022-09-01' = {
  name: clientAppName
  location: location
  properties: {
    serverFarmId: appServicePlan.id
    siteConfig: {
      linuxFxVersion: 'NODE|20-lts'
      appSettings: [
        {
          name: 'WEBSITE_NODE_DEFAULT_VERSION'
          value: '~20'
        }
        {
          name: 'APPLICATIONINSIGHTS_CONNECTION_STRING'
          value: appInsights.properties.ConnectionString
        }
        {
          name: 'VITE_API_URL'
          value: 'https://${serverAppName}.azurewebsites.net/api'
        }
      ]
    }
    httpsOnly: true
  }
}

// Server Web App (Express API)
resource serverApp 'Microsoft.Web/sites@2022-09-01' = {
  name: serverAppName
  location: location
  properties: {
    serverFarmId: appServicePlan.id
    siteConfig: {
      linuxFxVersion: 'NODE|20-lts'
      appSettings: [
        {
          name: 'NODE_ENV'
          value: environment == 'prod' ? 'production' : 'development'
        }
        {
          name: 'PORT'
          value: '8080'
        }
        {
          name: 'CLIENT_URL'
          value: 'https://${clientAppName}.azurewebsites.net'
        }
        {
          name: 'APPLICATIONINSIGHTS_CONNECTION_STRING'
          value: appInsights.properties.ConnectionString
        }
        {
          name: 'FEDERATION_URL'
          value: 'https://thegreymatter.ai/api/federation'
        }
      ]
      healthCheckPath: '/api/health'
    }
    httpsOnly: true
  }
}

// Configure CORS for the API
resource serverAppCors 'Microsoft.Web/sites/config@2022-09-01' = {
  parent: serverApp
  name: 'web'
  properties: {
    cors: {
      allowedOrigins: [
        'https://${clientAppName}.azurewebsites.net'
        'http://localhost:3000'
      ]
      supportCredentials: true
    }
  }
}

// Outputs
output clientUrl string = 'https://${clientApp.properties.defaultHostName}'
output serverUrl string = 'https://${serverApp.properties.defaultHostName}'
output appInsightsInstrumentationKey string = appInsights.properties.InstrumentationKey
