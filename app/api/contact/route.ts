import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export const runtime = 'nodejs'

const MAX_PHOTOS = 3
const MAX_PHOTO_BYTES = 1_200_000
const MAX_TOTAL_BYTES = 3_500_000
const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif',
])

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

function plain(value: unknown, max = 100) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
}

function isEmail(value: string) {
  return value.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function safeFilename(name: string, index: number, type: string) {
  const ext =
    type === 'image/png' ? 'png'
    : type === 'image/webp' ? 'webp'
    : type === 'image/gif' ? 'gif'
    : type === 'image/heic' || type === 'image/heif' ? 'heic'
    : 'jpg'
  const base = name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]+/g, '').slice(0, 40)
  return `${base || 'photo'}-${index + 1}.${ext}`
}

type Photo = { filename: string; content: Buffer; contentType: string }

type Lead = {
  name: string
  phone: string
  city: string
  message: string
  email: string
  photos: Photo[]
}

async function readLead(request: Request): Promise<Lead | { error: string }> {
  const contentType = request.headers.get('content-type') || ''

  if (contentType.includes('multipart/form-data')) {
    const form = await request.formData()
    const photos: Photo[] = []
    let total = 0
    for (const entry of form.getAll('photos')) {
      if (!(entry instanceof File) || entry.size === 0) continue
      if (photos.length >= MAX_PHOTOS) {
        return { error: `You can attach up to ${MAX_PHOTOS} photos.` }
      }
      if (!ALLOWED_TYPES.has(entry.type)) {
        return { error: 'Photos must be JPG, PNG, WEBP, GIF, or HEIC images.' }
      }
      if (entry.size > MAX_PHOTO_BYTES) {
        return { error: 'Each photo must be under 1.2 MB. Try a smaller image.' }
      }
      total += entry.size
      if (total > MAX_TOTAL_BYTES) {
        return { error: 'Those photos are too large to email together. Send fewer images.' }
      }
      photos.push({
        filename: safeFilename(entry.name, photos.length, entry.type),
        content: Buffer.from(await entry.arrayBuffer()),
        contentType: entry.type,
      })
    }
    return {
      name: String(form.get('name') ?? ''),
      phone: String(form.get('phone') ?? ''),
      city: String(form.get('city') ?? ''),
      message: String(form.get('message') ?? ''),
      email: String(form.get('email') ?? '').trim(),
      photos,
    }
  }

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return { error: 'Invalid request.' }
  const record = body as Record<string, unknown>
  return {
    name: String(record.name ?? ''),
    phone: String(record.phone ?? ''),
    city: String(record.city ?? ''),
    message: String(record.message ?? ''),
    email: String(record.email ?? '').trim(),
    photos: [],
  }
}

export async function POST(request: Request) {
  const lead = await readLead(request)
  if ('error' in lead) {
    return NextResponse.json({ error: lead.error }, { status: 400 })
  }

  const name = esc(lead.name)
  const phone = esc(lead.phone)
  const city = esc(lead.city)
  const message = esc(lead.message).replace(/\n/g, '<br/>')
  const email = lead.email
  const plainName = plain(lead.name)

  if (!plain(lead.name, 200) || !plain(lead.phone, 40)) {
    return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 })
  }
  if (email && !isEmail(email)) {
    return NextResponse.json({ error: 'Enter a valid email, or leave it blank.' }, { status: 400 })
  }

  // Created per request (not at import time) so a missing key only fails this
  // route instead of breaking the whole build.
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set: quote request not emailed')
    return NextResponse.json({ error: 'Email is not configured' }, { status: 500 })
  }
  const resend = new Resend(apiKey)

  try {
    const owner = await resend.emails.send({
      from: 'DuraJunk <onboarding@resend.dev>',
      to: 'gaelandcruzz@gmail.com',
      subject: `New Quote Request from ${plainName}`,
      html: `
        <h2>New Quote Request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email ? esc(email) : '(not provided)'}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><strong>Message:</strong> ${message}</p>
        <p><strong>Photos:</strong> ${lead.photos.length}</p>
      `,
      attachments: lead.photos.map((photo) => ({
        filename: photo.filename,
        content: photo.content,
        contentType: photo.contentType,
      })),
    })
    if (owner.error) {
      console.error('Quote email failed:', owner.error.message)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }

    // Best effort. onboarding@resend.dev often can only deliver to the Resend
    // account address until a domain is verified, so a failure here does not
    // fail the request — the owner email above already has the lead.
    if (email && isEmail(email)) {
      const reply = await resend.emails.send({
        from: 'DuraJunk <onboarding@resend.dev>',
        to: email,
        replyTo: 'gaelandcruzz@gmail.com',
        subject: `We received your junk removal request, ${plainName}!`,
        html: `
          <h2>Thanks for reaching out, ${name}!</h2>
          <p>We've received your quote request and will get back to you shortly.</p>
          <p>For the fastest response, you can also call or text us directly at <strong>905-782-6332</strong> or email <a href="mailto:info@durajunk.ca">info@durajunk.ca</a>.</p>
          <p>— DuraJunk<br/>Brampton & GTA | Mon–Sun 8am–10pm</p>
        `,
      })
      if (reply.error) console.error('Auto-reply failed:', reply.error.message)
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
