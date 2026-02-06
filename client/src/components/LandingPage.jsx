import { useState, useCallback } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import {
  TrendingUp,
  TrendingDown,
  Users,
  Target,
  Award,
  BookOpen,
  ArrowRight,
  Brain,
  Sparkles,
  Activity
} from 'lucide-react'

// Maxwell 21 Laws Categories
const lawCategories = [
  {
    name: 'Foundation Laws',
    laws: ['The Law of the Lid', 'The Law of Influence', 'The Law of Process', 'The Law of Navigation', 'The Law of Addition', 'The Law of Solid Ground', 'The Law of Respect'],
    color: '#276578'
  },
  {
    name: 'Growth Laws',
    laws: ['The Law of Intuition', 'The Law of Magnetism', 'The Law of Connection', 'The Law of Inner Circle', 'The Law of Empowerment', 'The Law of the Picture', 'The Law of Buy-In'],
    color: '#3A7A8C'
  },
  {
    name: 'Impact Laws',
    laws: ['The Law of Victory', 'The Law of Big Mo', 'The Law of Priorities', 'The Law of Sacrifice', 'The Law of Timing', 'The Law of Explosive Growth', 'The Law of Legacy'],
    color: '#E5A33A'
  }
]

// Sample metrics data
const metrics = [
  { label: 'Leadership Score', value: '78', change: '+5', trend: 'up', icon: Target },
  { label: 'Team Alignment', value: '84%', change: '+12%', trend: 'up', icon: Users },
  { label: 'Laws Mastered', value: '14/21', change: '+2', trend: 'up', icon: BookOpen },
  { label: 'Growth Rate', value: '23%', change: '+8%', trend: 'up', icon: TrendingUp },
  { label: 'Achievements', value: '12', change: '+3', trend: 'up', icon: Award },
  { label: 'AI Insights', value: '8 New', change: '', trend: 'neutral', icon: Brain },
]

function LandingPage() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [collapsed, setCollapsed] = useState(false)

  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div className="min-h-screen">
      <Header />
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Content */}
      <main
        className={`transition-all duration-300 pt-6 pb-12 ${
          collapsed ? 'ml-16' : 'ml-52'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6">
          {/* Welcome Section */}
          <section id="dashboard" className="scroll-mt-20 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-text-primary">Leadership Dashboard</h2>
                <p className="text-sm text-text-secondary">Track your growth across Maxwell's 21 Laws of Leadership</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="badge-teal flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  Live Updates
                </span>
                <button className="btn-primary">
                  <Sparkles className="w-4 h-4" />
                  Get AI Recommendations
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-6 gap-4 mb-8">
              {metrics.map((metric, index) => {
                const Icon = metric.icon
                return (
                  <div key={index} className="metric-card">
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: 'rgba(39, 101, 120, 0.1)' }}
                      >
                        <Icon className="w-4 h-4 text-[#276578]" />
                      </div>
                      {metric.change && (
                        <span className={`flex items-center gap-1 text-xs font-medium ${
                          metric.trend === 'up' ? 'text-[#4A9660]' : metric.trend === 'down' ? 'text-red-500' : 'text-text-muted'
                        }`}>
                          {metric.trend === 'up' && <TrendingUp className="w-3 h-3" />}
                          {metric.trend === 'down' && <TrendingDown className="w-3 h-3" />}
                          {metric.change}
                        </span>
                      )}
                    </div>
                    <p className="text-xl font-bold text-text-primary">{metric.value}</p>
                    <p className="text-xs text-text-secondary">{metric.label}</p>
                  </div>
                )
              })}
            </div>
          </section>

          {/* 21 Laws Overview */}
          <section id="laws" className="scroll-mt-20 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-text-primary">The 21 Irrefutable Laws of Leadership</h2>
                <p className="text-sm text-text-secondary">Master each law to unlock your full leadership potential</p>
              </div>
              <button className="btn-secondary">
                View All Laws
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {lawCategories.map((category, catIndex) => (
                <div key={catIndex} className="card">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <h3 className="font-semibold text-text-primary">{category.name}</h3>
                    <span className="badge-teal">{category.laws.length} Laws</span>
                  </div>
                  <div className="space-y-2">
                    {category.laws.slice(0, 4).map((law, lawIndex) => (
                      <div
                        key={lawIndex}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-[#E8F4F8] transition-colors cursor-pointer group"
                      >
                        <span className="text-sm text-text-secondary group-hover:text-[#276578]">{law}</span>
                        <ArrowRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                    {category.laws.length > 4 && (
                      <p className="text-xs text-text-muted pl-2">+{category.laws.length - 4} more laws</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* AI Insights Section */}
          <section id="insights" className="scroll-mt-20 mb-8">
            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #276578 0%, #3A7A8C 100%)',
                  }}
                >
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">AI Leadership Insights</h3>
                  <p className="text-xs text-text-secondary">Personalized recommendations based on your assessment</p>
                </div>
                <span className="badge-brand ml-auto">Powered by TheGreyMatter.ai</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-gradient-to-br from-[#276578]/5 to-[#3A7A8C]/10 border border-[#276578]/20">
                  <h4 className="font-medium text-text-primary mb-2">Focus Area: The Law of Navigation</h4>
                  <p className="text-sm text-text-secondary mb-3">
                    Your team alignment scores suggest an opportunity to strengthen your navigation skills.
                    Leaders who master this law can chart a course that others willingly follow.
                  </p>
                  <button className="btn-secondary text-xs">
                    Start Learning Path
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-[#E5A33A]/5 to-[#E5A33A]/10 border border-[#E5A33A]/20">
                  <h4 className="font-medium text-text-primary mb-2">Strength: The Law of Influence</h4>
                  <p className="text-sm text-text-secondary mb-3">
                    You're demonstrating strong influence capabilities. Your scores indicate you understand
                    that true leadership is measured by your ability to influence others.
                  </p>
                  <button className="btn-secondary text-xs">
                    Share Achievement
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Actions */}
          <section className="grid grid-cols-4 gap-4">
            {[
              { title: 'Take Assessment', desc: 'Evaluate your leadership across all 21 laws', icon: Target, color: '#276578' },
              { title: 'Team Analysis', desc: 'Analyze your team\'s collective leadership', icon: Users, color: '#3A7A8C' },
              { title: 'Learning Paths', desc: 'Structured courses for each law', icon: BookOpen, color: '#5A9AAC' },
              { title: 'Get Coached', desc: 'AI-powered leadership coaching', icon: Brain, color: '#E5A33A' },
            ].map((action, index) => {
              const Icon = action.icon
              return (
                <div
                  key={index}
                  className="card hover:shadow-card-hover cursor-pointer group transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-105"
                    style={{ background: `${action.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: action.color }} />
                  </div>
                  <h3 className="font-semibold text-text-primary mb-1">{action.title}</h3>
                  <p className="text-sm text-text-secondary mb-3">{action.desc}</p>
                  <div className="flex items-center text-sm font-medium text-[#276578] group-hover:text-[#E5A33A] transition-colors">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              )
            })}
          </section>
        </div>
      </main>
    </div>
  )
}

export default LandingPage
