import { useState } from 'react'
import { ChevronRight, ChevronLeft, CheckCircle, Loader, Target, TrendingUp, Zap } from 'lucide-react'

const questions = [
  // Foundation (Laws 1-7)
  { id: 1, law: 'The Law of the Lid', category: 'Foundation', text: 'I actively invest in growing my leadership capabilities on a regular basis.' },
  { id: 2, law: 'The Law of Influence', category: 'Foundation', text: 'People follow my direction based on respect and trust, not just my title or position.' },
  { id: 3, law: 'The Law of Process', category: 'Foundation', text: 'I commit to consistent, daily leadership development rather than expecting quick results.' },
  { id: 4, law: 'The Law of Navigation', category: 'Foundation', text: 'Before starting a major initiative, I map out the full journey including obstacles and contingencies.' },
  { id: 5, law: 'The Law of Addition', category: 'Foundation', text: 'I regularly look for ways to add value to the people I lead before asking anything of them.' },
  { id: 6, law: 'The Law of Solid Ground', category: 'Foundation', text: 'My team trusts that I will do what I say and say what I do, even when it is difficult.' },
  { id: 7, law: 'The Law of Respect', category: 'Foundation', text: 'People on my team who are stronger than me in certain areas willingly follow my overall leadership.' },
  // Growth (Laws 8-14)
  { id: 8, law: 'The Law of Intuition', category: 'Growth', text: 'I can quickly read a situation and know what leadership response is needed, even without all the facts.' },
  { id: 9, law: 'The Law of Magnetism', category: 'Growth', text: 'The talent and character of people I attract to my team reflects the leader I am becoming.' },
  { id: 10, law: 'The Law of Connection', category: 'Growth', text: 'I make it a priority to connect personally with my team before directing or instructing them.' },
  { id: 11, law: 'The Law of the Inner Circle', category: 'Growth', text: 'I have deliberately built a close circle of high-performing, trusted people who raise my leadership ceiling.' },
  { id: 12, law: 'The Law of Empowerment', category: 'Growth', text: 'I confidently give authority and ownership to others, even on high-stakes work.' },
  { id: 13, law: 'The Law of the Picture', category: 'Growth', text: 'I consistently model the behaviors, work ethic, and character I expect from my team.' },
  { id: 14, law: 'The Law of Buy-In', category: 'Growth', text: 'My team believes in me as a leader first — then rallies behind the vision I cast.' },
  // Impact (Laws 15-21)
  { id: 15, law: 'The Law of Victory', category: 'Impact', text: 'When my team faces a major obstacle, I find a way to win rather than accepting defeat.' },
  { id: 16, law: 'The Law of the Big Mo', category: 'Impact', text: 'I actively create and protect momentum in my team, knowing it multiplies our results.' },
  { id: 17, law: 'The Law of Priorities', category: 'Impact', text: 'I focus my energy and my team\'s energy on what matters most, not just what is most urgent.' },
  { id: 18, law: 'The Law of Sacrifice', category: 'Impact', text: 'I have willingly given up comfort, status, or resources to grow as a leader and advance my team.' },
  { id: 19, law: 'The Law of Timing', category: 'Impact', text: 'I know when to push forward and when to wait — and my timing decisions are usually right.' },
  { id: 20, law: 'The Law of Explosive Growth', category: 'Impact', text: 'I focus on developing other leaders, not just developing followers, to multiply my impact.' },
  { id: 21, law: 'The Law of Legacy', category: 'Impact', text: 'I am intentionally building leaders who will carry on and exceed what I have accomplished.' },
]

const STEPS = [
  { label: 'Foundation', ids: [1, 2, 3, 4, 5, 6, 7], color: '#276578', icon: Target },
  { label: 'Growth', ids: [8, 9, 10, 11, 12, 13, 14], color: '#3A7A8C', icon: TrendingUp },
  { label: 'Impact', ids: [15, 16, 17, 18, 19, 20, 21], color: '#E5A33A', icon: Zap },
]

const SCALE = [
  { value: 1, label: 'Never' },
  { value: 2, label: 'Rarely' },
  { value: 3, label: 'Sometimes' },
  { value: 4, label: 'Often' },
  { value: 5, label: 'Always' },
]

