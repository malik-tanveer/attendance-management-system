'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, deleteUser, setPersistence, browserLocalPersistence, browserSessionPersistence } from 'firebase/auth'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { AuthContextType, User } from './auth-types'
import { firebaseAuth, firestore } from './firebase'
import { DEMO_USERS } from './demo-data'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const db = firestore
    const auth = firebaseAuth
    if (!auth || !db) {
      try {
        const data = localStorage.getItem('user')
        if (data) setUser(JSON.parse(data))
      } catch { localStorage.removeItem('user') }
      setIsLoading(false)
      return
    }
    return onAuthStateChanged(auth, async (account) => {
      if (!account) { setUser(null); setIsLoading(false); return }
      try {
        const profile = await getDoc(doc(db, 'users', account.uid))
        setUser(profile.exists() ? ({ id: account.uid, ...profile.data() } as User) : null)
      } catch (error) { console.error('Could not load account profile', error); setUser(null) }
      setIsLoading(false)
    })
  }, [])

  const login: AuthContextType['login'] = async (email, password, role, rememberMe) => {
    setIsLoading(true)
    try {
      if (firebaseAuth && firestore) {
        await setPersistence(firebaseAuth, rememberMe ? browserLocalPersistence : browserSessionPersistence)
        const credential = await signInWithEmailAndPassword(firebaseAuth, email, password)
        const profile = await getDoc(doc(firestore, 'users', credential.user.uid))
        if (!profile.exists()) { await signOut(firebaseAuth); throw new Error('Account profile is not configured. Contact your school administrator.') }
        const account = { id: credential.user.uid, ...profile.data() } as User
        if (account.role !== role) { await signOut(firebaseAuth); throw new Error(`This account is registered as ${account.role}. Choose the matching login type.`) }
        setUser(account)
        if (rememberMe) localStorage.setItem('user', JSON.stringify(account))
        else localStorage.removeItem('user')
        return
      }
      const record = DEMO_USERS[email.toLowerCase()]
      if (!record || record.password !== password || record.user.role !== role) throw new Error('Invalid email, password, or login type.')
      setUser(record.user)
      if (rememberMe) localStorage.setItem('user', JSON.stringify(record.user))
    } finally { setIsLoading(false) }
  }

  const register: AuthContextType['register'] = async (email, password, name, role, className) => {
    if (!firebaseAuth || !firestore) throw new Error('Firebase is not configured. Add the Firebase keys to .env.local first.')
    if (role !== 'student' && role !== 'teacher') throw new Error('School administration accounts are assigned by the Principal.')
    setIsLoading(true)
    try {
      const normalizedEmail = email.trim().toLowerCase()
      let assignedRole: User['role'] = 'student'
      let assignedClass: string | undefined = className
      let assignedClassLevel: number | undefined
      let subjects: string[] = []
      let timeSlots: string[] = []
      const credential = await createUserWithEmailAndPassword(firebaseAuth, normalizedEmail, password)
      if (role === 'teacher') {
        const inviteRef = doc(firestore, 'staffInvites', normalizedEmail)
        const invite = await getDoc(inviteRef).catch(async () => {
          await deleteUser(credential.user)
          throw new Error('Could not read your invitation. Please contact your Principal.')
        })
        if (!invite.exists()) {
          await deleteUser(credential.user)
          throw new Error('No invitation found for this email. Ask your Principal to add you first.')
        }
        assignedRole = invite.data().role as User['role']
        assignedClass = invite.data().className
        assignedClassLevel = invite.data().classLevel
        subjects = invite.data().subjects || []
        timeSlots = invite.data().timeSlots || []
      }
      const profile: User = { id: credential.user.uid, email: normalizedEmail, name, role: assignedRole, className: assignedClass, classLevel: assignedClassLevel || (className ? Number(className.match(/\d+/)?.[0]) : undefined), subjects, timeSlots, createdAt: new Date().toISOString() }
      await setDoc(doc(firestore, 'users', credential.user.uid), profile)
      if (role === 'student') await setDoc(doc(firestore, 'students', credential.user.uid), { name, email: normalizedEmail, className, classLevel: Number(className?.match(/\d+/)?.[0] || 1), section: className?.split('-')[1] || 'A', rollNo: credential.user.uid.slice(-6), guardianPhone: '', createdAt: new Date().toISOString(), schoolId: 'default-school', accountId: credential.user.uid })
      if (role === 'teacher') await updateDoc(doc(firestore, 'staffInvites', normalizedEmail), { claimedUid: credential.user.uid, status: 'active' })
      setUser(profile)
    } finally { setIsLoading(false) }
  }

  const logout = async () => {
    if (firebaseAuth) await signOut(firebaseAuth)
    setUser(null); localStorage.removeItem('user')
  }

  const updateProfile = async (name: string, className?: string) => {
    if (!user) return
    const updates = { name, className: firebaseAuth ? user.className : className }
    if (firestore && user.id) await updateDoc(doc(firestore, 'users', user.id), { name })
    const updated = { ...user, ...updates }; setUser(updated); localStorage.setItem('user', JSON.stringify(updated))
  }

  return <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, register, logout, updateProfile }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
