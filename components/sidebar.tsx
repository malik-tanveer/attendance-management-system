'use client'

import { LayoutDashboard, Users, CheckCircle2, BarChart3, SettingsIcon, GraduationCap, CalendarDays } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'

interface SidebarProps {
  currentPage: string
  onPageChange: (page: string) => void
}

const menuItemsByRole = {
  student: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'reports', label: 'My Attendance', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
  teacher: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'mark-attendance', label: 'Mark Attendance', icon: CheckCircle2 },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
  principal: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students & Cards', icon: Users },
    { id: 'staff', label: 'Staff & Classes', icon: GraduationCap },
    { id: 'schedule', label: 'Subjects & Slots', icon: CalendarDays },
    { id: 'statistics', label: 'Statistics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
  admin: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'staff', label: 'Staff & Classes', icon: GraduationCap },
    { id: 'statistics', label: 'Statistics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
  coordinator: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'schedule', label: 'Subjects & Slots', icon: CalendarDays },
    { id: 'statistics', label: 'Statistics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ],
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const { user } = useAuth()
  
  const menuItems = user ? menuItemsByRole[user.role] : []

  return (
    <aside className="w-16 md:w-64 shrink-0 bg-card border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-3 md:p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 md:w-10 md:h-10 shrink-0 rounded-lg overflow-hidden bg-white flex items-center justify-center">
            <img src="/IMG-20251206-WA0016.jpg" alt="School logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="hidden md:block text-xl font-bold text-foreground">AttendHub</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 md:p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              title={item.label}
              className={`w-full flex items-center justify-center md:justify-start gap-0 md:gap-3 px-0 md:px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="hidden md:inline font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="hidden md:block p-4 border-t border-border">
        <p className="text-sm text-muted-foreground text-center">
          © 2025 AttendHub
        </p>
      </div>
    </aside>
  )
}
