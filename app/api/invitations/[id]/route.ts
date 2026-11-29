import { createHash, randomBytes } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { adminDb, apiError, verifyRequest, writeActivity } from '@/lib/server/firebase-admin'

export const runtime = 'nodejs'

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const principal = await verifyRequest(request, ['principal'])
    const { id } = await context.params
    const { action } = await request.json()
    const ref = adminDb().collection('invitations').doc(id)
    const snapshot = await ref.get()
    if (!snapshot.exists || snapshot.data()?.schoolId !== (principal.schoolId || 'default-school')) return NextResponse.json({ error: 'Invitation not found.' }, { status: 404 })
    const invite = snapshot.data()!
    if (!['pending','expired'].includes(invite.status) || invite.status === 'pending' && Date.parse(invite.expiresAt) > Date.now() && action === 'revoke') {
      if (invite.status !== 'pending') return NextResponse.json({ error: `Invitation is ${invite.status}.` }, { status: 409 })
    }
    if (action === 'revoke') {
      await ref.update({ status: 'revoked', tokenHash: null, revokedAt: new Date().toISOString() })
      await writeActivity(principal, 'invitation.revoked', id, { email: invite.email })
      return NextResponse.json({ success: true })
    }
    if (action === 'resend' && ['pending','expired'].includes(invite.status)) {
      const token = randomBytes(32).toString('base64url')
      const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      await ref.update({ tokenHash: createHash('sha256').update(token).digest('hex'), expiresAt, lastSentAt: new Date().toISOString() })
      await writeActivity(principal, 'invitation.resent', id, { email: invite.email })
      return NextResponse.json({ invitationLink: `${request.nextUrl.origin}/register?invite=${token}`, expiresAt })
    }
    return NextResponse.json({ error: 'Unsupported invitation action.' }, { status: 400 })
  } catch (error) { return apiError(error) }
}
