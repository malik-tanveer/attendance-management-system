'use client'

import { Moon, Sun, User } from 'lucide-react'

interface NavbarProps {
  theme: 'light' | 'dark'
  onThemeToggle: () => void
}

export default function Navbar({ theme, onThemeToggle }: NavbarProps) {
  return (
    <nav className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <h2 className="text-xl font-semibold text-foreground">Attendance System</h2>
      
      <div className="flex items-center gap-4">
        <button
          onClick={onThemeToggle}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-foreground" />
          ) : (
            <Sun className="w-5 h-5 text-foreground" />
          )}
        </button>
        
        <button className="p-2 hover:bg-muted rounded-lg transition-colors">
          <User className="w-5 h-5 text-foreground" />
        </button>
      </div>
    </nav>
  )
}
