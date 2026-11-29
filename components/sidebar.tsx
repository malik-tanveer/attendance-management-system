'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronDown, ChevronLeft, ChevronRight, LogOut, X } from 'lucide-react'
import { getPortalNavigation, portalPath } from '@/lib/portal-navigation'
import { useAuth } from '@/lib/auth-context'
import { UserRole } from '@/lib/auth-types'

type SidebarProps = { role:UserRole; currentPage:string; onPageChange:(page:string)=>void; mobileOpen:boolean; onMobileClose:()=>void }

export default function Sidebar({role,currentPage,onPageChange,mobileOpen,onMobileClose}:SidebarProps){
 const {user,logout}=useAuth();const router=useRouter();const [collapsed,setCollapsed]=useState(false);const [openGroups,setOpenGroups]=useState<Record<string,boolean>>({Workspace:true,School:true,People:true,Academics:true,Attendance:true,'My School':true,Account:true,Tools:true,Administration:true});
 const items=useMemo(()=>getPortalNavigation(role,user?.permissions||[]),[role,user?.permissions]);const groups=[...new Set(items.map(item=>item.group))]
 const navigate=(page:string)=>{onPageChange(page);router.push(portalPath(role,page));onMobileClose()}
 const signOut=async()=>{await logout();router.replace('/login')}
 const initials=user?.name.split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase()||'S'
 return <>
  {mobileOpen&&<button aria-label="Close navigation" onClick={onMobileClose} className="fixed inset-0 z-40 bg-slate-950/45 lg:hidden"/>}
  <aside className={`fixed inset-y-0 left-0 z-50 flex h-dvh flex-col border-r border-[#dce7e8] bg-white transition-all duration-200 lg:relative lg:translate-x-0 ${collapsed?'lg:w-[84px]':'lg:w-[272px]'} w-[286px] ${mobileOpen?'translate-x-0':'-translate-x-full'}`}>
   <div className={`flex h-[76px] shrink-0 items-center border-b border-[#edf2f2] ${collapsed?'lg:justify-center px-4':'justify-between px-5'}`}>
    <button onClick={()=>navigate('overview')} className="flex min-w-0 items-center gap-3 text-left" aria-label="Sofotonic home"><img src="/IMG-20251206-WA0016.jpg" alt="Sofotonic logo" className="h-10 w-10 shrink-0 rounded-xl object-cover"/><span className={`${collapsed?'lg:hidden':''} truncate`}><strong className="block text-[15px] font-bold tracking-tight text-[#0b2e33]">Sofotonic</strong><small className="block text-[11px] text-slate-500">School portal</small></span></button>
    <button onClick={onMobileClose} aria-label="Close menu" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"><X size={19}/></button>
   </div>
   <div className={`px-4 py-3 ${collapsed?'lg:px-2':''}`}><div className={`flex items-center gap-2 rounded-xl bg-[#f1f7f7] px-3 py-2.5 ${collapsed?'lg:justify-center lg:px-2':''}`}><span className="h-2 w-2 rounded-full bg-[#4f7c82]"/><span className={`text-[11px] font-semibold uppercase tracking-[.12em] text-[#376970] ${collapsed?'lg:hidden':''}`}>{role} portal</span></div></div>
   <nav className={`min-h-0 flex-1 space-y-3 overflow-y-auto px-3 pb-4 ${collapsed?'lg:px-2':''}`} aria-label="Portal navigation">
    {groups.map(group=>{const groupItems=items.filter(item=>item.group===group);const expanded=openGroups[group]!==false;return <section key={group}>
      {groups.length>1&&<button onClick={()=>setOpenGroups(old=>({...old,[group]:!expanded}))} className={`flex w-full items-center justify-between px-3 pb-1.5 pt-2 text-[10px] font-bold uppercase tracking-[.14em] text-slate-400 ${collapsed?'lg:justify-center lg:px-0':''}`}><span className={collapsed?'lg:hidden':''}>{group}</span><ChevronDown size={13} className={`${expanded?'':'-rotate-90'} transition-transform ${collapsed?'lg:hidden':''}`}/></button>}
      {expanded&&<div className="space-y-1">{groupItems.map(item=>{const Icon=item.icon;const active=currentPage===item.id;return <button key={item.id} title={collapsed?item.label:undefined} aria-current={active?'page':undefined} onClick={()=>navigate(item.id)} className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors ${collapsed?'lg:justify-center lg:px-0':''} ${active?'bg-[#e9f3f4] font-semibold text-[#0b2e33]':'font-medium text-slate-600 hover:bg-slate-50 hover:text-[#0b2e33]'}`}>
        {active&&<span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#4f7c82]"/>}<Icon size={18} strokeWidth={active?2.25:1.8} className={active?'text-[#376970]':'text-slate-400 group-hover:text-[#4f7c82]'}/><span className={collapsed?'lg:hidden':''}>{item.label}</span>
      </button>})}</div>}
    </section>})}
   </nav>
   <div className={`shrink-0 border-t border-[#edf2f2] p-3 ${collapsed?'lg:px-2':''}`}>
    <button onClick={()=>navigate('profile')} className={`flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-slate-50 ${collapsed?'lg:justify-center':''}`}><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0b2e33] text-xs font-bold text-white">{initials}</span><span className={`min-w-0 flex-1 ${collapsed?'lg:hidden':''}`}><span className="block truncate text-xs font-semibold text-[#0b2e33]">{user?.name||'School user'}</span><span className="block truncate text-[11px] capitalize text-slate-500">{role}</span></span></button>
    <div className={`mt-1 flex gap-1 ${collapsed?'lg:flex-col':''}`}><button onClick={()=>navigate('profile')} title="Profile settings" className={`flex flex-1 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 ${collapsed?'lg:justify-center lg:px-2':''}`}><span className={collapsed?'lg:hidden':''}>Profile</span><span className="hidden"><ChevronRight/></span></button><button onClick={signOut} title="Sign out" className={`flex flex-1 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-red-50 hover:text-red-700 ${collapsed?'lg:justify-center lg:px-2':''}`}><LogOut size={15}/><span className={collapsed?'lg:hidden':''}>Sign out</span></button></div>
    <button onClick={()=>setCollapsed(v=>!v)} className="mt-2 hidden w-full items-center justify-center rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:flex" aria-label={collapsed?'Expand sidebar':'Collapse sidebar'}>{collapsed?<ChevronRight size={17}/>:<ChevronLeft size={17}/>}</button>
   </div>
  </aside>
 </>
}
