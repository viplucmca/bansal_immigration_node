import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { homeContainer, SectionHeader } from '@/components/ui/brand';
import MainContactForm from '@/components/contact/MainContactForm';
import ContactFaqAccordion from '@/components/contact/ContactFaqAccordion';
import ContactJsonLd from '@/components/contact/ContactJsonLd';
import { CONTACT } from '@/lib/nav';
import { OFFICES } from '@/lib/site/offices';

export const metadata: Metadata = {
  title: 'Contact Bansal Immigration | Migration Agents Melbourne',
  description:
    'Call, email or visit our Melbourne and Adelaide offices. Send an enquiry and a registered migration agent will reply within one business day.',
  keywords: [
    'contact Bansal Immigration',
    'migration agent Melbourne contact',
    'migration agent Adelaide contact',
    'book migration consultation',
    'Australian visa advice phone',
    'contact migration agent Melbourne',
    'migration agent phone number',
    'visa enquiry Melbourne',
  ],
  alternates: {
    canonical: 'https://www.bansalimmigration.com.au/contact',
  },
  openGraph: {
    title: 'Contact Bansal Immigration | Migration Agents Melbourne',
    description:
      'Call, email or visit our Melbourne and Adelaide offices. Send an enquiry and a registered migration agent will reply within one business day.',
    images: ['/img/team/team-bansal-960.jpg'],
    type: 'website',
    url: 'https://www.bansalimmigration.com.au/contact',
  },
};

const OFFICE_HEADINGS: Record<(typeof OFFICES)[number]['id'], string> = {
  melbourne: 'Melbourne Head Office',
  adelaide: 'Adelaide Office',
};

const OFFICE_DISPLAY_PHONE: Record<(typeof OFFICES)[number]['id'], string> = {
  melbourne: '+61 3 9602 1330',
  adelaide: '08 8317 1340',
};

const contactChannels = [
  {
    icon: Phone,
    label: 'Call us',
    value: '+61 3 9602 1330',
    note: 'Speak directly with our team',
    href: CONTACT.phoneHref,
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@bansalimmigration.com.au',
    note: 'Send us your questions',
    href: 'mailto:info@bansalimmigration.com.au',
  },
  {
    icon: Clock,
    label: 'Business hours',
    value: 'Mon to Fri, 9:30 am to 6:00 pm',
    note: 'Closed Saturday and Sunday',
  },
  {
    icon: Clock,
    label: 'Response time',
    value: 'We aim to reply within one business day',
    note: 'Urgent? Please call us',
  },
];

const afterEnquireSteps = [
  {
    num: '01',
    icon: Users,
    title: 'We review your enquiry',
    desc: 'A member of our migration team reads your message, usually within one business day.',
  },
  {
    num: '02',
    icon: MessageCircle,
    title: 'We arrange a consultation',
    desc: 'In person, by phone or by video, to go through your visa options, evidence, risks and timing.',
  },
  {
    num: '03',
    icon: FileCheck2,
    title: 'You get the scope and fees in writing',
    desc: 'If you decide to proceed, you receive a written service agreement before any application work begins.',
  },
];

