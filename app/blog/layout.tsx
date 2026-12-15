import QuoteSection from '../components/QuoteSection'

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <QuoteSection heading="Call or text for a quote" subheading="Text a photo of your junk for an upfront quote." />
    </>
  )
}
