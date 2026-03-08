import { useState } from 'react'
import { Brain, Loader, ChevronRight, AlertCircle, Sparkles, RefreshCw } from 'lucide-react'

const PRIORITY_STYLES = {
  high: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-100 text-red-700', dot: 'bg-red-400' },
  medium: { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-100 text-amber-700', dot: 'bg-amber-400' },
  low: { bg: 'bg-emerald-50', border: 'border-emerald-200', badge: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-400' },
}

export default function InsightsSection({ assessmentScores }) {
  const [insights, setInsights] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [generatedAt, setGeneratedAt] = useState(null)

  async function generate() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/insights/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'current_user',
          scores: assessmentScores || null,
          context: assessmentScores ? { hasAssessment: true } : null,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setInsights(data.data.insights)
      setGeneratedAt(new Date(data.data.generatedAt).toLocaleTimeString())
    } catch (err) {
      setError('Failed to generate insights. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#276578] to-[#3A7A8C]">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">AI Leadership Insights</h2>
            <p className="text-sm text-text-secondary">
              {assessmentScores
                ? 'Personalized to your assessment scores'
                : 'General insights — complete an assessment for personalized results'}
            </p>
          </div>
          {insights && (
            <button
              onClick={generate}
              disabled={loading}
              className="ml-auto btn-secondary text-xs"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
              Regenerate
            </button>
          )}
        </div>

        {!insights && !loading && (
          <div className="mt-4 p-6 rounded-xl bg-gradient-to-br from-[#276578]/5 to-[#3A7A8C]/5 border border-[#276578]/10 text-center">
            <Sparkles className="w-8 h-8 text-[#276578] mx-auto mb-3" />
            <p className="text-sm text-text-secondary mb-4">
              Claude will analyze Maxwell's 21 Laws framework and your leadership profile to generate
              3 targeted insights with specific laws, M13 attributes, and concrete next steps.
            </p>
            <button className="btn-primary" onClick={generate}>
              <Brain className="w-4 h-4" />
              Generate My Insights
            </button>
          </div>
        )}

        {loading && (
          <div className="mt-4 p-8 rounded-xl bg-[#276578]/5 flex flex-col items-center gap-3">
            <Loader className="w-6 h-6 text-[#276578] animate-spin" />
            <p className="text-sm text-text-secondary">Claude is analyzing your leadership profile...</p>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <p className="text-sm text-red-600">{error}</p>
            <button onClick={generate} className="ml-auto text-xs text-red-600 underline">Retry</button>
          </div>
        )}
      </div>

      {insights && (
        <div className="space-y-4">
          {insights.map((insight, i) => {
            const style = PRIORITY_STYLES[insight.priority] || PRIORITY_STYLES.medium
            return (
              <div key={i} className={`card border ${style.border} ${style.bg}`}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${style.dot} flex-shrink-0 mt-1`} />
                    <h3 className="font-semibold text-text-primary">{insight.title}</h3>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${style.badge}`}>
                    {insight.priority} priority
                  </span>
                </div>

                <p className="text-sm text-text-secondary mb-3 pl-4">{insight.description}</p>

                <div className="pl-4 flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-1">Mapped to</p>
                    <p className="text-xs text-[#276578] font-medium">{insight.law}</p>
                  </div>
                  {insight.action && (
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-1">Next Step</p>
                      <p className="text-xs text-text-secondary flex items-start gap-1">
                        <ChevronRight className="w-3 h-3 text-[#276578] mt-0.5 flex-shrink-0" />
                        {insight.action}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}

          {generatedAt && (
            <p className="text-xs text-text-muted text-right">Generated at {generatedAt} · Powered by Claude</p>
          )}
        </div>
      )}
    </div>
  )
}
