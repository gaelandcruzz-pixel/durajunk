import type { Metadata } from 'next'
import { EmailLink, PhoneLink } from '../components/PhoneLink'
import { CONTACT_EMAIL, PHONE_DISPLAY } from '../lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How DuraJunk collects, uses, and deletes personal information from the quote form, phone calls, and texts. Last updated December 2026.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-20 text-gray-900">
      <article className="max-w-3xl mx-auto">
        <p className="text-yellow-600 font-bold mb-4">PRIVACY</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-gray-600 mb-10">Last updated: December 2026</p>

        <div className="space-y-10 text-gray-700 leading-relaxed">
          <section>
            <p>
              DuraJunk collects a small amount of personal information so we can quote and book junk removal.
              This page says what we collect, why, who helps us handle it, and how to ask for a copy or ask us to delete it.
              It follows the principles of Canada&apos;s Personal Information Protection and Electronic Documents Act (PIPEDA).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">What we collect</h2>
            <p className="mb-3">The quote form on this website asks for:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Your name</li>
              <li>Your phone number</li>
              <li>Your email address, if you choose to give one</li>
              <li>Your city</li>
              <li>Your message</li>
              <li>Photos you attach, if you choose to send any</li>
            </ul>
            <p>
              If you call or text {PHONE_DISPLAY}, we receive your phone number and whatever you say or send, including photos in a text.
              Your phone carrier carries the call or message. We use that contact to reply with a quote or to book the pickup.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Why we collect it</h2>
            <p>
              We use this information to send a quote, schedule a pickup, and follow up about that job.
              Sending the form, calling, or texting is how you give us the information for that purpose.
              We do not add you to a marketing list, and we do not sell personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Cookies</h2>
            <p className="mb-3">
              Google Analytics 4 runs on this site. It sets cookies so we can see which pages people visit and, in general terms, where visits come from.
              It does not receive the quote form fields.
            </p>
            <p>
              The Meta Pixel loads only after a pixel ID is configured. Until then it does not run, and it does not set a cookie.
              When it is on, Meta may set a cookie to measure visits. A successful quote form also sends Meta a Lead event.
              That event does not include your name, phone, email, or photos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Who we share it with</h2>
            <p className="mb-3">We do not sell personal information. We share it only with service providers who do a job for us:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Email delivery.</strong> The quote form is emailed to DuraJunk. Photos are attached to that email.
                They are not saved as files on the website.
              </li>
              <li>
                <strong>Hosting.</strong> The company that hosts this website receives the technical details of a visit, such as the page requested and the IP address, in order to serve the page.
              </li>
              <li>
                <strong>Analytics.</strong> Google Analytics 4, and Meta when the pixel is configured, receive the cookie and page-visit data described above.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">How long we keep it</h2>
            <p>
              We keep quote requests, calls, and texts for as long as we need them to price the job, do the work, and answer questions about that job.
              When we no longer need them, we delete them. Photos from the form live in the email, not on the website.
              Google and Meta keep analytics data on their own schedules.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Access, correction, and deletion</h2>
            <p>
              Email <EmailLink className="font-bold underline">{CONTACT_EMAIL}</EmailLink> to ask for a copy of the personal information we have about you, to correct it, or to ask us to delete it.
              Include the phone number or email you used so we can find the request.
              You can also ask us to stop using your information. If we still need a record to finish a job you already booked, we will tell you what we have to keep and why.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>
              DuraJunk<br />
              <EmailLink className="font-bold underline">{CONTACT_EMAIL}</EmailLink>
              <br />
              <PhoneLink className="font-bold underline">{PHONE_DISPLAY}</PhoneLink>
              <br />
              Brampton, Ontario
            </p>
          </section>
        </div>
      </article>
    </main>
  )
}
