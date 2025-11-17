export type UserRole = 'student' | 'teacher' | 'professor'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  className?: string // For students and teachers
  schoolId?: string
  createdAt: Date
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string, rememberMe: boolean) => Promise<void>
  register: (email: string, password: string, name: string, role: UserRole, className?: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (name: string, className?: string) => Promise<void>
}
