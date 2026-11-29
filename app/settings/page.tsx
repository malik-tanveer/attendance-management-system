'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { portalPath } from '@/lib/portal-navigation'
export default function SettingsRedirect(){const {user,isLoading}=useAuth();const router=useRouter();useEffect(()=>{if(!isLoading)router.replace(user?portalPath(user.role,'profile'):'/login')},[isLoading,user,router]);return <div className="grid min-h-screen place-items-center text-slate-500">Opening profile…</div>}
