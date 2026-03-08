import express from 'express'
import { generateLeadershipInsights, analyzeAssessment, chat } from '../services/claudeService.js'
import { NINE_VECTORS, NINE_VECTORS_META } from '../data/nineVectors.js'

const router = express.Router()

// Maxwell 21 Laws data
const laws = [
  { id: 1, name: 'The Law of the Lid', category: 'Foundation', description: 'Leadership ability determines a person\'s level of effectiveness.' },
  { id: 2, name: 'The Law of Influence', category: 'Foundation', description: 'The true measure of leadership is influence—nothing more, nothing less.' },
  { id: 3, name: 'The Law of Process', category: 'Foundation', description: 'Leadership develops daily, not in a day.' },
  { id: 4, name: 'The Law of Navigation', category: 'Foundation', description: 'Anyone can steer the ship, but it takes a leader to chart the course.' },
  { id: 5, name: 'The Law of Addition', category: 'Foundation', description: 'Leaders add value by serving others.' },
  { id: 6, name: 'The Law of Solid Ground', category: 'Foundation', description: 'Trust is the foundation of leadership.' },
  { id: 7, name: 'The Law of Respect', category: 'Foundation', description: 'People naturally follow leaders stronger than themselves.' },
  { id: 8, name: 'The Law of Intuition', category: 'Growth', description: 'Leaders evaluate everything with a leadership bias.' },
  { id: 9, name: 'The Law of Magnetism', category: 'Growth', description: 'Who you are is who you attract.' },
  { id: 10, name: 'The Law of Connection', category: 'Growth', description: 'Leaders touch a heart before they ask for a hand.' },
  { id: 11, name: 'The Law of the Inner Circle', category: 'Growth', description: 'A leader\'s potential is determined by those closest to them.' },
  { id: 12, name: 'The Law of Empowerment', category: 'Growth', description: 'Only secure leaders give power to others.' },
  { id: 13, name: 'The Law of the Picture', category: 'Growth', description: 'People do what people see.' },
  { id: 14, name: 'The Law of Buy-In', category: 'Growth', description: 'People buy into the leader, then the vision.' },
  { id: 15, name: 'The Law of Victory', category: 'Impact', description: 'Leaders find a way for the team to win.' },
  { id: 16, name: 'The Law of the Big Mo', category: 'Impact', description: 'Momentum is a leader\'s best friend.' },
  { id: 17, name: 'The Law of Priorities', category: 'Impact', description: 'Leaders understand that activity is not necessarily accomplishment.' },
  { id: 18, name: 'The Law of Sacrifice', category: 'Impact', description: 'A leader must give up to go up.' },
  { id: 19, name: 'The Law of Timing', category: 'Impact', description: 'When to lead is as important as what to do and where to go.' },
  { id: 20, name: 'The Law of Explosive Growth', category: 'Impact', description: 'To add growth, lead followers—to multiply, lead leaders.' },
  { id: 21, name: 'The Law of Legacy', category: 'Impact', description: 'A leader\'s lasting value is measured by succession.' },
]

// Get all laws
router.get('/laws', (req, res) => {
  res.json({
    success: true,
    data: laws,
    count: laws.length
  })
})

// Get law by ID
router.get('/laws/:id', (req, res) => {
  const law = laws.find(l => l.id === parseInt(req.params.id))
  if (!law) {
    return res.status(404).json({
      success: false,
      message: 'Law not found'
    })
  }
  res.json({
    success: true,
    data: law
  })
})

// Get laws by category
router.get('/laws/category/:category', (req, res) => {
  const categoryLaws = laws.filter(l =>
    l.category.toLowerCase() === req.params.category.toLowerCase()
  )
  res.json({
    success: true,
    data: categoryLaws,
    count: categoryLaws.length
  })
})

// Assessment endpoints
router.post('/assessment/submit', async (req, res) => {
  const { userId, answers } = req.body

  try {
    const result = await analyzeAssessment({ userId, answers })
    res.json({
      success: true,
      data: {
        userId,
        ...result,
        completedAt: new Date().toISOString(),
      }
    })
  } catch (error) {
    console.error('Assessment analysis error:', error)
    res.status(500).json({ success: false, message: 'Failed to analyze assessment' })
  }
})

// Get user dashboard data
router.get('/dashboard/:userId', (req, res) => {
  res.json({
    success: true,
    data: {
      userId: req.params.userId,
      leadershipScore: 78,
      teamAlignment: 84,
      lawsMastered: 14,
      growthRate: 23,
      achievements: 12,
      recentInsights: [
        {
          type: 'focus',
          law: 'The Law of Navigation',
          message: 'Your team alignment scores suggest an opportunity to strengthen navigation skills.'
        },
        {
          type: 'strength',
          law: 'The Law of Influence',
          message: 'You demonstrate strong influence capabilities.'
        }
      ]
    }
  })
})

// AI Insights endpoint
router.post('/insights/generate', async (req, res) => {
  const { userId, scores, context } = req.body

  try {
    const insights = await generateLeadershipInsights({ userId, scores, context })
    res.json({
      success: true,
      data: {
        insights,
        generatedAt: new Date().toISOString()
      }
    })
  } catch (error) {
    console.error('Insights generation error:', error)
    res.status(500).json({ success: false, message: 'Failed to generate insights' })
  }
})

// AI Chat endpoint
router.post('/chat', async (req, res) => {
  const { messages, context } = req.body

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ success: false, message: 'messages array is required' })
  }

  try {
    const reply = await chat({ messages, context })
    res.json({
      success: true,
      data: {
        message: reply,
        timestamp: new Date().toISOString()
      }
    })
  } catch (error) {
    console.error('Chat error:', error)
    res.status(500).json({ success: false, message: 'Failed to generate response' })
  }
})

// ==================
// 9Vectors Ontology
// ==================

// Full schema — all 9 vectors, 37 sub-vectors, 571 themes
router.get('/vectors', (req, res) => {
  res.json({ success: true, data: NINE_VECTORS, meta: NINE_VECTORS_META })
})

// Single vector by ID (market, people, finance, etc.)
router.get('/vectors/:vectorId', (req, res) => {
  const vector = NINE_VECTORS[req.params.vectorId]
  if (!vector) {
    return res.status(404).json({ success: false, message: `Vector '${req.params.vectorId}' not found` })
  }
  res.json({ success: true, data: vector })
})

// Sub-vectors for a vector
router.get('/vectors/:vectorId/subvectors', (req, res) => {
  const vector = NINE_VECTORS[req.params.vectorId]
  if (!vector) {
    return res.status(404).json({ success: false, message: `Vector '${req.params.vectorId}' not found` })
  }
  res.json({ success: true, data: vector.subVectors, vectorId: req.params.vectorId })
})

// Themes for a specific sub-vector
router.get('/vectors/:vectorId/subvectors/:subVectorName/themes', (req, res) => {
  const vector = NINE_VECTORS[req.params.vectorId]
  if (!vector) {
    return res.status(404).json({ success: false, message: `Vector '${req.params.vectorId}' not found` })
  }
  const subVector = vector.subVectors[req.params.subVectorName]
  if (!subVector) {
    return res.status(404).json({ success: false, message: `Sub-vector '${req.params.subVectorName}' not found` })
  }
  res.json({ success: true, data: subVector.themes, count: subVector.themes.length })
})

export default router
