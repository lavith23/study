'use client'

// Root component with context providers
import { AuthProvider } from '@/context/AuthContext'
import { ThemeProvider } from '@/context/ThemeContext'
import LoginPage from '@/components/LoginPage'
import FriendsSidebar from '@/components/FriendsSidebar'
import ChatSidebar from '@/components/ChatSidebar'
import EnhancedStudyDashboard from '@/components/Dashboard/EnhancedStudyDashboard'
import { useAuth } from '@/context/AuthContext'

function AppContent() {
  const { isLoggedIn } = useAuth()

  if (!isLoggedIn) {
    return <LoginPage />
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <FriendsSidebar />
      <div className="flex-1 overflow-auto">
        <EnhancedStudyDashboard />
        <ChatSidebar />
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  )
}