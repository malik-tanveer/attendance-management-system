import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { adminDb, apiError, verifyIdentity } from '@/lib/server/firebase-admin'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const identity = await verifyIdentity(request)
    if (!identity.email_verified || !identity.email) return NextResponse.json({ error: 'Verify the invited email address before accepting this invitation.' }, { status: 403 })
    const { token } = await request.json()
    if (typeof token !== 'string' || token.length < 30 || token.length > 100) return NextResponse.json({ error: 'Invitation link is invalid.' }, { status: 400 })
    const tokenHash = createHash('sha256').update(token).digest('hex')
    const db = adminDb()
    const matches = await db.collection('invitations').where('tokenHash', '==', tokenHash).limit(1).get()
    if (matches.empty) return NextResponse.json({ error: 'Invitation is invalid or has already been used.' }, { status: 404 })
    const inviteRef = matches.docs[0].ref
    let result: Record<string, unknown> | undefined
    await db.runTransaction(async (transaction) => {
      const [inviteSnapshot, profileSnapshot] = await Promise.all([transaction.get(inviteRef), transaction.get(db.collection('users').doc(identity.uid))])
      const invite = inviteSnapshot.data()
      if (!invite || invite.status !== 'pending' || Date.parse(invite.expiresAt) <= Date.now()) throw Object.assign(new Error('Invitation has expired or has already been used.'),{status:410})
      if (String(invite.email).toLowerCase() !== identity.email?.toLowerCase()) throw Object.assign(new Error('This invitation belongs to a different email address.'),{status:403})
      if (profileSnapshot.exists) throw Object.assign(new Error('This Firebase account already has an application profile.'),{status:409})
      const classNames:string[]=[]
      for(const id of invite.assignments?.classIds||[]){const classSnapshot=await transaction.get(db.collection('classrooms').doc(id));if(classSnapshot.exists&&classSnapshot.data()?.className)classNames.push(classSnapshot.data()!.className)}
      const subjects:string[]=[]
      for(const id of invite.assignments?.subjectIds||[]){const subjectSnapshot=await transaction.get(db.collection('subjects').doc(id));if(subjectSnapshot.exists&&subjectSnapshot.data()?.name)subjects.push(subjectSnapshot.data()!.name)}
      const firstClass=classNames[0]
      const profile = { id: identity.uid, email: identity.email.toLowerCase(), name: invite.name, role: invite.role, permissions: invite.assignments?.permissions || [], assignedClassIds: invite.assignments?.classIds || [], assignedClassNames:classNames, className:firstClass, classLevel:firstClass?Number(firstClass.match(/\d+/)?.[0]):undefined, assignedSubjectIds: invite.assignments?.subjectIds || [], subjects, assignedTimeSlotIds: invite.assignments?.timeSlotIds || [], schoolId: invite.schoolId, createdAt: new Date().toISOString(), invitedBy: invite.invitedBy }
      transaction.create(db.collection('users').doc(identity.uid), profile)
      transaction.update(inviteRef, { status: 'accepted', acceptedAt: new Date().toISOString(), acceptedBy: identity.uid, tokenHash: null })
      result = profile
    })
    return NextResponse.json(result)
  } catch (error) { return apiError(error) }
}
