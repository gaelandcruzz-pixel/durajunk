import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  Box, Camera, Check, Home, Layers, Leaf, MapPin, MessageSquare, Phone, Trash2, Truck, Wrench,
} from 'lucide-react'
import QuoteForm from './components/QuoteForm'
import SeeUsInAction from './components/SeeUsInAction'
import { JsonLd, faqSchema } from './components/seo'
import { AREAS, GOOGLE_REVIEWS_URL, HOLIDAY_OFFER_COPY, PHONE_PARENS, SMS_HREF, TEL_HREF } from './lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Junk Removal Toronto & GTA | Same-Day Service | DuraJunk' },
  description:
    'Junk removal Toronto & GTA. Same-day junk removal, cleanouts and demolition within 100 km of Toronto, 8am–10pm, 7 days. Call or text 905-782-6332 for a quote.',
  alternates: { canonical: '/' },
}

const FAQS = [
  {
    q: 'How much does junk removal cost in Toronto?',
    a: "Call or text for a quote. Send photos of what needs to go to 905-782-6332 and we'll get back to you.",
  },
  {
    q: 'Do you offer same-day junk removal?',
    a: 'Yes. We offer same-day service anywhere within 100 km of Toronto, from 8am to 10pm, 7 days a week.',
  },
  {
    q: 'What areas do you serve?',
    a: "We serve Toronto, Brampton, Mississauga, Vaughan, Markham, Oakville and the rest of the GTA, including Scarborough, North York, Etobicoke, Richmond Hill, Pickering, Ajax, Whitby, Burlington, Milton, Hamilton and Barrie. That's anywhere within 100 km of Toronto.",
  },
  {
    q: 'What junk do you take?',
    a: "Furniture, appliances, mattresses, hot tubs, construction debris, yard waste and general household junk, plus garage, basement and estate cleanouts and demolition. Hazardous materials aren't accepted.",
  },
  {
    q: 'What are your hours?',
    a: "We're open 8am to 10pm, 7 days a week. Call or text 905-782-6332.",
  },
  {
    q: 'Do you rent dump trailers?',
    a: 'Yes. Rent a dump trailer and load it at your own pace. Heavy loads are at extra cost. Call or text for a quote.',
  },
]

const CARDS = [
  { href: '/services', title: 'Junk removal', text: 'Anything you want gone, picked up and hauled away.', icon: Trash2 },
  { href: '/services/garage-basement-cleanout', title: 'Garage & basement cleanouts', text: 'Clear the space and get it back.', icon: Home },
  { href: '/services/estate-hoarder-cleanouts', title: 'Estate & hoarder cleanouts', text: 'Careful, thorough whole-home cleanouts.', icon: Home },
  { href: '/services/furniture-removal', title: 'Furniture removal', text: 'Couches, tables, beds and dressers.', icon: Box },
  { href: '/services/appliance-removal', title: 'Appliance removal', text: 'Fridges, washers, dryers and stoves.', icon: Layers },
  { href: '/services/mattress-removal', title: 'Mattress removal', text: 'Any size, taken off your hands.', icon: Box },
  { href: '/services/hot-tub-removal', title: 'Hot tub removal', text: 'Cut up and hauled away.', icon: Wrench },
  { href: '/services/construction-debris-removal', title: 'Construction debris', text: 'Renovation waste and scrap.', icon: Layers },
  { href: '/services/demolition', title: 'Yard waste', text: 'Brush, fences, sheds and decks.', icon: Leaf },
  { href: '/services/demolition', title: 'Demolition', text: 'Sheds, decks, fences, pergolas and gazebos.', icon: Wrench },
  { href: '/services/dump-trailer-rental', title: 'Dump trailer rental', text: 'Load it at your own pace. Heavy loads at extra cost.', icon: Truck },
]

