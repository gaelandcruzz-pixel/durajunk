import type { Metadata } from 'next'
import QuoteForm from '../components/QuoteForm'
import { EmailLink, SmsLink } from '../components/PhoneLink'
import { HOURS_LABEL } from '../lib/site'

export const metadata: Metadata = {
  title: 'Call or text for a quote | Brampton & GTA',
  description:
    'Call or text for a junk removal quote in Brampton and the GTA. Call or text 905-782-6332. Same-day service available for furniture, appliances, cleanouts and more.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen px-6 py-16 text-[#17120F]">
      <div className="max-w-4xl mx-auto">
        <p className="text-yellow-600 font-bold mb-4">CONTACT US</p>

        <h1 className="page-h1">
          Call or text for a quote
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          Call or <SmsLink className="font-bold underline">text photos for a quote</SmsLink>. We’ll give you a fast
          quote for junk removal in Brampton and the GTA.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <a
            href="tel:9057826332"
            className="bg-black text-white px-6 py-4 rounded-lg font-bold inline-block text-center"
          >
            Call 905-782-6332
          </a>
          <SmsLink className="bg-[#F64028] text-black px-6 py-4 rounded-lg font-bold inline-flex items-center justify-center hover:bg-[#B81500]">
            Text photos for a quote
          </SmsLink>
          <EmailLink className="border border-black px-6 py-4 rounded-lg font-bold inline-flex items-center justify-center hover:bg-gray-50">
            info@durajunk.ca
          </EmailLink>
        </div>
        <p className="text-gray-600 mb-10">{HOURS_LABEL}</p>

        <div className="bg-gray-100 rounded-2xl p-8">
          <h2 className="text-2xl font-bold mb-4">Quote Request Form</h2>

          <QuoteForm />
        </div>
      </div>
    </main>
  );
}