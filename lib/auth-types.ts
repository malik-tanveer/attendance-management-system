export type UserRole = 'student' | 'teacher' | 'principal' | 'admin' | 'coordinator'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  className?: string
  classLevel?: number
  subjects?: string[]
  timeSlots?: string[]
  schoolId?: string
  createdAt?: Date | string
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string, role: UserRole, rememberMe: boolean) => Promise<void>
  register: (email: string, password: string, name: string, role: UserRole, className?: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (name: string, className?: string) => Promise<void>
}
