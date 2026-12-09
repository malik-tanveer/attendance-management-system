'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/sidebar'
import Dashboard from '@/components/pages/dashboard'
import Students from '@/components/pages/students'
import MarkAttendance from '@/components/pages/mark-attendance'
import Reports from '@/components/pages/reports'
import Settings from '@/components/pages/settings'
import Statistics from '@/components/pages/statistics'
import SchoolManagement from '@/components/pages/school-management'
import Navbar from '@/components/navbar'
import { ProtectedRoute } from '@/lib/route-guards'
import { useAuth } from '@/lib/auth-context'

export default function Home() {
  const router = useRouter()
  const { isAuthenticated, isLoading } = useAuth()
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, isLoading, router])

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (savedTheme) {
      setTheme(savedTheme)
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark')
      }
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setTheme(prefersDark ? 'dark' : 'light')
      if (prefersDark) {
        document.documentElement.classList.add('dark')
      }
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'students':
        return <Students />
      case 'mark-attendance':
        return <MarkAttendance />
      case 'reports':
        return <Reports />
      case 'settings':
        return <Settings />
      case 'statistics':
        return <Statistics />
      case 'staff':
        return <SchoolManagement section="staff" />
      case 'schedule':
        return <SchoolManagement section="schedule" />
      default:
        return <Dashboard />
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary mx-auto"></div>
          <p className="text-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar theme={theme} onThemeToggle={toggleTheme} />
          <main className="flex-1 overflow-auto">
            {renderPage()}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  )
}
