import 'server-only'
import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'
import { NextRequest, NextResponse } from 'next/server'
import { User, UserRole } from '@/lib/auth-types'

function getAdminApp() {
  const existing = getApps().find((app) => app.name === 'sofotonic-admin')
  if (existing) return existing
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n')
  if (!projectId || !clientEmail || !privateKey) throw new Error('Firebase Admin server credentials are missing.')
  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) }, 'sofotonic-admin')
}

export const adminAuth = () => getAuth(getAdminApp())
export const adminDb = () => getFirestore(getAdminApp())

export async function verifyIdentity(request: NextRequest) {
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '')
  if (!token) throw new ApiAccessError('Sign in to continue.', 401)
  try { return await adminAuth().verifyIdToken(token, true) }
  catch { throw new ApiAccessError('Your sign-in has expired. Sign in again.', 401) }
}

export async function verifyRequest(request: NextRequest, roles?: UserRole[]) {
  const decoded = await verifyIdentity(request)
  const snapshot = await adminDb().collection('users').doc(decoded.uid).get()
  if (!snapshot.exists) throw new ApiAccessError('Account profile is not set up.', 403)
  const user = { id: decoded.uid, ...snapshot.data() } as User
  if (roles && !roles.includes(user.role)) throw new ApiAccessError('You do not have permission to do this.', 403)
  return user
}

export class ApiAccessError extends Error {
  constructor(message: string, public status: number) { super(message); this.name = 'ApiAccessError' }
}

export function apiError(error: unknown) {
  const status = error instanceof ApiAccessError ? error.status : 500
  const message = error instanceof Error ? error.message : 'Unexpected server error.'
  if (status === 500) console.error('API failure', error)
  return NextResponse.json({ error: message }, { status })
}

export async function writeActivity(actor: User, action: string, target: string, details: Record<string, unknown> = {}) {
  await adminDb().collection('activityLogs').add({ actorId: actor.id, actorName: actor.name, actorRole: actor.role, action, target, details, createdAt: new Date().toISOString(), schoolId: actor.schoolId || 'default-school' })
}
