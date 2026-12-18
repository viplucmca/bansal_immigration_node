import type { ElementType } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CalendarCheck,
  Check,
  CircleCheck,
  ClipboardCheck,
  Clock,
  Gavel,
  Globe,
  GraduationCap,
  Heart,
  Info,
  MapPin,
  MessageSquare,
  Phone,
  Plane,
  Route,
  Star,
  Trophy,
  User,
} from 'lucide-react';
import { CONTACT } from '@/lib/nav';
import LandingConsultationForm from '@/components/landing/LandingConsultationForm';

const BENEFITS = [
  { title: 'MARA Registered', desc: 'Certified migration agents adhering to strict professional standards', icon: Award, gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' },
  { title: 'Strategic Planning', desc: 'Customized visa strategies built around your unique profile', icon: Route, gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
  { title: 'Thorough Documentation', desc: 'Meticulous preparation ensuring nothing is overlooked', icon: ClipboardCheck, gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)' },
  { title: 'Proven Success Rate', desc: 'Track record of thousands of approved visa applications', icon: Trophy, gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
];

const SERVICES = [
  {
    title: 'Study in Australia',
    desc: 'Subclass 500 student visas with GS requirement expertise and pathway planning to post-study work rights.',
    icon: GraduationCap,
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    bullets: ['Strategic course selection', 'GS/GTE statement drafting', 'Financial documentation'],
    cta: 'Learn More',
  },
  {
    title: 'Pathways to Permanent Residency',
    desc: 'Skilled Migration through Subclass 189, 190, and 491 visa programs with points optimization.',
    icon: Briefcase,
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    bullets: ['Subclass 189 - Independent', 'Subclass 190 - State Nominated', 'Subclass 491 - Regional'],
    cta: 'Check PR Eligibility',
  },
  {
    title: 'Partner & Family Visas',
    desc: 'Reunion visas including partner, parent, and child visas with relationship evidence guidance.',
    icon: Heart,
    gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
    bullets: ['Partner Visa (820/801)', 'Partner Visa (309/100)', 'Parent & Child Visas'],
    cta: 'Talk to Expert',
  },
  {
    title: 'Visitor Visas',
    desc: 'Tourist and business visitor visas with compliance guidance and extension assistance.',
    icon: Plane,
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    bullets: [] as string[],
    cta: 'Learn More',
  },
  {
    title: 'Visa Refused? Appeal Support',
    desc: 'AAT appeals, ministerial intervention requests, and strategic re-lodgement after refusals.',
    icon: Gavel,
    gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    alert: 'Time-Sensitive: Appeal deadlines are strict. Contact us immediately.',
    bullets: [] as string[],
    cta: 'Review My Refused Visa',
  },
  {
    title: 'Business Visas',
    desc: 'Business innovation, investor visas, and employer-sponsored options for entrepreneurs.',
    icon: Building2,
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    bullets: [] as string[],
    cta: 'Learn More',
  },
];

const STEPS = [
  { n: '1', title: 'Initial Consultation', desc: 'Comprehensive discussion of your circumstances, goals, and visa options' },
  { n: '2', title: 'Eligibility Assessment', desc: 'Detailed evaluation of qualifications, experience, and documentation' },
  { n: '3', title: 'Documentation', desc: 'Systematic gathering and preparation of all required evidence' },
  { n: '4', title: 'Application', desc: 'Professional lodgement with Department of Home Affairs' },
  { n: 'check', title: 'Outcome', desc: 'Guidance through next steps and future planning' },
];

const TESTIMONIALS = [
  {
    name: 'Ranjita Samyal',
    role: 'PR Visa Approved',
    color: 'bg-blue-100 text-blue-600',
    quote:
      'We had the privilege of working with Bansal Immigration under the guidance of Mr. Ajay Bansal. I cannot express enough gratitude for the exceptional support we received throughout our PR journey. Ajay is a consummate professional and genuinely remarkable individual who goes above and beyond for his clients.',
  },
  {
    name: 'Vik Singh',
    role: 'Student Visa Approved',
    color: 'bg-green-100 text-green-600',
    quote:
      'I am extremely happy and grateful to Bansal Immigration Consultants for helping me successfully get my student visa grant. From start to finish, the team was professional, supportive, and very clear with every step of the process. Their experience truly shows - I never felt confused or lost during the entire journey.',
  },
  {
    name: 'Shipra Sharma',
    role: 'Long-term Client',
    color: 'bg-pink-100 text-pink-600',
    quote:
      'I have been with Bansal Immigration for almost six years now and I am very happy with the services provided by them. I have achieved what I came to Australia for, with the excellent advice provided through Bansal Immigration. Their consistent support and guidance made my migration journey successful and stress-free.',
  },
];

export default function GoogleAdsLandingPage() {
  return (
    <>
      <div className="urgency-banner">
        <div className="max-w-7xl mx-auto px-4">Limited Time: Free Initial Consultation - Book Now Before Slots Fill Up!</div>
      </div>

      <section className="landing-hero py-12 md:py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <TrustBadge />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Australia Migration &amp; Visa Experts You Can Trust
              </h1>
              <p className="text-xl md:text-2xl mb-4 text-blue-100">Navigate Australia&apos;s complex immigration system with confidence</p>
              <p className="text-lg mb-8 text-blue-50">
                Our MARA-registered migration agents bring over <strong>10 years of expertise</strong> helping international students,
                skilled professionals, families, and visa applicants achieve their Australian dreams.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a href="#book-consultation" className="cta-button text-center">
                  <CalendarCheck className="w-4 h-4 mr-2 inline-block shrink-0" aria-hidden />
                  Book Free Consultation
                </a>
                <a href="#check-eligibility" className="cta-button-secondary text-center">
                  <CircleCheck className="w-4 h-4 mr-2 inline-block shrink-0" aria-hidden />
                  Check Your Visa Eligibility
                </a>
              </div>
              <HeroStats />
            </div>

            <div className="form-container" id="book-consultation">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Get Your Free Consultation</h2>
              <p className="text-sm text-gray-600 mb-4">Speak with a MARA-registered migration expert today</p>
              <LandingConsultationForm />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Professional Migration Advice Matters</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Australian immigration law is intricate and constantly evolving. A single documentation error or misunderstood requirement
              can result in costly delays or refusals.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-8">
            <div className="bg-gradient-to-br from-red-50 to-red-100 border-l-4 border-red-500 p-8 rounded-r-xl shadow-lg">
              <MotionCardTitle icon={AlertTriangle} title="The Cost of Mistakes" tone="text-red-900" bg="bg-red-500" />
              <p className="text-gray-700 leading-relaxed">
                Without expert guidance, visa applications face delays, refusals, and lost opportunities. Our MARA-registered agents provide
                ethical, transparent guidance tailored to your unique circumstances.
              </p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 border-l-4 border-green-500 p-8 rounded-r-xl shadow-lg">
              <MotionCardTitle icon={CircleCheck} title="Our Proven Approach" tone="text-green-900" bg="bg-green-500" />
              <p className="text-gray-700 leading-relaxed">
                With thousands of successful visa cases behind us, we understand what makes applications succeed. Our personalized approach
                ensures your documentation is accurate, complete, and compelling.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {BENEFITS.map((b) => (
              <div key={b.title} className="benefit-card text-center">
                <div className="benefit-icon-wrapper" style={{ background: b.gradient }}>
                  <b.icon className="w-4 h-4 inline-block shrink-0 text-white" aria-hidden />
                </div>
                <h3 className="benefit-title">{b.title}</h3>
                <p className="benefit-description">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50" id="check-eligibility">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Comprehensive Migration Services</h2>
            <p className="text-lg text-gray-600">From temporary visas to permanent residency, we provide end-to-end migration solutions</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.title} className="service-card-landing">
                <div className="service-icon-large" style={{ background: s.gradient }}>
                  <s.icon className="w-4 h-4 inline-block shrink-0 text-white" aria-hidden />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
                <p className="text-gray-600 mb-5 leading-relaxed">{s.desc}</p>
                {s.bullets.length > 0 ? (
                  <ul className="space-y-2.5 mb-6 text-sm text-gray-600">
                    {s.bullets.map((line) => (
                      <li key={line} className="flex items-center">
                        <CircleCheck className="text-green-500 mr-3 text-base inline-block shrink-0" aria-hidden />
                        {line}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {'alert' in s && s.alert ? (
                  <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-lg mb-6">
                    <p className="text-sm font-semibold text-red-700 flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-2 inline-block shrink-0" aria-hidden />
                      {s.alert}
                    </p>
                  </div>
                ) : null}
                <a href="#book-consultation" className="inline-flex items-center">
                  {s.cta} <ArrowRight className="w-4 h-4 ml-2 inline-block shrink-0" aria-hidden />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="how-it-works-section py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontWeight: 900, color: '#1e3a8a' }}>
              How It Works: Your Visa Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">We&apos;ve refined our process over thousands of successful cases</p>
          </div>
          <div className="grid md:grid-cols-5 gap-6 relative">
            {STEPS.map((step) => (
              <div key={step.title} className="process-step-card text-center relative">
                <div className="process-connector" />
                <div className={`process-step-icon step-${step.n === 'check' ? '5' : step.n}`}>
                  {step.n === 'check' ? <Check className="w-4 h-4 inline-block shrink-0" aria-hidden /> : <span>{step.n}</span>}
                </div>
                <h3 className="process-step-title">{step.title}</h3>
                <p className="process-step-description">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 pricing-info-box max-w-4xl mx-auto">
            <div className="flex items-center justify-center flex-wrap">
              <div className="pricing-info-icon">
                <Info className="w-4 h-4 inline-block shrink-0" aria-hidden />
              </div>
              <div className="text-center md:text-left">
                <p className="text-gray-800 text-lg">
                  <strong className="text-blue-900">Transparent Pricing:</strong> We provide clear fee structures upfront with no hidden
                  costs. Payment plans available for complex applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontWeight: 900, color: '#1e3a8a' }}>
              Trusted by Thousands of Successful Applicants
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real stories from real people who achieved their Australian dreams with our help
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div className="flex items-center mb-5">
                  <div className={`testimonial-icon-wrapper ${t.color} mr-4`}>
                    <User className="text-xl inline-block shrink-0" aria-hidden />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">{t.name}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 inline-block shrink-0" aria-hidden />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta-section py-12 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="final-cta-heading text-white">Ready to Begin Your Australian Journey?</h2>
          <p className="final-cta-description">
            Every successful visa starts with a conversation. Don&apos;t navigate complex immigration law alone—partner with professionals who
            care about your success.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-6">
            <CtaFeature icon={MessageSquare} title="Free Initial Consultation" desc="Discuss your situation with a MARA-registered agent at no cost" />
            <CtaFeature icon={Clock} title="Fast Response Time" desc="We respond to inquiries within 24 hours" />
            <CtaFeature icon={ClipboardCheck} title="No Obligation Assessment" desc="Receive a preliminary eligibility assessment before committing" />
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-6">
            <a href="#book-consultation" className="final-cta-button-primary">
              <CalendarCheck className="w-4 h-4 mr-2 inline-block shrink-0" aria-hidden />
              Book Your Free Consultation
            </a>
            <a href={CONTACT.phoneHref} className="final-cta-button-secondary">
              <Phone className="w-4 h-4 mr-2 inline-block shrink-0" aria-hidden />
              Call: {CONTACT.phone}
            </a>
          </div>
          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="cta-contact-item text-center">
                <div className="cta-contact-icon mx-auto">
                  <MapPin className="w-4 h-4 inline-block shrink-0" aria-hidden />
                </div>
                <div className="cta-contact-label">Our Offices</div>
                <div className="cta-contact-value">
                  <div className="cta-office-location">
                    <div className="cta-office-city">Melbourne Office</div>
                    <div className="cta-office-address">
                      Level 8, 278 Collins Street
                      <br />
                      Melbourne VIC 3000
                    </div>
                  </div>
                  <div className="cta-office-location">
                    <div className="cta-office-city">Adelaide Office</div>
                    <div className="cta-office-address">
                      Unit 5, 55 Gawler Pl
                      <br />
                      Adelaide SA 5000, Australia
                    </div>
                  </div>
                </div>
              </div>
              <div className="cta-contact-item text-center">
                <div className="cta-contact-icon mx-auto">
                  <Clock className="w-4 h-4 inline-block shrink-0" aria-hidden />
                </div>
                <div className="cta-contact-label">Business Hours</div>
                <div className="cta-contact-value">
                  Monday–Friday
                  <br />
                  9:30 AM – 6:00 PM AEST
                </div>
              </div>
              <div className="cta-contact-item text-center">
                <div className="cta-contact-icon mx-auto">
                  <Globe className="w-4 h-4 inline-block shrink-0" aria-hidden />
                </div>
                <div className="cta-contact-label">Online Consultations</div>
                <div className="cta-contact-value">
                  Available worldwide
                  <br />
                  via video call
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-gray-50 py-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-800">MARA Registered Migration Agents</span> | ABN: 70 958 120 428 | The Trustee
            for EASYVISA TRUST
          </p>
        </div>
      </div>
    </>
  );
}

function TrustBadge() {
  return (
    <div className="mb-6">
      <span className="trust-badge">
        <Award className="w-4 h-4 inline-block shrink-0" aria-hidden />
        <span className="font-semibold">MARA Registered</span>
      </span>
    </div>
  );
}

function HeroStats() {
  return (
    <div className="grid grid-cols-3 gap-4 mt-8">
      <HeroStat value="10+" label="Years Experience" />
      <HeroStat value="1000+" label="Successful Cases" />
      <HeroStat value="MARA" label="Registered Agents" />
    </div>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-blue-100">{label}</div>
    </div>
  );
}

function MotionCardTitle({
  icon: Icon,
  title,
  tone,
  bg,
}: {
  icon: ElementType;
  title: string;
  tone: string;
  bg: string;
}) {
  return (
    <div className="flex items-center mb-4">
      <div className={`w-12 h-12 ${bg} rounded-lg flex items-center justify-center mr-3 shadow-md`}>
        <Icon className="text-white text-xl inline-block shrink-0" aria-hidden />
      </div>
      <h3 className={`font-bold ${tone} text-xl`}>{title}</h3>
    </div>
  );
}

function CtaFeature({ icon: Icon, title, desc }: { icon: ElementType; title: string; desc: string }) {
  return (
    <div className="cta-feature-box text-center">
      <div className="cta-feature-icon">
        <Icon className="w-4 h-4 inline-block shrink-0" aria-hidden />
      </div>
      <h3 className="cta-feature-title">{title}</h3>
      <p className="cta-feature-description">{desc}</p>
    </div>
  );
}