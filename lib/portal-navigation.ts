import {
  Activity, BarChart3, BookOpen, CalendarDays, CheckSquare, ClipboardList, Contact,
  FileClock, GraduationCap, HelpCircle, LayoutDashboard, Library, School, Settings2,
  Shield, Ticket, User, UserCheck, Users, WalletCards,
} from 'lucide-react'
import { UserRole } from '@/lib/auth-types'

export type PortalNavItem = { id: string; label: string; icon: typeof LayoutDashboard; group: string; permission?: string }

const nav: Record<UserRole, PortalNavItem[]> = {
  principal: [
    { id:'overview',label:'Overview',icon:LayoutDashboard,group:'Workspace' },
    { id:'school',label:'School Management',icon:School,group:'School' },
    { id:'classes',label:'Classes & Sections',icon:Library,group:'School' },
    { id:'subjects',label:'Subjects',icon:BookOpen,group:'School' },
    { id:'teachers',label:'Teacher Management',icon:GraduationCap,group:'People' },
    { id:'admins',label:'Admin Management',icon:Shield,group:'People' },
    { id:'coordinators',label:'Coordinator Management',icon:Contact,group:'People' },
    { id:'students',label:'Student Management',icon:Users,group:'People' },
    { id:'class-assignments',label:'Class Teacher Assignments',icon:UserCheck,group:'Academics' },
    { id:'timetable',label:'Timetable & Time Slots',icon:CalendarDays,group:'Academics' },
    { id:'teacher-attendance',label:'Teacher Attendance',icon:CheckSquare,group:'Attendance' },
    { id:'student-attendance',label:'Student Attendance',icon:ClipboardList,group:'Attendance' },
    { id:'leave-requests',label:'Leave Requests',icon:FileClock,group:'Attendance' },
    { id:'student-cards',label:'Student ID Cards',icon:WalletCards,group:'Tools' },
    { id:'reports',label:'Reports & Analytics',icon:BarChart3,group:'Tools' },
    { id:'invitations',label:'Invitations',icon:Ticket,group:'Administration' },
    { id:'activity-logs',label:'Activity Logs',icon:Activity,group:'Administration' },
    { id:'school-settings',label:'School Settings',icon:Settings2,group:'Administration' },
    { id:'profile',label:'Profile',icon:User,group:'Account' },
  ],
  admin: [
    {id:'overview',label:'Dashboard',icon:LayoutDashboard,group:'Workspace'},
    {id:'students',label:'Students',icon:Users,group:'School',permission:'students'},
    {id:'teachers',label:'Teachers',icon:GraduationCap,group:'School',permission:'teachers'},
    {id:'classes',label:'Classes',icon:Library,group:'School',permission:'classes'},
    {id:'subjects',label:'Subjects',icon:BookOpen,group:'School',permission:'subjects'},
    {id:'timetable',label:'Timetable',icon:CalendarDays,group:'Academics',permission:'timetable'},
    {id:'student-attendance',label:'Attendance',icon:CheckSquare,group:'Academics',permission:'attendance'},
    {id:'student-cards',label:'Student Cards',icon:WalletCards,group:'Tools',permission:'student-cards'},
    {id:'reports',label:'Reports',icon:BarChart3,group:'Tools',permission:'reports'},
    {id:'profile',label:'Profile',icon:User,group:'Account'},
  ],
  coordinator: [
    {id:'overview',label:'Dashboard',icon:LayoutDashboard,group:'Workspace'},
    {id:'assigned-classes',label:'Assigned Classes',icon:Library,group:'Academics'},
    {id:'assigned-subjects',label:'Assigned Subjects',icon:BookOpen,group:'Academics'},
    {id:'teachers',label:'Teachers',icon:GraduationCap,group:'School',permission:'teachers'},
    {id:'students',label:'Students',icon:Users,group:'School'},
    {id:'timetable',label:'Timetable',icon:CalendarDays,group:'Academics'},
    {id:'attendance-monitoring',label:'Attendance Monitoring',icon:CheckSquare,group:'Academics'},
    {id:'reports',label:'Reports',icon:BarChart3,group:'Tools'},
    {id:'profile',label:'Profile',icon:User,group:'Account'},
  ],
  teacher: [
    {id:'overview',label:'Dashboard',icon:LayoutDashboard,group:'Workspace'},
    {id:'teacher-attendance',label:'My Attendance',icon:CheckSquare,group:'My School'},
    {id:'leave-requests',label:'My Leave Requests',icon:FileClock,group:'My School'},
    {id:'my-classes',label:'My Classes',icon:Library,group:'Academics'},
    {id:'students',label:'My Students',icon:Users,group:'Academics'},
    {id:'my-subjects',label:'My Subjects',icon:BookOpen,group:'Academics'},
    {id:'class-assignments',label:'Class Teacher Panel',icon:UserCheck,group:'Academics'},
    {id:'timetable',label:'Timetable',icon:CalendarDays,group:'Academics'},
    {id:'mark-attendance',label:'Mark Attendance',icon:ClipboardList,group:'Attendance'},
    {id:'student-cards',label:'Student Cards',icon:WalletCards,group:'Tools',permission:'student-cards'},
    {id:'profile',label:'Profile',icon:User,group:'Account'},
  ],
  student: [
    {id:'overview',label:'Dashboard',icon:LayoutDashboard,group:'My School'},
    {id:'my-attendance',label:'My Attendance',icon:CheckSquare,group:'My School'},
    {id:'my-timetable',label:'My Timetable',icon:CalendarDays,group:'My School'},
    {id:'my-student-card',label:'My Student Card',icon:WalletCards,group:'My School'},
    {id:'profile',label:'My Profile',icon:User,group:'Account'},
    {id:'help',label:'Help & Support',icon:HelpCircle,group:'Account'},
  ],
}

export function getPortalNavigation(role: UserRole, permissions: string[] = []) {
  return nav[role].filter((item) => !item.permission || role === 'principal' || permissions.includes(item.permission))
}

export function portalPath(role: UserRole, page = 'overview') {
  return page === 'overview' ? `/${role}` : `/${role}/${page}`
}

export function getPortalLabel(page: string) {
  for (const items of Object.values(nav)) {
    const item = items.find((entry) => entry.id === page)
    if (item) return item.label
  }
  return 'Overview'
}
