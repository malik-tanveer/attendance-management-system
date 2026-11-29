'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { UserRole } from '@/lib/auth-types'
import { firebaseConfigured } from '@/lib/firebase'
import { portalPath } from '@/lib/portal-navigation'

export default function SchoolLogin() {
  const router=useRouter(); const {login}=useAuth(); const [role,setRole]=useState<UserRole>('principal'); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState(''); const [busy,setBusy]=useState(false)
  async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError('');try{await login(email,password,role,true);router.push(portalPath(role))}catch(err){setError(err instanceof Error?err.message:'Unable to sign in')}finally{setBusy(false)}}
  return <main className="min-h-screen bg-[#f6f9f9] flex items-center justify-center p-5"><div className="w-full max-w-md rounded-2xl bg-white border border-slate-100 shadow-xl p-8"><img src="/IMG-20251206-WA0016.jpg" alt="School logo" className="w-14 h-14 rounded-xl object-cover"/><p className="mt-7 text-xs tracking-[.2em] font-bold text-[#4f7c82]">SCHOOL ADMINISTRATION</p><h1 className="mt-2 text-3xl font-bold text-[#0b2e33]">Team sign in</h1><p className="text-slate-500 mt-2">For principals, administrators and coordinators.</p>{!firebaseConfigured&&<p className="mt-4 rounded-lg bg-[#eaf4f5] p-3 text-xs text-[#376970]">Demo Principal: principal@example.com / principal123</p>}{error&&<p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}<form onSubmit={submit} className="mt-6 space-y-4"><label className="block text-sm font-medium">Role<select value={role} onChange={e=>setRole(e.target.value as UserRole)} className="mt-2 w-full rounded-lg border p-3 bg-white"><option value="principal">Principal</option><option value="admin">Admin</option><option value="coordinator">Coordinator</option></select></label><label className="block text-sm font-medium">Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-lg border p-3"/></label><label className="block text-sm font-medium">Password<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-lg border p-3"/></label><button disabled={busy} className="w-full rounded-lg bg-[#0b2e33] text-white py-3 font-semibold disabled:opacity-60">{busy?'Signing in…':'Sign in'}</button></form><Link href="/login" className="mt-6 block text-center text-sm text-[#376970]">Back to Teacher / Student login</Link></div></main>
}
