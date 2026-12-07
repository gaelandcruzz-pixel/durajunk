'use client'

import { useId, useState } from 'react'
import { PhoneLink, PriceAnchor, SmsLink } from './PhoneLink'
import { track } from '../lib/analytics'

type Status = 'idle' | 'pending' | 'success' | 'error'

const MAX_PHOTOS = 3
const MAX_EDGE = 1600
const MAX_BYTES = 900_000

async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose image files only.')
  }

  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    if (file.size <= MAX_BYTES && file.type !== 'image/svg+xml') return file
    throw new Error('Could not read that photo. Use a smaller JPG or PNG.')
  }

  try {
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height))
    const width = Math.max(1, Math.round(bitmap.width * scale))
    const height = Math.max(1, Math.round(bitmap.height * scale))
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Could not prepare that photo.')
    ctx.drawImage(bitmap, 0, 0, width, height)

    let quality = 0.72
    let blob: Blob | null = null
    for (let attempt = 0; attempt < 4; attempt++) {
      blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
      if (blob && blob.size <= MAX_BYTES) break
      quality -= 0.14
    }
    if (!blob || blob.size > MAX_BYTES) {
      throw new Error('That photo is still too large. Try a smaller one.')
    }
    const base = file.name.replace(/\.[^.]+$/, '').replace(/[^\w.-]+/g, '').slice(0, 40) || 'photo'
    return new File([blob], `${base}.jpg`, { type: 'image/jpeg' })
  } finally {
    bitmap.close()
  }
}

export default function QuoteForm() {
  const baseId = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = e.currentTarget
    const data = new FormData(form)
    const email = String(data.get('email') ?? '').trim()
    const photoInput = form.elements.namedItem('photos')
    const selected = photoInput instanceof HTMLInputElement && photoInput.files
      ? Array.from(photoInput.files)
      : []

    if (selected.length > MAX_PHOTOS) {
      setError(`You can attach up to ${MAX_PHOTOS} photos.`)
      setStatus('error')
      return
    }

    setStatus('pending')

    let photos: File[] = []
    try {
      photos = await Promise.all(selected.map((file) => compressImage(file)))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not attach those photos.')
      setStatus('error')
      return
    }

    const body = new FormData()
    body.set('name', String(data.get('name') ?? ''))
    body.set('phone', String(data.get('phone') ?? ''))
    body.set('email', email)
    body.set('city', String(data.get('city') ?? ''))
    body.set('message', String(data.get('message') ?? ''))
    photos.forEach((photo) => body.append('photos', photo, photo.name))

    try {
      const res = await fetch('/api/contact', { method: 'POST', body })
      if (res.ok) {
        track('generate_lead', {
          form_name: 'quote',
          page_path: window.location.pathname,
          has_email: email ? 'yes' : 'no',
          photo_count: photos.length,
        })
        setStatus('success')
        form.reset()
      } else {
        const payload = await res.json().catch(() => null)
        setError(payload?.error || 'Something went wrong. Please call or text us.')
        setStatus('error')
      }
    } catch {
      setError('Something went wrong. Please call or text us.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="py-6 text-center">
        <p className="text-green-600 font-bold text-xl mb-2">Quote request sent!</p>
        <p className="text-gray-600">We&apos;ll be in touch within the hour.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PriceAnchor className="text-sm text-gray-700 text-center" />

      <div>
        <label htmlFor={`${baseId}-name`} className="block text-sm font-semibold mb-1">
          Name
        </label>
        <input
          id={`${baseId}-name`}
          name="name"
          autoComplete="name"
          className="w-full border p-3 rounded-lg"
          required
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-phone`} className="block text-sm font-semibold mb-1">
          Phone
        </label>
        <input
          id={`${baseId}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className="w-full border p-3 rounded-lg"
          required
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-email`} className="block text-sm font-semibold mb-1">
          Email <span className="font-normal text-gray-500">(optional)</span>
        </label>
        <input
          id={`${baseId}-email`}
          name="email"
          type="email"
          autoComplete="email"
          className="w-full border p-3 rounded-lg"
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-city`} className="block text-sm font-semibold mb-1">
          City
        </label>
        <input
          id={`${baseId}-city`}
          name="city"
          autoComplete="address-level2"
          className="w-full border p-3 rounded-lg"
          required
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-message`} className="block text-sm font-semibold mb-1">
          What needs to be removed?
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          className="w-full border p-3 rounded-lg"
          rows={4}
          required
        />
      </div>

      <div>
        <label htmlFor={`${baseId}-photos`} className="block text-sm font-semibold mb-1">
          Photos <span className="font-normal text-gray-500">(optional, up to 3)</span>
        </label>
        <input
          id={`${baseId}-photos`}
          name="photos"
          type="file"
          accept="image/*"
          multiple
          className="block w-full text-sm text-gray-700 file:mr-3 file:rounded-lg file:border-0 file:bg-gray-100 file:px-3 file:py-2"
        />
        <p className="text-xs text-gray-500 mt-1">
          Photos are emailed with your request. They are not stored on the site.
        </p>
      </div>

      {status === 'error' && error && (
        <p className="text-red-600 text-sm">
          {error}{' '}
          <PhoneLink className="underline font-semibold">Call</PhoneLink>
          {' or '}
          <SmsLink className="underline font-semibold">text photos for a quote</SmsLink>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'pending'}
        className="w-full bg-black text-white p-3 rounded-lg font-bold disabled:opacity-60"
      >
        {status === 'pending' ? 'Sending...' : 'Submit Quote Request'}
      </button>
    </form>
  )
}
