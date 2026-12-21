import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import {
  BOOK_APPOINTMENT_PAGE_SEO,
  buildBookAppointmentPageMetadata,
} from '@/lib/seo/bookAppointmentPageSeo';
import { ORG_ID, SITE_ORIGIN, WEBSITE_ID } from '@/lib/site/offices';
import { bookingPublicSettingsToApi, loadBookingPublicSettings } from '@/lib/appointment/bookingPublicSettings';
import './book-preview.css';
import { BookingFaqClient, BookingWizardClient } from './BookingClient';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = buildBookAppointmentPageMetadata();

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${BOOK_APPOINTMENT_PAGE_SEO.canonical}#webpage`,
      url: BOOK_APPOINTMENT_PAGE_SEO.canonical,
      name: 'Book an Appointment',
      description: BOOK_APPOINTMENT_PAGE_SEO.description,
      inLanguage: 'en-AU',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_ORIGIN}${BOOK_APPOINTMENT_PAGE_SEO.openGraphImage}`,
        width: BOOK_APPOINTMENT_PAGE_SEO.openGraphImageWidth,
        height: BOOK_APPOINTMENT_PAGE_SEO.openGraphImageHeight,
      },
      dateModified: '2026-12-08',
      breadcrumb: { '@id': `${BOOK_APPOINTMENT_PAGE_SEO.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${BOOK_APPOINTMENT_PAGE_SEO.canonical}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_ORIGIN,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Book an Appointment',
          item: BOOK_APPOINTMENT_PAGE_SEO.canonical,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do I have to pay for the first appointment?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The free appointment is only for clients currently in Australia, and only one free consultation is provided per client. If you are outside Australia, or the matter needs more than 10 minutes (including ART, visa cancellation, or protection visas), choose the $150 incl GST migration advice option.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I have a video appointment?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Video appointments are available for paid consultations. Phone calls and in-person visits are also available.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I choose my adviser?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Mention the agent you prefer in the Details step. Our team page lists our registered migration agents.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I book if I am outside Australia?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Choose a phone or video appointment and tell us your time zone in the Details step.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which language can I use?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'English, Hindi or Punjabi. Select it in the first step.',
          },
        },
        {
          '@type': 'Question',
          name: 'Should I fill in the office visit form?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'If you are coming to the office, yes. It saves time at your appointment. See the Office Visit Form.',
          },
        },
      ],
    },
  ],
};

function ArrowRightIcon() {
  return (
    <span className="i s20 go" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </svg>
    </span>
  );
}

function PhoneIcon() {
  return (
    <span className="i s20" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    </span>
  );
}

