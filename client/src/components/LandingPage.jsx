import { useState, useCallback } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import AssessmentSection from './AssessmentSection'
import InsightsSection from './InsightsSection'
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
    color: '#276578',
    laws: [
      { id: 1, name: 'The Law of the Lid', description: 'Leadership ability determines a person\'s level of effectiveness. To reach the highest level, you must raise your leadership lid.' },
      { id: 2, name: 'The Law of Influence', description: 'The true measure of leadership is influence — nothing more, nothing less. Title alone doesn\'t make you a leader.' },
      { id: 3, name: 'The Law of Process', description: 'Leadership develops daily, not in a day. Investing in growth over time is what separates great leaders from average ones.' },
      { id: 4, name: 'The Law of Navigation', description: 'Anyone can steer the ship, but it takes a leader to chart the course. Leaders see the full journey before it begins.' },
      { id: 5, name: 'The Law of Addition', description: 'Leaders add value by serving others. The most effective leaders are those who put their team\'s needs first.' },
      { id: 6, name: 'The Law of Solid Ground', description: 'Trust is the foundation of leadership. When you build trust, you build influence. When you lose it, you lose everything.' },
      { id: 7, name: 'The Law of Respect', description: 'People naturally follow leaders stronger than themselves. Respect is earned through strength, courage, and consistency.' },
    ]
  },
  {
    name: 'Growth Laws',
    color: '#3A7A8C',
    laws: [
      { id: 8, name: 'The Law of Intuition', description: 'Leaders evaluate everything with a leadership bias. Intuition comes from experience, and it separates good leaders from great ones.' },
      { id: 9, name: 'The Law of Magnetism', description: 'Who you are is who you attract. If you want to attract better people, become a better leader yourself.' },
      { id: 10, name: 'The Law of Connection', description: 'Leaders touch a heart before they ask for a hand. You must connect with people before you can ask them to follow.' },
      { id: 11, name: 'The Law of the Inner Circle', description: 'A leader\'s potential is determined by those closest to them. Surround yourself with great people and your lid rises.' },
      { id: 12, name: 'The Law of Empowerment', description: 'Only secure leaders give power to others. Empowering others is the mark of a confident, mature leader.' },
      { id: 13, name: 'The Law of the Picture', description: 'People do what people see. Leaders set the example — your actions speak louder than your words ever will.' },
      { id: 14, name: 'The Law of Buy-In', description: 'People buy into the leader, then the vision. Your credibility must come before your vision will be accepted.' },
    ]
  },
  {
    name: 'Impact Laws',
    color: '#E5A33A',
    laws: [
      { id: 15, name: 'The Law of Victory', description: 'Leaders find a way for the team to win. Great leaders refuse to accept defeat and do whatever it takes to succeed.' },
      { id: 16, name: 'The Law of the Big Mo', description: 'Momentum is a leader\'s best friend. It takes effort to create, but once you have it, it multiplies your results.' },
      { id: 17, name: 'The Law of Priorities', description: 'Leaders understand that activity is not necessarily accomplishment. Focus on what matters most, not just what\'s urgent.' },
      { id: 18, name: 'The Law of Sacrifice', description: 'A leader must give up to go up. The higher the level of leadership, the greater the sacrifice required.' },
      { id: 19, name: 'The Law of Timing', description: 'When to lead is as important as what to do and where to go. The wrong action at the wrong time is a disaster.' },
      { id: 20, name: 'The Law of Explosive Growth', description: 'To add growth, lead followers — to multiply, lead leaders. Developing leaders is the highest-leverage thing you can do.' },
      { id: 21, name: 'The Law of Legacy', description: 'A leader\'s lasting value is measured by succession. What you leave behind in others is your greatest leadership achievement.' },
    ]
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
  const [assessmentScores, setAssessmentScores] = useState(null)

  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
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

          {/* Assessment Page */}
          {activeSection === 'assessment' && (
            <section className="mb-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-text-primary">Leadership Assessment</h2>
                <p className="text-sm text-text-secondary">Rate yourself across all 21 Laws — Claude will score and analyze your results</p>
              </div>
              <AssessmentSection onComplete={(scores) => {
                setAssessmentScores(scores)
                handleNavigate('insights')
              }} />
            </section>
          )}

          {/* Insights Page */}
          {activeSection === 'insights' && (
            <section className="mb-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-text-primary">AI Insights</h2>
                <p className="text-sm text-text-secondary">Claude-powered leadership coaching tied to Maxwell's Laws and M13 attributes</p>
              </div>
              <InsightsSection assessmentScores={assessmentScores} />
            </section>
          )}

          {/* Dashboard + Laws (default view) */}
          {activeSection !== 'assessment' && activeSection !== 'insights' && (
            <>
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
                <button className="btn-primary" onClick={() => handleNavigate('insights')}>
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

            <div className="space-y-6">
              {lawCategories.map((category, catIndex) => (
                <div key={catIndex}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                    <h3 className="font-semibold text-text-primary">{category.name}</h3>
                    <span className="badge-teal">{category.laws.length} Laws</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {category.laws.map((law) => (
                      <div
                        key={law.id}
                        className="p-4 rounded-xl border border-[#276578]/10 hover:border-[#276578]/30 hover:shadow-sm transition-all cursor-default"
                        style={{ background: `${category.color}06` }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="text-xs font-bold px-1.5 py-0.5 rounded"
                            style={{ background: `${category.color}20`, color: category.color }}
                          >
                            #{law.id}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-text-primary mb-1">{law.name}</p>
                        <p className="text-xs text-text-secondary leading-relaxed">{law.description}</p>
                      </div>
                    ))}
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
              { title: 'Take Assessment', desc: 'Evaluate your leadership across all 21 laws', icon: Target, color: '#276578', section: 'assessment' },
              { title: 'Team Analysis', desc: 'Analyze your team\'s collective leadership', icon: Users, color: '#3A7A8C', section: 'team' },
              { title: 'View All Laws', desc: 'Browse all 21 laws with definitions', icon: BookOpen, color: '#5A9AAC', section: 'laws' },
              { title: 'Get AI Insights', desc: 'Claude-powered leadership coaching', icon: Brain, color: '#E5A33A', section: 'insights' },
            ].map((action, index) => {
              const Icon = action.icon
              return (
                <div
                  key={index}
                  onClick={() => handleNavigate(action.section)}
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
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default LandingPage
