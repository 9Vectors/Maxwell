import { Settings, Bell, User } from 'lucide-react'

function Header() {
  return (
    <header
      className="relative border-b border-[#276578]/20 backdrop-blur-xl sticky top-0 z-40"
      style={{ background: 'rgba(255, 255, 255, 0.9)' }}
    >
      <div className="flex items-center px-4 py-4">
        {/* Logo - Fixed at top left */}
        <div className="flex items-center gap-3 min-w-[200px]">
          {/* Icon with gradient background */}
          <div className="relative">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #276578 0%, #3A7A8C 100%)',
                boxShadow: '0 4px 14px rgba(39, 101, 120, 0.3)'
              }}
            >
              <span className="text-white font-bold text-sm">M</span>
            </div>
            {/* Orange accent dot */}
            <div
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
              style={{ backgroundColor: '#E5A33A', borderColor: '#FFFFFF' }}
            />
          </div>

          {/* Product name + Tagline */}
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              <span style={{ color: '#276578' }}>Maxwell</span>
              <span style={{ color: '#E5A33A' }}>.ai</span>
            </h1>
            <p className="text-xs" style={{ color: '#3A7A8C' }}>Leadership Intelligence</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-8 w-px bg-[#276578]/20 mx-4" />

        {/* Rest of header content */}
        <div className="flex-1 flex items-center justify-between pl-2">
          {/* Context Info */}
          <div className="flex items-center gap-4">
            <div>
              <p className="text-sm font-medium text-text-primary">TheGreyMatter.ai</p>
              <p className="text-xs text-text-secondary">Maxwell 21 Laws Framework</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button className="btn-secondary">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Notifications</span>
            </button>
            <button className="btn-secondary">
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </button>
            <button className="btn-primary">
              <User className="w-4 h-4" />
              <span>Profile</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
