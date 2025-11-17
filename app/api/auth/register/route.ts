import { NextRequest, NextResponse } from 'next/server'
import { User, UserRole } from '@/lib/auth-types'

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, role, className } = await request.json()

    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Mock: In production, hash password and store in database
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role: role as UserRole,
      className,
      createdAt: new Date(),
    }

    return NextResponse.json(newUser)
  } catch (error) {
    console.error('Register error:', error)
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    )
  }
}
