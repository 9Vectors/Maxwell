import Anthropic from '@anthropic-ai/sdk'
import { NINE_VECTORS } from '../data/nineVectors.js'

// Build a concise ontology summary for the system prompt
function buildVectorSummary() {
  return Object.values(NINE_VECTORS).map(v => {
    const svLines = Object.values(v.subVectors).map(sv =>
      `    • ${sv.name} (${sv.themes.length} themes): ${sv.themes.slice(0, 4).join(', ')}${sv.themes.length > 4 ? '…' : ''}`
    ).join('\n')
    return `  ${v.name} [${v.id}] — ${v.domain}\n${svLines}`
  }).join('\n')
}

// Lazy client — created on first call so dotenv has time to load
let _client = null
function getClient() {
  if (!_client) {
    _client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  }
  return _client
}

// Strip markdown code fences Claude sometimes adds despite instructions
function parseJSON(text) {
  const stripped = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
  return JSON.parse(stripped)
}

const MAXWELL_SYSTEM_PROMPT = `You are Maxwell, an AI leadership intelligence assistant built on three integrated frameworks:

## 1. John Maxwell's 21 Irrefutable Laws of Leadership
- Foundation (Laws 1-7): Lid, Influence, Process, Navigation, Addition, Solid Ground, Respect
- Growth (Laws 8-14): Intuition, Magnetism, Connection, Inner Circle, Empowerment, Picture, Buy-In
- Impact (Laws 15-21): Victory, Big Mo, Priorities, Sacrifice, Timing, Explosive Growth, Legacy

## 2. Measurement13 (M13) — 13 Leadership Attributes
- Competence: Results orientation, Strategic thinking, Decision-making, Problem-solving, Execution
- Character: Integrity, Accountability, Resilience, Self-awareness
- Chemistry: Influence, Communication, Team building, Cultural alignment

## 3. TheGreyMatter.ai 9Vectors Ontology — 9 Vectors • 37 Sub-Vectors • 571 Themes
The 9 Vectors map a business as a distributed system across three domains:

ASSETS (What You Have):
${buildVectorSummary().split('\n').filter(l => ['market','people','finance'].some(v => l.toLowerCase().includes(v))).join('\n')}

PROCESSES (How You Operate):
${buildVectorSummary().split('\n').filter(l => ['strategy','operations','execution'].some(v => l.toLowerCase().includes(v))).join('\n')}

STRUCTURES (How You Are Organized):
${buildVectorSummary().split('\n').filter(l => ['expectations','governance','entity'].some(v => l.toLowerCase().includes(v))).join('\n')}

When providing insights, assessments, or coaching:
- Cross-reference Maxwell Laws with the relevant 9Vector and M13 attribute
- Identify which vector domain (assets/processes/structures) a leadership gap affects
- Be specific and actionable — cite the exact law, vector, sub-vector, and theme when relevant
- Frame growth opportunities positively with concrete next steps`

export async function generateLeadershipInsights({ userId: _userId, scores, context }) {
  const userContext = context
    ? `User context: ${JSON.stringify(context)}`
    : 'No additional context provided.'

  const scoresText = scores
    ? `Assessment scores — Foundation: ${scores.foundation}%, Growth: ${scores.growth}%, Impact: ${scores.impact}%, Overall: ${scores.overall}%`
    : 'No assessment scores available yet.'

  const message = await getClient().messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: MAXWELL_SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `Generate 3 personalized leadership insights for this leader.

${scoresText}
${userContext}

Return a JSON array with exactly 3 objects, each with:
- title: short insight title (under 10 words)
- description: 2-3 sentence actionable insight referencing a specific Maxwell Law or M13 attribute
- priority: "high" | "medium" | "low"
- law: the specific Maxwell Law or M13 attribute this maps to
- action: one concrete next step (1 sentence)

Respond with only valid JSON, no markdown.`,
      },
    ],
  })

  const text = message.content[0].text.trim()
  return parseJSON(text)
}

export async function analyzeAssessment({ userId: _userId, answers }) {
  const answersText = answers
    ? `Assessment answers: ${JSON.stringify(answers)}`
    : 'Assessment completed with default responses.'

  const message = await getClient().messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: MAXWELL_SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: `Analyze this leadership assessment and return scores with recommendations.

${answersText}

Return a JSON object with:
- scores: { foundation: number (0-100), growth: number (0-100), impact: number (0-100), overall: number (0-100) }
- strengths: array of 2 strings naming specific laws/attributes where they excel
- opportunities: array of 2 strings naming specific laws/attributes to develop
- recommendations: array of 3 actionable recommendation strings referencing Maxwell Laws

Respond with only valid JSON, no markdown.`,
      },
    ],
  })

  const text = message.content[0].text.trim()
  return parseJSON(text)
}

export async function chat({ messages, context }) {
  const history = messages.map((m) => ({
    role: m.role,
    content: m.content,
  }))

  const message = await getClient().messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: MAXWELL_SYSTEM_PROMPT + (context ? `\n\nUser context: ${JSON.stringify(context)}` : ''),
    messages: history,
  })

  return message.content[0].text
}
