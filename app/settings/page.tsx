'use client'

import { ProtectedRoute } from '@/lib/route-guards'
import Settings from '@/components/pages/settings'

export default function SettingsPage() {
  return (
    <ProtectedRoute>
      <Settings />
    </ProtectedRoute>
  )
}
