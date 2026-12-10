import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import BookingAssistantChat from '@/components/contact/BookingAssistantChat';
import { homeContainer } from '@/components/ui/brand';
import { ASSISTANT_PAGE_SEO, buildAssistantPageMetadata } from '@/lib/seo/assistantPageSeo';

export const metadata: Metadata = buildAssistantPageMetadata();

export default function AssistantPage() {
  return (
    <div className="home-preview contact-preview hp-assistant-page">
      <nav className="cp-crumbs" aria-label="Breadcrumb">
        <div className={homeContainer}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Assistant</span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="hp-hero cp-hero-solo scroll-mt-20">
        <div className={`${homeContainer} relative z-10`}>
          <div className="cp-hero-inner">
            <p className="hp-badge inline-flex">Online helper</p>
            <h1 className="mt-6">{ASSISTANT_PAGE_SEO.h1}</h1>
            <p className="hp-lead">
              General answers about fees, services, offices and booking. For advice on your visa situation, book a
              consultation with a registered migration agent.
            </p>
            <div className="hp-btnrow mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/" className="hp-btn-light inline-flex items-center gap-2">
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                Back to home
              </Link>
              <Link href="/book-an-appointment" className="hp-btn-primary">
                Book a consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="hp-sec scroll-mt-20">
        <div className={`${homeContainer} hp-assistant-chat-wrap`}>
          <BookingAssistantChat layout="page" />
        </div>
      </section>
    </div>
  );
}