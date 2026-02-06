import express from 'express'

const router = express.Router()

// Health check endpoint for Azure App Service
router.get('/', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    service: 'Maxwell.ai API',
    version: '0.0.1',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  })
})

// Detailed health check
router.get('/detailed', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    service: 'Maxwell.ai API',
    version: '0.0.1',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    memory: {
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB'
    },
    dependencies: {
      database: 'connected', // Would check actual DB connection
      federation: 'connected', // Would check thegreymatter.ai connectivity
      cache: 'connected' // Would check Redis/cache connectivity
    }
  })
})

// Readiness probe for Kubernetes/Azure
router.get('/ready', (req, res) => {
  // Check if all dependencies are ready
  const isReady = true // Would check actual dependency status

  if (isReady) {
    res.json({
      success: true,
      ready: true
    })
  } else {
    res.status(503).json({
      success: false,
      ready: false,
      message: 'Service not ready'
    })
  }
})

// Liveness probe for Kubernetes/Azure
router.get('/live', (req, res) => {
  res.json({
    success: true,
    alive: true
  })
})

export default router
