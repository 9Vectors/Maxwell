import express from 'express'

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
router.post('/assessment/submit', (req, res) => {
  const { userId, answers } = req.body

  // Mock assessment processing
  const scores = {
    foundation: Math.floor(Math.random() * 30) + 70,
    growth: Math.floor(Math.random() * 30) + 70,
    impact: Math.floor(Math.random() * 30) + 70,
    overall: Math.floor(Math.random() * 20) + 75
  }

  res.json({
    success: true,
    data: {
      userId,
      scores,
      completedAt: new Date().toISOString(),
      recommendations: [
        'Focus on The Law of Navigation to improve strategic planning',
        'Your Law of Influence score shows strong potential',
        'Consider exploring The Law of the Inner Circle for team development'
      ]
    }
  })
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
router.post('/insights/generate', (req, res) => {
  const { userId, context } = req.body

  res.json({
    success: true,
    data: {
      insights: [
        {
          title: 'Leadership Opportunity Detected',
          description: 'Based on your recent assessment, focusing on The Law of the Lid could increase your team effectiveness by 15%.',
          priority: 'high',
          law: 'The Law of the Lid'
        },
        {
          title: 'Team Growth Pattern',
          description: 'Your team shows strong alignment with The Law of Connection. Consider leveraging this strength.',
          priority: 'medium',
          law: 'The Law of Connection'
        }
      ],
      generatedAt: new Date().toISOString()
    }
  })
})

export default router
