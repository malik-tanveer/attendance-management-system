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
  permissions?: string[]
  assignedClassIds?: string[]
  assignedClassNames?: string[]
  assignedSubjectIds?: string[]
  assignedTimeSlotIds?: string[]
  section?: string
  rollNo?: string
  studentId?: string
  academicSession?: string
  contactPhone?: string
  photoURL?: string
  createdAt?: Date | string
}

export interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string, role: UserRole, rememberMe: boolean) => Promise<void>
  register: (email: string, password: string, name: string, role: UserRole, className?: string) => Promise<void>
  startStaffRegistration: (email: string, password: string, name: string, invitationToken: string) => Promise<void>
  acceptInvitation: (invitationToken: string) => Promise<User>
  logout: () => Promise<void>
  updateProfile: (name: string, className?: string, contactPhone?: string) => Promise<void>
}