export default function HomePage() {
  return (
    <main>
      <JsonLd data={faqSchema(FAQS)} />

      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <span className="pill"><i />Open 8am–10pm · 7 days a week</span>
              <h1>Junk Removal Toronto &amp; GTA, <span className="hl">same day.</span></h1>
              <p className="lead">
                DuraJunk is a junk removal company serving Toronto and the GTA. We take furniture, appliances, mattresses, hot tubs, yard waste and construction debris, and do cleanouts and demolition. Same-day service within 100 km of Toronto, 8am–10pm, 7 days a week.
              </p>
              <div className="hero-cta">
                <a className="btn btn-red" href={TEL_HREF}>
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call {PHONE_PARENS}
                </a>
                <a className="btn btn-white" href={SMS_HREF}>
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  Text us a photo
                </a>
              </div>
              <p className="phrase">
                Call or text for a quote. Text a photo of your junk for an upfront quote.
              </p>
              <div className="ticks">
                <span><span className="tick-ic"><Check className="w-3.5 h-3.5" aria-hidden="true" /></span>$2M insured</span>
                <span><span className="tick-ic"><Check className="w-3.5 h-3.5" aria-hidden="true" /></span>Cash, credit, debit or e-transfer</span>
                <span><span className="tick-ic"><Check className="w-3.5 h-3.5" aria-hidden="true" /></span>{HOLIDAY_OFFER_COPY}</span>
              </div>
            </div>
            <figure className="hero-art">
              <Image
                src="/images/hero/durajunk-hero.jpg"
                alt="Dump trailer filled with junk beside household items"
                width={1280}
                height={720}
                priority
                sizes="(min-width: 900px) 560px, 100vw"
              />
            </figure>
          </div>

          <div className="qstrip" id="quote">
            <div>
              <h2>Get a quote in minutes</h2>
              <p>Tell us what needs to go. Name, phone, city and what needs removing.</p>
            </div>
            <QuoteForm variant="strip" />
          </div>
        </div>
      </section>

      <section className="home-section" id="services">
        <div className="wrap">
          <span className="eyebrow">Junk removal services</span>
          <h2>Whatever it is,<br />we&apos;ll haul it.</h2>
          <p className="sub">Homes, apartments, garages, estates and job sites. Call or text for a quote on any job.</p>
          <div className="cards">
            {CARDS.map((card) => {
              const Icon = card.icon
              return (
                <Link className="card" href={card.href} key={card.title}>
                  <span className="ico"><Icon className="w-6 h-6" aria-hidden="true" /></span>
                  <span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </span>
                </Link>
              )
            })}
            <a className="card cta-card" href={SMS_HREF}>
              <span className="ico"><Camera className="w-6 h-6" aria-hidden="true" /></span>
              <span>
                <h3>Not sure?</h3>
                <p>Text a photo and we&apos;ll tell you.</p>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="home-section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">How it works</span>
          <h2>Three steps. Same day.</h2>
          <div className="steps">
            <div className="step"><div className="n">1</div><h3>Call or text</h3><p>Send a few photos of what needs to go.</p></div>
            <div className="step"><div className="n">2</div><h3>Get your quote</h3><p>We reply with a quote before we come out.</p></div>
            <div className="step"><div className="n">3</div><h3>We haul it away</h3><p>Same-day service anywhere within 100 km of Toronto.</p></div>
          </div>
        </div>
      </section>

      <section className="home-section" id="work" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <span className="eyebrow">Our work</span>
          <h2>Real jobs, real results.</h2>
          <p className="sub">Photos from our own jobs across Toronto and Brampton.</p>
          <div className="proof">
            <div className="pair">
              <figure>
                <Image src="/images/jobs/IMG_6958.jpeg" alt="Estate living room before, with carpet and furniture" fill sizes="(min-width: 900px) 40vw, 50vw" loading="eager" />
                <figcaption>Before</figcaption>
              </figure>
              <figure className="after">
                <Image src="/images/jobs/IMG_6993.jpeg" alt="Estate room after, with hardwood revealed" fill sizes="(min-width: 900px) 40vw, 50vw" loading="eager" />
                <figcaption>After</figcaption>
              </figure>
            </div>
            <div className="jobs">
              <Link className="job" href="/jobs/backyard-cleanout-toronto">
                <Image src="/images/bright/job-backyard-toronto.jpg" alt="Backyard cleanout in Toronto" fill sizes="(min-width: 900px) 20vw, 50vw" loading="eager" />
                <span>Backyard cleanout<small>Toronto</small></span>
              </Link>
              <Link className="job" href="/jobs/trellis-removal-brampton">
                <Image src="/images/bright/job-trellis-brampton.jpg" alt="Garden trellis removal in Brampton" fill sizes="(min-width: 900px) 20vw, 50vw" loading="eager" />
                <span>Trellis removal<small>Brampton</small></span>
              </Link>
              <Link className="job" href="/services/estate-hoarder-cleanouts">
                <Image src="/images/jobs/IMG_6957.jpeg" alt="Closet with bags of junk before an estate cleanout" fill sizes="(min-width: 900px) 20vw, 50vw" loading="eager" />
                <span>Estate cleanout<small>Before</small></span>
              </Link>
              <Link className="job" href="/jobs/pergola-removal-brampton">
                <Image src="/images/bright/job-pergola-brampton.jpg" alt="Wooden pergola removal in Brampton" fill sizes="(min-width: 900px) 20vw, 50vw" loading="eager" />
                <span>Pergola removal<small>Brampton</small></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SeeUsInAction />

      <section className="home-section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="trailer">
            <div className="pic">
              <Image src="/images/bright/poster-wrapping-up-the-job.jpg" alt="DuraJunk dump trailer loaded with junk" fill sizes="(min-width: 900px) 50vw, 100vw" loading="eager" />
            </div>
            <div className="txt">
              <span className="eyebrow">Dump trailer rental</span>
              <h2>Do it yourself, on your schedule.</h2>
              <p>Rent a dump trailer and load it at your own pace. Heavy loads are at extra cost. The $20 off holiday offer through Dec 31, 2026 applies to trailers too. Call or text for a quote.</p>
              <Link className="btn btn-red" href="/services/dump-trailer-rental">
                <Truck className="w-5 h-5" aria-hidden="true" />
                Dump trailer rental
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section" id="areas">
        <div className="wrap">
          <span className="eyebrow">Service areas</span>
          <h2>Junk removal across the GTA.</h2>
          <p className="sub">Same-day service anywhere within 100 km of Toronto.</p>
          <nav className="chips" aria-label="Service areas">
            {AREAS.map((area) => (
              <Link key={area.href} href={area.href} className={area.highlight ? 'hl' : undefined}>
                <MapPin className="w-4 h-4" aria-hidden="true" />
                {area.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="home-section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="rev">
            <div className="stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" /></svg>
              ))}
            </div>
            <h2 style={{ fontSize: 30, margin: 0 }}>5-star reviews on Google</h2>
            <p>From Ayaz, Justin Ramdhan and Yahya Nasir.</p>
            <a className="btn btn-dark" href={GOOGLE_REVIEWS_URL}>See our Google reviews</a>
          </div>
        </div>
      </section>

      <section className="home-section" id="faq" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <span className="eyebrow">Questions</span>
          <h2>Junk removal FAQ</h2>
          <div className="qas">
            {FAQS.map((item) => (
              <details key={item.q} open>
                <summary><h3>{item.q}</h3></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="final">
            <h2>Ready when you are.</h2>
            <p>Call or text for a quote. Same-day service, 8am–10pm, 7 days a week.</p>
            <div className="hero-cta" style={{ justifyContent: 'center' }}>
              <a className="btn btn-dark" href={TEL_HREF}>
                <Phone className="w-5 h-5" aria-hidden="true" />
                Call {PHONE_PARENS}
              </a>
              <a className="btn btn-white" href={SMS_HREF}>
                <MessageSquare className="w-5 h-5" aria-hidden="true" />
                Text us a photo
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
