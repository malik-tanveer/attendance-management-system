import { NextRequest, NextResponse } from 'next/server'
import { User } from '@/lib/auth-types'

export async function PUT(request: NextRequest) {
  try {
    const { name, className } = await request.json()

    // Mock: In production, update in database
    const updatedUser: User = {
      id: '1',
      email: 'user@example.com',
      name,
      role: 'student',
      className,
      createdAt: new Date(),
    }

    return NextResponse.json(updatedUser)
  } catch (error) {
    console.error('Profile update error:', error)
    return NextResponse.json(
      { error: 'Profile update failed' },
      { status: 500 }
    )
  }
}
