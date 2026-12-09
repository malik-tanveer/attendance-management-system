import { User } from './auth-types'

export const DEMO_USERS: Record<string, { password: string; user: User }> = {
  'student@example.com': {
    password: 'student123',
    user: {
      id: '1',
      email: 'student@example.com',
      name: 'John Student',
      role: 'student',
      className: 'Class 10-A',
      createdAt: new Date('2024-01-15'),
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
      createdAt: new Date('2023-06-20'),
    },
  },
  'principal@example.com': {
    password: 'principal123',
    user: {
      id: '3',
      email: 'principal@example.com',
      name: 'School Principal',
      role: 'principal',
      createdAt: new Date('2022-03-10'),
    },
  },
}
