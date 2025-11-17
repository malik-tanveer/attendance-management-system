'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from './auth-context'
import { UserRole } from './auth-types'

export function ProtectedRoute({ 
  children, 
  allowedRoles 
}: { 
  children: React.ReactNode
  allowedRoles?: UserRole[] 
}) {
  const { isAuthenticated, isLoading, user } = useAuth()
  const router = useRouter()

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

  if (!isAuthenticated) {
    router.push('/login')
    return null
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    router.push('/dashboard')
    return null
  }

  return <>{children}</>
}
