import { createHash, randomBytes } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { adminDb, apiError, verifyRequest, writeActivity } from '@/lib/server/firebase-admin'

export const runtime = 'nodejs'
const hashToken = (token: string) => createHash('sha256').update(token).digest('hex')

export async function GET(request: NextRequest) {
  try {
    const token = request.nextUrl.searchParams.get('token')
    if (token) {
      const matches = await adminDb().collection('invitations').where('tokenHash', '==', hashToken(token)).limit(1).get()
      const invite = matches.docs[0]?.data()
      if (!invite || invite.status !== 'pending' || Date.parse(invite.expiresAt) <= Date.now()) return NextResponse.json({ error: 'Invitation is invalid, expired, or already used.' }, { status: 404 })
      return NextResponse.json({ name: invite.name, email: invite.email, role: invite.role, assignments: invite.assignments || {} })
    }
    const principal = await verifyRequest(request, ['principal'])
    const snapshot = await adminDb().collection('invitations').where('schoolId', '==', principal.schoolId || 'default-school').get()
    const entries:Record<string, any>[] = snapshot.docs.map((entry) => {
      const { tokenHash: _secret, ...invite } = entry.data()
      return { id: entry.id, ...invite, status: invite.status === 'pending' && Date.parse(invite.expiresAt) < Date.now() ? 'expired' : invite.status }
    })
    return NextResponse.json(entries.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))))
  } catch (error) { return apiError(error) }
}

export async function POST(request: NextRequest) {
  try {
    const principal = await verifyRequest(request, ['principal'])
    const body = await request.json()
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim().toLowerCase()
    const role = body.role
    const allowedRoles = ['teacher', 'admin', 'coordinator']
    if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !allowedRoles.includes(role)) return NextResponse.json({ error: 'Enter a valid name, email and staff role.' }, { status: 400 })
    const assignments = {
      classIds: Array.isArray(body.assignments?.classIds) ? body.assignments.classIds.slice(0, 50) : [],
      subjectIds: Array.isArray(body.assignments?.subjectIds) ? body.assignments.subjectIds.slice(0, 50) : [],
      permissions: role === 'admin' && Array.isArray(body.assignments?.permissions) ? body.assignments.permissions.filter((value: unknown) => typeof value === 'string' && ['students','teachers','classes','subjects','timetable','attendance','student-cards','reports','leave-requests','activity-logs','school-settings'].includes(value)).slice(0, 40) : role === 'coordinator' ? ['teachers','students','timetable','attendance','reports'] : [],
      timeSlotIds: Array.isArray(body.assignments?.timeSlotIds) ? body.assignments.timeSlotIds.slice(0, 50) : [],
    }
    if (role === 'teacher' && (!assignments.classIds.length || !assignments.subjectIds.length || !assignments.timeSlotIds.length)) return NextResponse.json({ error: 'Assign at least one class, subject and time slot to the Teacher.' }, { status: 400 })
    if (role === 'coordinator' && (!assignments.classIds.length || !assignments.subjectIds.length)) return NextResponse.json({ error: 'Assign at least one class and subject to the Coordinator.' }, { status: 400 })
    const token = randomBytes(32).toString('base64url')
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    const db = adminDb()
    const prior = await db.collection('invitations').where('email', '==', email).where('schoolId', '==', principal.schoolId || 'default-school').where('status', '==', 'pending').get()
    const batch = db.batch()
    prior.docs.forEach((entry) => batch.update(entry.ref, { status: 'revoked', revokedAt: new Date().toISOString() }))
    const ref = db.collection('invitations').doc()
    batch.set(ref, { name, email, role, assignments, schoolId: principal.schoolId || 'default-school', invitedBy: principal.id, tokenHash: hashToken(token), status: 'pending', createdAt: new Date().toISOString(), expiresAt })
    await batch.commit()
    await writeActivity(principal, 'invitation.created', ref.id, { email, role })
    return NextResponse.json({ id: ref.id, invitationLink: `${request.nextUrl.origin}/register?invite=${token}`, expiresAt }, { status: 201 })
  } catch (error) { return apiError(error) }
}
