import { useState, useCallback } from 'react'
import {
  LayoutDashboard,
  BookOpen,
  Target,
  Users,
  TrendingUp,
  Award,
  Compass,
  Heart,
  Zap,
  ChevronLeft,
  ChevronRight,
  Brain
} from 'lucide-react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'laws', label: '21 Laws', icon: BookOpen },
  { id: 'assessment', label: 'Assessment', icon: Target },
  { id: 'team', label: 'Team Analysis', icon: Users },
  { id: 'growth', label: 'Growth Tracker', icon: TrendingUp },
  { id: 'achievements', label: 'Achievements', icon: Award },
  { id: 'compass', label: 'Leadership Compass', icon: Compass },
  { id: 'culture', label: 'Culture Builder', icon: Heart },
  { id: 'insights', label: 'AI Insights', icon: Brain },
]

function Sidebar({ activeSection, onNavigate, collapsed, setCollapsed }) {
  return (
    <aside
      className={`fixed left-0 top-[73px] h-[calc(100vh-73px)] bg-white border-r border-[#276578]/20 z-30 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-52'
      }`}
    >
      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 bg-white border border-[#276578]/20 rounded-full flex items-center justify-center shadow-sm hover:bg-[#E8F4F8] transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-[#276578]" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-[#276578]" />
        )}
      </button>

      {/* Navigation Items */}
      <nav className="p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-all duration-200 ${
                isActive
                  ? 'bg-[#276578] text-white shadow-md'
                  : 'text-[#666666] hover:bg-[#E8F4F8] hover:text-[#276578]'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-[#3A7A8C]'}`} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          )
        })}
      </nav>

      {/* Bottom Section */}
      {!collapsed && (
        <div className="absolute bottom-4 left-3 right-3">
          <div className="p-3 rounded-xl bg-gradient-to-br from-[#276578]/10 to-[#E5A33A]/10 border border-[#276578]/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-[#E5A33A]" />
              <span className="text-xs font-semibold text-[#276578]">Pro Features</span>
            </div>
            <p className="text-xs text-[#666666] mb-2">Unlock advanced leadership analytics</p>
            <button className="w-full btn-primary text-xs py-1.5">
              Upgrade Now
            </button>
          </div>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