export default function ContactPage() {
  return (
    <div className="contact-preview home-preview">
      <ContactJsonLd />

      <nav className="cp-crumbs" aria-label="Breadcrumb">
        <div className={homeContainer}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Contact Us</span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="hp-hero cp-hero-solo scroll-mt-20">
        <div className={`${homeContainer} relative z-10`}>
          <div className="cp-hero-inner">
            <h1>Contact Bansal Immigration</h1>
            <p className="hp-lead">
              Tell us what you need. A registered migration agent reads every enquiry and replies within one business day.
              If your matter is urgent, please call.
            </p>
            <div className="hp-btnrow mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/book-an-appointment" className="hp-btn-primary">
                Book a Consultation
                <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
              </Link>
              <a href={CONTACT.phoneHref} className="hp-btn-light">
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                Call {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact-form" className="hp-sec scroll-mt-20">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="ENQUIRY"
            title="Send an enquiry"
            lede="Give us a short summary of your situation. Your details are kept private and are read by our migration team."
          />
          <div className="cp-enqgrid">
            <MainContactForm preview />
            <div className="cp-dside">
              {contactChannels.map((c) => {
                const Icon = c.icon;
                const valueEl = c.href ? (
                  <a href={c.href} className="cp-big">
                    {c.value}
                  </a>
                ) : (
                  <span className="cp-big">{c.value}</span>
                );
                return (
                  <article key={c.label} className="hp-card cp-dcard">
                    <span className="hp-tile" aria-hidden="true">
                      <Icon className="h-[30px] w-[30px]" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3>{c.label}</h3>
                      {valueEl}
                      <p>{c.note}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="hp-sec hp-sec-alt scroll-mt-20">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="OUR OFFICES"
            title="Visit us in Melbourne or Adelaide"
            lede="Please book before you visit so an adviser can confirm availability. In-person, phone and video appointments are all available."
          />
          <div className="cp-off-grid">
            {OFFICES.map((o) => (
              <article key={o.id} className="hp-card hp-off hp-off--stacked cp-off">
                <h3>{OFFICE_HEADINGS[o.id]}</h3>
                <p className="cp-off-reg">
                  {o.region} {o.postalCode}
                </p>
                <iframe
                  title={`Map of the ${OFFICE_HEADINGS[o.id]}`}
                  className="hp-off-map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&output=embed`}
                />
                <ul>
                  <li>
                    <MapPin aria-hidden="true" />
                    <span>{o.mapQuery}</span>
                  </li>
                  <li>
                    <Phone aria-hidden="true" />
                    <span>
                      Phone:{' '}
                      <a href={`tel:${o.tel}`} className="cp-off-phone">
                        {OFFICE_DISPLAY_PHONE[o.id]}
                      </a>
                    </span>
                  </li>
                  <li>
                    <Mail aria-hidden="true" />
                    <span>
                      Email:{' '}
                      <a href={`mailto:${o.email}`} className="hp-ot break-all">
                        {o.email}
                      </a>
                    </span>
                  </li>
                </ul>
                <a
                  href={o.hasMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hp-btn-outline self-start"
                >
                  Directions on Google Maps
                  <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hp-sec scroll-mt-20">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="WHAT TO EXPECT"
            title="What happens after your enquiry"
            lede="Three simple steps, so you know what to expect."
          />
          <ol className="hp-steps-grid hp-steps">
            {afterEnquireSteps.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.num} className="hp-card hp-step list-none">
                  <span className="hp-step-num">{s.num}</span>
                  <span className="hp-tile" aria-hidden="true">
                    <Icon className="h-9 w-9" strokeWidth={1.75} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="hp-sec hp-sec-alt scroll-mt-20">
        <div className={homeContainer}>
          <SectionHeader
            preview
            align="center"
            eyebrow="FAQS"
            title="Frequently asked questions"
            lede="Straight answers to the questions we hear most."
          />
          <ContactFaqAccordion preview />
        </div>
      </section>

      <section className="hp-final relative overflow-hidden">
        <div className={homeContainer}>
          <h2>Ready to discuss your visa options?</h2>
          <p className="hp-lead">
            Speak with a registered migration agent. We will explain your options and the next steps in plain English.
          </p>
          <div className="hp-btnrow hp-final-actions flex flex-wrap items-center justify-center gap-4">
            <Link href="/book-an-appointment" className="hp-btn-primary">
              Book a Consultation
              <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
            </Link>
            <a href={CONTACT.phoneHref} className="hp-btn-light">
              <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
              Call {CONTACT.phone}
            </a>
          </div>
          <p className="fine">
            Visa outcomes are decided by the Department of Home Affairs. Information on this site is general and does not
            replace personal advice.
          </p>
        </div>
      </section>
    </div>
  );
}