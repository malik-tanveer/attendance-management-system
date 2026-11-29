'use client'

import { Menu, Moon, Sun } from 'lucide-react'
import { getPortalLabel } from '@/lib/portal-navigation'
import { UserRole } from '@/lib/auth-types'

export default function Navbar({theme,onThemeToggle,onMobileMenu,currentPage,role}:{theme:'light'|'dark';onThemeToggle:()=>void;onMobileMenu:()=>void;currentPage:string;role:UserRole}){
 return <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center justify-between border-b border-[#dce7e8] bg-white/95 px-4 backdrop-blur md:px-7">
  <div className="flex min-w-0 items-center gap-3"><button onClick={onMobileMenu} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Open navigation"><Menu size={20}/></button><div className="min-w-0"><div className="flex items-center gap-2 text-xs text-slate-400"><span className="hidden sm:inline">{role[0].toUpperCase()+role.slice(1)} portal</span><span className="hidden sm:inline">/</span><span className="truncate font-semibold text-[#376970]">{getPortalLabel(currentPage)}</span></div><h1 className="truncate text-sm font-semibold text-[#0b2e33] sm:hidden">{getPortalLabel(currentPage)}</h1></div></div>
  <button onClick={onThemeToggle} className="rounded-xl border border-[#e1e9e9] p-2.5 text-slate-500 transition hover:bg-[#f3f7f7] hover:text-[#0b2e33]" aria-label={theme==='light'?'Switch to dark theme':'Switch to light theme'}>{theme==='light'?<Moon size={17}/>:<Sun size={17}/>}</button>
 </header>
}