function ScoreBar({ score, maxScore, color }) {
  const pct = Math.round((score / maxScore) * 100)
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-text-secondary mb-1">
        <span>{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

export default function AssessmentSection() {
  const [step, setStep] = useState(0) // 0=intro, 1=Foundation, 2=Growth, 3=Impact, 4=results
  const [answers, setAnswers] = useState({})
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const currentStep = STEPS[step - 1]
  const currentQuestions = currentStep ? questions.filter(q => currentStep.ids.includes(q.id)) : []
  const allAnswered = currentStep ? currentQuestions.every(q => answers[q.id]) : false
  const totalAnswered = Object.keys(answers).length

  function setAnswer(id, value) {
    setAnswers(prev => ({ ...prev, [id]: value }))
  }

  async function handleSubmit() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/assessment/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'current_user', answers }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setResults(data.data)
      setStep(4)
    } catch (err) {
      setError('Failed to score your assessment. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function restart() {
    setAnswers({})
    setResults(null)
    setStep(0)
    setError(null)
  }

  // Intro screen
  if (step === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card text-center py-10">
          <div className="w-16 h-16 rounded-2xl bg-[#276578]/10 flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-[#276578]" />
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-2">Leadership Assessment</h2>
          <p className="text-sm text-text-secondary mb-6 max-w-md mx-auto">
            21 questions — one for each of Maxwell's Laws. Rate yourself honestly on a 1–5 scale.
            Claude will analyze your responses and generate personalized scores and recommendations.
          </p>
          <div className="flex justify-center gap-6 mb-8">
            {STEPS.map((s) => {
              const Icon = s.icon
              return (
                <div key={s.label} className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}15` }}>
                    <Icon className="w-5 h-5" style={{ color: s.color }} />
                  </div>
                  <span className="text-xs text-text-secondary">{s.label}</span>
                  <span className="text-xs font-medium text-text-muted">7 Laws</span>
                </div>
              )
            })}
          </div>
          <button className="btn-primary" onClick={() => setStep(1)}>
            Begin Assessment
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    )
  }

  // Results screen
  if (step === 4 && results) {
    const { scores, strengths, opportunities, recommendations } = results
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-text-primary">Your Assessment Results</h2>
              <p className="text-sm text-text-secondary">AI-scored across Maxwell's 21 Laws of Leadership</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-[#276578]">{scores.overall}%</p>
              <p className="text-xs text-text-muted">Overall Score</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-6">
            {[
              { label: 'Foundation', score: scores.foundation, color: '#276578' },
              { label: 'Growth', score: scores.growth, color: '#3A7A8C' },
              { label: 'Impact', score: scores.impact, color: '#E5A33A' },
            ].map(({ label, score, color }) => (
              <div key={label}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-text-primary">{label}</span>
                  <span className="text-sm font-bold" style={{ color }}>{score}%</span>
                </div>
                <ScoreBar score={score} maxScore={100} color={color} />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#276578]/5 border border-[#276578]/10">
              <p className="text-xs font-semibold text-[#276578] uppercase tracking-wide mb-2">Strengths</p>
              <ul className="space-y-1">
                {strengths?.map((s, i) => (
                  <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                    <CheckCircle className="w-3.5 h-3.5 text-[#4A9660] mt-0.5 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-[#E5A33A]/5 border border-[#E5A33A]/10">
              <p className="text-xs font-semibold text-[#E5A33A] uppercase tracking-wide mb-2">Growth Opportunities</p>
              <ul className="space-y-1">
                {opportunities?.map((o, i) => (
                  <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-[#E5A33A] mt-0.5 flex-shrink-0" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="card">
          <p className="text-sm font-semibold text-text-primary mb-3">Claude's Recommendations</p>
          <ol className="space-y-3">
            {recommendations?.map((r, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-[#276578] text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm text-text-secondary">{r}</p>
              </li>
            ))}
          </ol>
        </div>

        <button className="btn-secondary w-full" onClick={restart}>
          Retake Assessment
        </button>
      </div>
    )
  }

  // Question steps (1-3)
  const stepIndex = step - 1
  const StepIcon = currentStep.icon

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-6">
        {STEPS.map((s, i) => (
          <div key={s.label} className="flex items-center gap-2 flex-1">
            <div
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all"
              style={
                i < step - 1
                  ? { background: `${s.color}20`, color: s.color }
                  : i === step - 1
                  ? { background: s.color, color: 'white' }
                  : { background: '#f5f5f5', color: '#999' }
              }
            >
              {i < step - 1 ? <CheckCircle className="w-3 h-3" /> : <s.icon className="w-3 h-3" />}
              {s.label}
            </div>
            {i < 2 && <div className="flex-1 h-px bg-gray-200" />}
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${currentStep.color}15` }}>
            <StepIcon className="w-4 h-4" style={{ color: currentStep.color }} />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">{currentStep.label} Laws</h3>
            <p className="text-xs text-text-muted">Laws {currentStep.ids[0]}–{currentStep.ids[currentStep.ids.length - 1]}</p>
          </div>
          <span className="ml-auto text-xs text-text-muted">{totalAnswered}/21 answered</span>
        </div>

        <div className="space-y-6">
          {currentQuestions.map((q) => (
            <div key={q.id}>
              <div className="flex items-start gap-2 mb-3">
                <span
                  className="text-xs font-bold px-1.5 py-0.5 rounded flex-shrink-0 mt-0.5"
                  style={{ background: `${currentStep.color}20`, color: currentStep.color }}
                >
                  #{q.id}
                </span>
                <p className="text-sm text-text-primary">{q.text}</p>
              </div>
              <div className="flex gap-2">
                {SCALE.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => setAnswer(q.id, value)}
                    className="flex-1 flex flex-col items-center gap-1 py-2 rounded-lg border text-xs transition-all"
                    style={
                      answers[q.id] === value
                        ? { background: currentStep.color, borderColor: currentStep.color, color: 'white' }
                        : { borderColor: '#e5e7eb', color: '#666' }
                    }
                  >
                    <span className="font-bold">{value}</span>
                    <span className="text-[10px]">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}

        <div className="flex justify-between mt-8">
          <button
            className="btn-secondary"
            onClick={() => setStep(s => s - 1)}
            disabled={step === 1}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>

          {step < 3 ? (
            <button
              className="btn-primary"
              onClick={() => setStep(s => s + 1)}
              disabled={!allAnswered}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={!allAnswered || loading}
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Submit Assessment
                  <CheckCircle className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
