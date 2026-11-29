'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { portalPath } from '@/lib/portal-navigation'

export default function DashboardRedirect() {
  const router = useRouter()
  const {user,isLoading}=useAuth()

  useEffect(() => {
    if(!isLoading)router.replace(user?portalPath(user.role):'/login')
  }, [router,user,isLoading])

  return null
}
