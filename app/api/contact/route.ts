import { NextResponse } from 'next/server'
import { Resend } from 'resend'

// Escape customer input before it goes into the email HTML.
function esc(value: unknown) {
  return String(value ?? '')
    .slice(0, 2000)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: Request) {
  // Created per request (not at import time) so a missing key only fails this
  // route instead of breaking the whole build.
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set: quote request not emailed')
    return NextResponse.json({ error: 'Email is not configured' }, { status: 500 })
  }
  const resend = new Resend(apiKey)

  try {
    const body = await request.json()
    const name = esc(body?.name)
    const phone = esc(body?.phone)
    const city = esc(body?.city)
    const message = esc(body?.message).replace(/\n/g, '<br/>')
    // Plain-text version for subject lines (no HTML there)
    const plainName = String(body?.name ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, 100)
    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 })
    }

    // Notification to owner. Resend returns { error } instead of throwing,
    // so check it: the customer should only see success if this one sent.
    const owner = await resend.emails.send({
      from: 'DuraJunk <onboarding@resend.dev>',
      to: 'gaelandcruzz@gmail.com',
      subject: `New Quote Request from ${plainName}`,
      html: `
        <h2>New Quote Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    })
    if (owner.error) {
      console.error('Quote email failed:', owner.error.message)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }

    // Auto-reply to customer (only if they provided an email — field is phone-based so skip if no @)
    // Best effort: a failure here doesn't fail the request.
    if (!phone?.includes('@')) {
      const reply = await resend.emails.send({
        from: 'DuraJunk <onboarding@resend.dev>',
        to: 'gaelandcruzz@gmail.com', // placeholder — replace with customer email field when added
        replyTo: 'gaelandcruzz@gmail.com',
        subject: `We received your junk removal request, ${plainName}!`,
        html: `
          <h2>Thanks for reaching out, ${name}!</h2>
          <p>We've received your quote request and will get back to you shortly.</p>
          <p>For the fastest response, you can also call or text us directly at <strong>905-782-6332</strong>.</p>
          <p>— DuraJunk<br/>Brampton & GTA | Mon–Sun 7am–8pm</p>
        `,
      })
      if (reply.error) console.error('Auto-reply failed:', reply.error.message)
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
