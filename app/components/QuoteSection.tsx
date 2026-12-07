import QuoteForm from './QuoteForm'
import { PhoneLink, SmsLink } from './PhoneLink'

export default function QuoteSection({
  id = 'quote',
  heading = 'Get a Free Junk Removal Quote',
  subheading = 'Tell us what needs to go. Add photos if you have them and we will reply with an upfront price.',
}: {
  id?: string
  heading?: string
  subheading?: string
}) {
  return (
    <section id={id} className="scroll-mt-32 bg-gray-50 px-4 sm:px-6 py-16">
      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-center">{heading}</h2>
        <p className="text-gray-600 text-center mb-3">{subheading}</p>
        <p className="text-center text-sm mb-6">
          <PhoneLink className="font-bold underline underline-offset-2">Call</PhoneLink>
          {' or '}
          <SmsLink className="font-bold underline underline-offset-2">text photos for a quote</SmsLink>
        </p>
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <QuoteForm />
        </div>
      </div>
    </section>
  )
}