function ChecklistTick() {
  return (
    <span className="ck" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

export default async function BookAppointmentPage() {
  const publicBookingSettings = bookingPublicSettingsToApi(await loadBookingPublicSettings());

  return (
    <div className={`bk-preview ${inter.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Book an Appointment</span>
            </li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero solo nb-hero">
        <div className="wrap">
          <div>
            <span className="badge">
              <span className="i s20" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>{' '}
              Registered migration agents
            </span>
            <h1>Book an Appointment with a Registered Migration Agent</h1>
            <p className="lead">
              Choose your office, meeting type and language, then tell us what you need help with.
              An adviser will confirm your time. Appointments are available in person, by phone and
              by video.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive 4-step booking wizard */}
      <section className="sec nb2-sec nb4-sec" id="booking">
        <div className="wrap">
          <div className="nb2-intro nb4-intro">
            <h2>Request your appointment</h2>
            <p>Answer a few short questions. An adviser will confirm your time by email.</p>
          </div>
          <BookingWizardClient initialPublicSettings={publicBookingSettings} />
        </div>
      </section>

      {/* What happens after you book */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">What to expect</p>
            <h2>What happens after you book</h2>
          </div>
          <div className="grid g4 steps">
            <article className="card step">
              <span className="n">01</span>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect width="18" height="18" x="3" y="4" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </span>
              </span>
              <h3>We confirm your time</h3>
              <p>
                An adviser confirms your appointment by email or phone, usually within one business
                day.
              </p>
            </article>

            <article className="card step">
              <span className="n">02</span>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
              </span>
              <h3>You meet your adviser</h3>
              <p>We ask about your visa history, goals and any dates that are close.</p>
            </article>

            <article className="card step">
              <span className="n">03</span>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" />
                  </svg>
                </span>
              </span>
              <h3>We explain your options</h3>
              <p>You hear what is possible, what it involves and what we would do next.</p>
            </article>

            <article className="card step">
              <span className="n">04</span>
              <span className="tile">
                <span className="i" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
                  </svg>
                </span>
              </span>
              <h3>You decide</h3>
              <p>
                If you want our help, we send a written service agreement. There is no pressure to
                sign on the day.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Preparation */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">Preparation</p>
            <h2>Bring these to make your appointment count</h2>
          </div>
          <div className="x-prep">
            <div className="card">
              <h3>Your checklist</h3>
              <ul className="x-tick">
                <li>
                  <ChecklistTick />
                  <span>
                    <span
                      className="d"
                      style={{
                        color: 'var(--text)',
                        fontSize: '16px',
                        marginTop: '2px',
                        display: 'block',
                      }}
                    >
                      Your passport and current visa grant notice (or a VEVO check).
                    </span>
                  </span>
                </li>
                <li>
                  <ChecklistTick />
                  <span>
                    <span
                      className="d"
                      style={{
                        color: 'var(--text)',
                        fontSize: '16px',
                        marginTop: '2px',
                        display: 'block',
                      }}
                    >
                      Any letters from the Department of Home Affairs, especially with dates.
                    </span>
                  </span>
                </li>
                <li>
                  <ChecklistTick />
                  <span>
                    <span
                      className="d"
                      style={{
                        color: 'var(--text)',
                        fontSize: '16px',
                        marginTop: '2px',
                        display: 'block',
                      }}
                    >
                      Your skills assessment, English test result and qualifications, if you have
                      them.
                    </span>
                  </span>
                </li>
                <li>
                  <ChecklistTick />
                  <span>
                    <span
                      className="d"
                      style={{
                        color: 'var(--text)',
                        fontSize: '16px',
                        marginTop: '2px',
                        display: 'block',
                      }}
                    >
                      Your employment history, with approximate dates.
                    </span>
                  </span>
                </li>
                <li>
                  <ChecklistTick />
                  <span>
                    <span
                      className="d"
                      style={{
                        color: 'var(--text)',
                        fontSize: '16px',
                        marginTop: '2px',
                        display: 'block',
                      }}
                    >
                      For partner matters, a short timeline of your relationship.
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            <div className="card x-urgent">
              <span className="tag">
                <span className="i s16" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                    <path d="M12 9v4M12 17h.01" />
                  </svg>
                </span>{' '}
                URGENT?
              </span>
              <h3 style={{ marginTop: '12px' }}>Visa about to expire, or a deadline close?</h3>
              <p>
                If your visa is about to expire, or you have a cancellation notice or a review
                deadline, call{' '}
                <a href="tel:+61396021330">
                  <strong>+61 3 9602 1330</strong>
                </a>{' '}
                now. Do not wait for an online booking to be confirmed.
              </p>
              <a className="btn btn-primary" href="tel:+61396021330">
                <PhoneIcon /> Call +61 3 9602 1330
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our offices */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">Our offices</p>
            <h2>Visit us in Melbourne or Adelaide</h2>
            <p className="lede">
              Please book before you visit so an adviser can confirm availability. In-person, phone
              and video appointments are all available.
            </p>
          </div>
          <div className="grid g2">
            <article className="card off">
              <h3>Melbourne Head Office</h3>
              <p className="reg">VIC 3000</p>
              <iframe
                className="map"
                title="Melbourne Head Office Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Level%208/278%20Collins%20St,%20Melbourne%20VIC%203000&output=embed"
              />
              <ul>
                <li>
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <span>Level 8/278 Collins St, Melbourne VIC 3000</span>
                </li>
                <li>
                  <PhoneIcon />
                  <span>
                    Phone:{' '}
                    <a className="t" href="tel:+61396021330">
                      +61 3 9602 1330
                    </a>
                  </span>
                </li>
                <li>
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <span>
                    Email:{' '}
                    <a className="t" href="mailto:info@bansalimmigration.com.au">
                      info@bansalimmigration.com.au
                    </a>
                  </span>
                </li>
              </ul>
              <a
                className="btn btn-outline"
                href="https://maps.google.com/?q=Level+8/278+Collins+St,+Melbourne+VIC+3000"
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions on Google Maps <ArrowRightIcon />
              </a>
            </article>

            <article className="card off">
              <h3>Adelaide Office</h3>
              <p className="reg">SA 5000</p>
              <iframe
                className="map"
                title="Adelaide Office Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Unit%205,%2055%20Gawler%20Pl,%20Adelaide%20SA%205000&output=embed"
              />
              <ul>
                <li>
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <span>Unit 5, 55 Gawler Pl, Adelaide SA 5000</span>
                </li>
                <li>
                  <PhoneIcon />
                  <span>
                    Phone:{' '}
                    <a className="t" href="tel:+61883171340">
                      08 8317 1340
                    </a>
                  </span>
                </li>
                <li>
                  <span className="i s20" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <span>
                    Email:{' '}
                    <a className="t" href="mailto:adelaide@bansalimmigration.com.au">
                      adelaide@bansalimmigration.com.au
                    </a>
                  </span>
                </li>
              </ul>
              <a
                className="btn btn-outline"
                href="https://maps.google.com/?q=Unit+5,+55+Gawler+Pl,+Adelaide+SA+5000"
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions on Google Maps <ArrowRightIcon />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Important booking information */}
      <section className="sec">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">Before you book</p>
            <h2>Important booking information</h2>
          </div>
          <div className="grid g2">
            <article className="card x-info">
              <div className="top">
                <h3>Migration Consultation (Free Option)</h3>
                <span className="x-fee free">Free</span>
              </div>
              <p>
                In-person or phone meetings can be free. A 10-minute free phone consultation is also
                available, but please put the relevant facts in the enquiry box so the adviser can
                use the time properly. If your matter is Australian permanent residency, choose the
                PR service and include the details in advance.
              </p>
            </article>

            <article className="card x-info">
              <div className="top">
                <h3>Overseas Applicant Enquiry</h3>
                <span className="x-fee">$150 incl GST</span>
              </div>
              <p>
                The free first appointment is only for clients currently in Australia. If you are
                outside Australia, or asking for someone who is, choose Migration Advice and pay the
                $150 incl GST consultation fee. Send a detailed resume and your questions so they can be
                reviewed before the call.
              </p>
            </article>

            <article className="card x-info">
              <div className="top">
                <h3>Migration Advice (Paid Service)</h3>
                <span className="x-fee">$150 incl GST</span>
              </div>
              <p>
                The fee is $150 incl GST for most migration advice, including ART, visa cancellation, and
                protection visa matters, or anything that needs more than 10 minutes. Only one free
                consultation is provided per client.
              </p>
            </article>

            <article className="card x-info">
              <h3>Additional information and help</h3>
              <p>
                Appointments booked here are with an available agent registered with OMARA. If you
                want a specific person, name them in the enquiry. Ajay Bansal is no longer with
                Bansal Immigration; appointments with him are booked at Bansal Lawyers. If you are
                unsure which option to choose, call 03 9602 1330. If the required information is
                not provided, the appointment may be cancelled without prior notice.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="sec alt">
        <div className="wrap">
          <div className="shd">
            <p className="eyebrow">FAQs</p>
            <h2>Booking questions</h2>
            <p className="lede">Straight answers to the questions we hear most about booking.</p>
          </div>
          <BookingFaqClient />
          <p className="x-hours">
            Coming to the office? Fill in the{' '}
            <Link href="/office-visit-form">Office Visit Form</Link>. More about us on the{' '}
            <Link href="/about">About page</Link>, or <Link href="/team">meet the team</Link>.
          </p>
        </div>
      </section>

      {/* Final dark CTA */}
      <section className="sec dark final">
        <div className="wrap">
          <h2>Prefer to talk to someone first?</h2>
          <p className="lead">
            Call us during business hours. We will explain which appointment suits your situation,
            and what it costs, before you book.
          </p>
          <div className="btnrow">
            <a className="btn btn-gold" href="#booking">
              Book a Consultation <ArrowRightIcon />
            </a>
            <a className="btn btn-light" href="tel:+61396021330">
              <PhoneIcon /> Call +61 3 9602 1330
            </a>
          </div>
          <p className="fine">
            Visa outcomes are decided by the Department of Home Affairs. Information on this site
            is general and does not replace personal advice.
          </p>
        </div>
      </section>
    </div>
  );
}
