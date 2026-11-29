'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/sidebar'
import Navbar from '@/components/navbar'
import Dashboard from '@/components/pages/dashboard'
import Students from '@/components/pages/students'
import MarkAttendance from '@/components/pages/mark-attendance'
import Reports from '@/components/pages/reports'
import Settings from '@/components/pages/settings'
import SchoolManagement from '@/components/pages/school-management'
import Invitations from '@/components/pages/invitations'
import LeaveRequests from '@/components/pages/leave-requests'
import PeopleDirectory from '@/components/pages/people-directory'
import SchoolSettings from '@/components/pages/school-settings'
import ActivityLogs from '@/components/pages/activity-logs'
import AssignedAcademics from '@/components/pages/assigned-academics'
import { useAuth } from '@/lib/auth-context'
import { getPortalNavigation, portalPath } from '@/lib/portal-navigation'
import { UserRole } from '@/lib/auth-types'

const roles: UserRole[] = ['principal','admin','coordinator','teacher','student']

export default function PortalShell({role,page}:{role:string;page:string}) {
 const router=useRouter();const {user,isLoading}=useAuth();const [theme,setTheme]=useState<'light'|'dark'>('light');const [mobileOpen,setMobileOpen]=useState(false)
 useEffect(()=>{if(!isLoading){if(!user)router.replace('/login');else if(user.role!==role)router.replace(portalPath(user.role));else if(!getPortalNavigation(user.role,user.permissions).some(item=>item.id===page))router.replace(portalPath(user.role))}},[isLoading,user,role,page,router])
 useEffect(()=>{const saved=localStorage.getItem('theme') as 'light'|'dark'|null;if(saved){setTheme(saved);document.documentElement.classList.toggle('dark',saved==='dark')}},[])
 const toggle=()=>{const next=theme==='light'?'dark':'light';setTheme(next);localStorage.setItem('theme',next);document.documentElement.classList.toggle('dark',next==='dark')}
 if(isLoading||!user||!roles.includes(role as UserRole)||user.role!==role||!getPortalNavigation(user.role,user.permissions).some(item=>item.id===page))return <div className="grid min-h-screen place-items-center text-sm text-slate-500">Loading your secure workspace…</div>
 const render=()=>{switch(page){case 'overview':return <Dashboard/>;case 'profile':return <Settings/>;case 'school-settings':return <SchoolSettings/>;case 'activity-logs':return <ActivityLogs/>;case 'students':case 'my-student-card':case 'student-cards':return <Students/>;case 'mark-attendance':return <MarkAttendance/>;case 'reports':return <Reports/>;case 'invitations':return <Invitations/>;case 'teachers':return <PeopleDirectory role="teacher"/>;case 'admins':return <PeopleDirectory role="admin"/>;case 'coordinators':return <PeopleDirectory role="coordinator"/>;case 'classes':case 'school':return <SchoolManagement section="staff"/>;case 'assigned-classes':case 'my-classes':return <AssignedAcademics kind="classes"/>;case 'assigned-subjects':case 'my-subjects':return <AssignedAcademics kind="subjects"/>;case 'timetable':case 'my-timetable':return user.role==='principal'||user.role==='admin'?<SchoolManagement section="schedule"/>:<AssignedAcademics kind="timetable"/>;case 'leave-requests':return <LeaveRequests/>;case 'class-assignments':return user.role==='principal'?<PeopleDirectory role="teacher"/>:<AssignedAcademics kind="classes"/>;case 'student-attendance':case 'attendance-monitoring':case 'teacher-attendance':case 'my-attendance':return <Reports/>;case 'help':return <div className="m-6 rounded-2xl border bg-white p-7"><h1 className="text-2xl font-bold text-[#0b2e33]">Help & Support</h1><p className="mt-2 text-slate-500">For class, attendance or account corrections, contact your school administration.</p><a href="/help" className="mt-4 inline-block font-semibold text-[#376970]">Open Sofotonic Help Center →</a></div>;default:return <Dashboard/>}}
 return <div className="flex min-h-screen bg-[#f6f9f9]"><Sidebar role={user.role} currentPage={page} onPageChange={()=>{}} mobileOpen={mobileOpen} onMobileClose={()=>setMobileOpen(false)}/><div className="flex min-w-0 flex-1 flex-col"><Navbar theme={theme} onThemeToggle={toggle} onMobileMenu={()=>setMobileOpen(true)} currentPage={page} role={user.role}/><main className="min-w-0 flex-1 overflow-auto">{render()}</main></div></div>
}
