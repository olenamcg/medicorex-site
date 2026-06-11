export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder')
  try {
    const body = await req.json()
    const { name, organisation, role, email, message, opportunityTitle } = body

    await resend.emails.send({
      from:    'Medicorex Opportunities <noreply@medicorex.com>',
      to:      [process.env.CONTACT_EMAIL || 'contact@medicorex.com'],
      reply_to: email,
      subject: `[Opportunity Request] ${opportunityTitle} — ${name} (${organisation})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2 style="color: #0D1B3E;">Opportunity Details Request</h2>
          <p style="color: #888;"><strong>Opportunity:</strong> ${opportunityTitle}</p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr><td style="padding: 8px; color: #888; width: 120px;">Name</td><td style="padding: 8px; font-weight: bold;">${name}</td></tr>
            <tr><td style="padding: 8px; color: #888;">Organisation</td><td style="padding: 8px;">${organisation}</td></tr>
            <tr><td style="padding: 8px; color: #888;">Role</td><td style="padding: 8px;">${role}</td></tr>
            <tr><td style="padding: 8px; color: #888;">Email</td><td style="padding: 8px;"><a href="mailto:${email}">${email}</a></td></tr>
          </table>
          ${message ? `<hr style="margin: 16px 0; border-top: 1px solid #eee;" /><p style="white-space: pre-wrap; color: #414042;">${message}</p>` : ''}
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Opportunity request error:', error)
    return NextResponse.json({ error: 'Failed to send request' }, { status: 500 })
  }
}
