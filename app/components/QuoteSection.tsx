import QuoteForm from './QuoteForm'
import { PhoneLink, SmsLink } from './PhoneLink'

export default function QuoteSection({
  id = 'quote',
  heading = 'Get a quote in minutes',
  subheading = 'Tell us what needs to go. Text a photo of your junk for an upfront quote.',
}: {
  id?: string
  heading?: string
  subheading?: string
}) {
  return (
    <section id={id} className="scroll-mt-32 px-4 sm:px-6 py-16">
      <div className="max-w-xl mx-auto qstrip stack" style={{ marginTop: 0 }}>
        <div>
          <h2>{heading}</h2>
          <p>{subheading}</p>
          <p className="text-sm mb-4">
            <PhoneLink className="font-bold underline underline-offset-2">Call</PhoneLink>
            {' or '}
            <SmsLink className="font-bold underline underline-offset-2">text</SmsLink>
            {' for a quote.'}
          </p>
        </div>
        <QuoteForm />
      </div>
    </section>
  )
}
