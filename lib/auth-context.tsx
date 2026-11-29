'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, setPersistence, browserLocalPersistence, browserSessionPersistence, sendEmailVerification, updateProfile as updateAuthProfile } from 'firebase/auth'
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
    if (role !== 'student') throw new Error('Staff roles can only be assigned through a Principal invitation.')
    setIsLoading(true)
    try {
      const normalizedEmail = email.trim().toLowerCase()
      const credential = await createUserWithEmailAndPassword(firebaseAuth, normalizedEmail, password)
      const profile: User = { id: credential.user.uid, email: normalizedEmail, name, role: 'student', studentId: credential.user.uid, schoolId: 'default-school', academicSession: `${new Date().getFullYear()}-${new Date().getFullYear()+1}`, permissions: [], createdAt: new Date().toISOString() }
      await setDoc(doc(firestore, 'users', credential.user.uid), profile)
      await setDoc(doc(firestore, 'students', credential.user.uid), { ...profile, guardianPhone: '', schoolId: 'default-school', accountId: credential.user.uid })
      setUser(profile)
    } finally { setIsLoading(false) }
  }

  const startStaffRegistration: AuthContextType['startStaffRegistration'] = async (email, password, name, invitationToken) => {
    if (!firebaseAuth) throw new Error('Firebase is not configured.')
    const credential = await createUserWithEmailAndPassword(firebaseAuth, email.trim().toLowerCase(), password)
    await updateAuthProfile(credential.user, { displayName: name.trim() })
    await sendEmailVerification(credential.user, { url: `${window.location.origin}/register?invite=${encodeURIComponent(invitationToken)}` })
  }

  const acceptInvitation: AuthContextType['acceptInvitation'] = async (invitationToken) => {
    if (!firebaseAuth?.currentUser) throw new Error('Create an account with the invited email first.')
    await firebaseAuth.currentUser.reload()
    const account = firebaseAuth.currentUser
    if (!account.emailVerified) throw new Error('Verify the invited email before activating this account.')
    const idToken = await account.getIdToken(true)
    const response = await fetch('/api/invitations/accept', { method: 'POST', headers: { Authorization: `Bearer ${idToken}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ token: invitationToken }) })
    const result = await response.json()
    if (!response.ok) throw new Error(result.error || 'Invitation could not be accepted.')
    const profile = result as User
    setUser(profile)
    return profile
  }

  const logout = async () => {
    if (firebaseAuth) await signOut(firebaseAuth)
    setUser(null); localStorage.removeItem('user')
  }

  const updateProfile = async (name: string, className?: string, contactPhone?: string) => {
    if (!user) return
    if (user.role === 'student') throw new Error('Student account details are managed by the school. Request a correction from administration.')
    const updates = { name, className: firebaseAuth ? user.className : className, contactPhone }
    if (firestore && user.id) await updateDoc(doc(firestore, 'users', user.id), { name, contactPhone })
    const updated = { ...user, ...updates }; setUser(updated); localStorage.setItem('user', JSON.stringify(updated))
  }

  return <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, register, startStaffRegistration, acceptInvitation, logout, updateProfile }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
