import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Main application store using Zustand
export const useStore = create(
  persist(
    (set, get) => ({
      // User state (from federation)
      user: null,
      isAuthenticated: false,
      token: null,

      // Set user from federation
      setUser: (user, token) => set({
        user,
        token,
        isAuthenticated: !!user
      }),

      // Clear user (logout)
      clearUser: () => set({
        user: null,
        token: null,
        isAuthenticated: false
      }),

      // Dashboard state
      dashboardData: null,
      setDashboardData: (data) => set({ dashboardData: data }),

      // Laws state
      laws: [],
      setLaws: (laws) => set({ laws }),

      // Selected law for detail view
      selectedLaw: null,
      setSelectedLaw: (law) => set({ selectedLaw: law }),

      // Assessment state
      assessmentInProgress: false,
      assessmentResults: null,
      startAssessment: () => set({ assessmentInProgress: true, assessmentResults: null }),
      completeAssessment: (results) => set({ assessmentInProgress: false, assessmentResults: results }),

      // AI Insights
      insights: [],
      setInsights: (insights) => set({ insights }),
      addInsight: (insight) => set((state) => ({
        insights: [...state.insights, insight]
      })),

      // UI state
      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({
        sidebarCollapsed: !state.sidebarCollapsed
      })),

      activeSection: 'dashboard',
      setActiveSection: (section) => set({ activeSection: section }),

      // Loading states
      loading: {
        dashboard: false,
        laws: false,
        assessment: false,
        insights: false
      },
      setLoading: (key, value) => set((state) => ({
        loading: { ...state.loading, [key]: value }
      })),

      // Error state
      error: null,
      setError: (error) => set({ error }),
      clearError: () => set({ error: null }),

      // Notifications
      notifications: [],
      addNotification: (notification) => set((state) => ({
        notifications: [...state.notifications, {
          id: Date.now(),
          timestamp: new Date().toISOString(),
          ...notification
        }]
      })),
      removeNotification: (id) => set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id)
      })),
      clearNotifications: () => set({ notifications: [] }),
    }),
    {
      name: 'maxwell-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        sidebarCollapsed: state.sidebarCollapsed,
      }),
    }
  )
)

export default useStore
