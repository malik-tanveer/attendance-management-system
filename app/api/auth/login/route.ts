import { NextRequest, NextResponse } from 'next/server'
import { User } from '@/lib/auth-types'

// Mock database - replace with real database
const mockUsers: Record<string, { password: string; user: User }> = {
  'student@example.com': {
    password: 'student123',
    user: {
      id: '1',
      email: 'student@example.com',
      name: 'John Student',
      role: 'student',
      className: 'Class 10-A',
      createdAt: new Date(),
    },
  },
  'teacher@example.com': {
    password: 'teacher123',
    user: {
      id: '2',
      email: 'teacher@example.com',
      name: 'Jane Teacher',
      role: 'teacher',
      className: 'Class 10-A',
      createdAt: new Date(),
    },
  },
  'professor@example.com': {
    password: 'professor123',
    user: {
      id: '3',
      email: 'professor@example.com',
      name: 'Dr. Professor',
      role: 'professor',
      createdAt: new Date(),
    },
  },
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password required' },
        { status: 400 }
      )
    }

    const userRecord = mockUsers[email]

    if (!userRecord || userRecord.password !== password) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      )
    }

    return NextResponse.json(userRecord.user)
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    )
  }
}
