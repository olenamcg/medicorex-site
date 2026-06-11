export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder')
  try {
    const body = await req.json()
    const { name, organisation, country, email, subject, message } = body

    await resend.emails.send({
      from:    'Medicorex Contact <noreply@medicorex.com>',
      to:      [process.env.CONTACT_EMAIL || 'contact@medicorex.com'],
      reply_to: email,
      subject: `[Contact] ${subject} — ${name} (${organisation})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2 style="color: #0D1B3E;">New Contact Enquiry</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px; color: #888; width: 140px;">Name</td><td style="padding: 8px; font-weight: bold;">${name}</td></tr>
            <tr><td style="padding: 8px; color: #888;">Organisation</td><td style="padding: 8px;">${organisation}</td></tr>
            <tr><td style="padding: 8px; color: #888;">Country</td><td style="padding: 8px;">${country}</td></tr>
            <tr><td style="padding: 8px; color: #888;">Email</td><td style="padding: 8px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px; color: #888;">Subject</td><td style="padding: 8px;">${subject}</td></tr>
          </table>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #eee;" />
          <h3 style="color: #0D1B3E;">Message</h3>
          <p style="white-space: pre-wrap; color: #414042;">${message}</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
