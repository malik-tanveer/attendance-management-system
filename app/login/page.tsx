'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { firebaseConfigured } from '@/lib/firebase'
import { portalPath } from '@/lib/portal-navigation'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [role, setRole] = useState<'teacher' | 'student'>('teacher')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError(''); setLoading(true)
    try { await login(email, password, role, remember); router.push(portalPath(role)) }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Sign in failed. Check your details and try again.') }
    finally { setLoading(false) }
  }
  return <main className="min-h-screen grid lg:grid-cols-[1.05fr_.95fr] bg-[#f6f9f9]">
    <section className="hidden lg:flex flex-col justify-between p-12 xl:p-16 text-white bg-[#0b2e33] relative overflow-hidden">
      <div className="absolute -right-28 -bottom-32 w-[34rem] h-[34rem] rounded-full border border-white/10"/><div className="absolute -right-12 -bottom-16 w-[22rem] h-[22rem] rounded-full border border-white/10"/>
      <div className="flex gap-3 items-center relative"><img src="/IMG-20251206-WA0016.jpg" alt="School logo" className="w-12 h-12 rounded-xl object-cover bg-white"/><div><div className="font-bold text-lg">Sofotonic</div><div className="text-white/60 text-xs">School attendance portal</div></div></div>
      <div className="max-w-xl relative"><p className="uppercase tracking-[.22em] text-[#b8e3e9] text-xs font-bold mb-5">Attendance, made clear</p><h1 className="text-5xl xl:text-6xl leading-[1.08] font-semibold">Every school day, in one place.</h1><p className="text-white/65 mt-6 text-lg leading-relaxed">Simple tools for teachers to take attendance and students to stay on track.</p></div>
      <p className="text-xs text-white/45 relative">Grades 1–12 · School attendance management</p>
    </section>
    <section className="flex items-center justify-center p-6 sm:p-10"><div className="w-full max-w-md">
      <div className="lg:hidden flex items-center gap-3 mb-10"><img src="/IMG-20251206-WA0016.jpg" alt="School logo" className="w-11 h-11 rounded-xl object-cover"/><b className="text-[#0b2e33]">Sofotonic</b></div>
      <div className="mb-8"><p className="text-[#4f7c82] text-sm font-semibold">WELCOME BACK</p><h2 className="text-3xl font-bold text-[#0b2e33] mt-2">Sign in to your account</h2><p className="text-slate-500 mt-2">Choose how you use the school portal.</p></div>
      <div className="grid grid-cols-2 p-1 rounded-xl bg-[#e6f0f1] mb-6">{(['teacher','student'] as const).map(item=><button key={item} onClick={()=>setRole(item)} className={`py-3 rounded-lg text-sm font-semibold capitalize transition ${role===item?'bg-white text-[#0b2e33] shadow-sm':'text-slate-500 hover:text-[#0b2e33]'}`}>{item}</button>)}</div>
      {error&&<div role="alert" className="mb-5 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">{error}</div>}
      <form onSubmit={submit} className="space-y-5"><label className="block"><span className="text-sm font-medium text-slate-700">Email address</span><input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@school.edu" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 outline-none focus:border-[#4f7c82] focus:ring-4 focus:ring-[#b8e3e9]/45"/></label>
      <label className="block"><span className="text-sm font-medium text-slate-700">Password</span><input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 outline-none focus:border-[#4f7c82] focus:ring-4 focus:ring-[#b8e3e9]/45"/></label>
      <div className="text-right"><Link href="/forgot-password" className="text-sm font-medium text-[#376970] hover:underline">Forgot password?</Link></div>
      <label className="flex gap-2 items-center text-sm text-slate-600"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} className="accent-[#0b2e33]"/>Keep me signed in</label>
      <button disabled={loading} className="w-full rounded-xl bg-[#0b2e33] text-white py-3.5 font-semibold hover:bg-[#16464c] disabled:opacity-60">{loading?'Signing in…':`Sign in as ${role}`}</button></form>
      <div className="mt-6 text-center text-sm text-slate-500">New student? <Link href="/register" className="font-semibold text-[#376970] hover:underline">Create a student account</Link></div>
      <div className="mt-8 border-t border-slate-200 pt-5 text-center"><Link href="/school-login" className="text-xs text-slate-400 hover:text-[#376970]">School administration sign in</Link></div>
      {!firebaseConfigured&&<p className="mt-4 text-center text-xs text-amber-700">Firebase setup is pending. Demo accounts remain available for preview.</p>}
      {!firebaseConfigured&&<div className="mt-3 text-center text-xs text-slate-400">Demo: student@example.com / student123 · teacher@example.com / teacher123</div>}
    </div></section>
  </main>
}
