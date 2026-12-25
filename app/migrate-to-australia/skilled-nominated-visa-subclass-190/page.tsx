import type { Metadata } from 'next';
import Link from 'next/link';
import { contentMetadata } from '@/components/content/ContentPage';
import { VisaPreviewJsonLd } from '@/components/seo/VisaPreviewJsonLd';
import { VISA_PREVIEW_FAQS } from '@/lib/seo/visaPreviewFaqs';
import './sub190-preview.css';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-nominated-visa-subclass-190';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Subclass 190 Visa | Bansal Immigration' };
}

export default function SkilledNominated190Page() {
  const faqs = VISA_PREVIEW_FAQS[PATH] ?? [];

  return (
    <div className="sub190-preview">
      <VisaPreviewJsonLd
        path={PATH}
        pageName="Skilled Nominated Visa (Subclass 190)"
        h1="Skilled Nominated Visa Subclass 190"
        description="Allows nominated skilled workers to live, work, and study permanently anywhere in Australia."
        updated="2026-12-24"
        faqs={faqs}
      />
      <div className="hero">
        <div className="inner">
          <div className="crumb">Home / Skilled Migration / Subclass 190</div>
          <div className="eyebrow">SKILLED MIGRATION · STATE NOMINATION</div>
          <h1>Skilled Nominated Visa Subclass 190</h1>
          <p>
            Achieve permanent residence in Australia through nomination by an Australian state or territory government.
          </p>
          <a className="btn" href="#contact">
            Book a Consultation →
          </a>
          <a className="secondary" href="#states">
            Explore State Nomination ↓
          </a>
        </div>
      </div>

      <div className="facts">
        <div>
          <span>Duration</span>
          <strong>Permanent</strong>
        </div>
        <div>
          <span>Nomination points</span>
          <strong>+5 points</strong>
        </div>
        <div>
          <span>Minimum points</span>
          <strong>65</strong>
        </div>
        <div>
          <span>Processing time</span>
          <strong>Varies</strong>
        </div>
      </div>

      <div className="layout">
        <aside className="side">
          <b>On this page</b>
          <a href="#s1">
            <span>01</span>Overview
          </a>
          <a href="#states">
            <span>02</span>State and territory nomination
          </a>
          <a href="#s2">
            <span>03</span>Eligibility requirements
          </a>
          <a href="#s3">
            <span>04</span>Benefits of the subclass 190 visa
          </a>
          <a href="#s4">
            <span>05</span>How to apply
          </a>
          <a href="#s5">
            <span>06</span>Visa duration
          </a>
          <a href="#s6">
            <span>07</span>Pathway to Australian citizenship
          </a>
          <a href="#s7">
            <span>08</span>Processing times
          </a>
          <a href="#s8">
            <span>09</span>Visa application charges
          </a>
          <a href="#s9">
            <span>10</span>Common nomination and visa application issues
          </a>
          <a href="#s10">
            <span>11</span>Visa conditions
          </a>
          <a href="#s11">
            <span>12</span>Frequently asked questions
          </a>
        </aside>

        <div className="main-card">
          <section id="s1">
            <small>01</small>
            <h2>Overview</h2>
            <p>
              The Skilled Nominated visa (subclass 190) is a permanent visa for eligible skilled workers nominated by an
              Australian state or territory. Employer sponsorship is not required.
            </p>
            <p>
              Nomination contributes five points towards the federal points test. Each jurisdiction sets its own
              selection criteria and priorities. Meeting minimum requirements does not guarantee nomination or visa
              grant.
            </p>
          </section>

          <section id="states">
            <small>02</small>
            <h2>State and territory nomination</h2>
            <p>
              Explore the nomination criteria, occupation requirements and application pathways for each jurisdiction.
              Select a state below to jump to its overview, then open the full guide.
            </p>
            <nav className="statechips">
              <a href="#state-VIC">VIC</a>
              <a href="#state-NSW">NSW</a>
              <a href="#state-QLD">QLD</a>
              <a href="#state-WA">WA</a>
              <a href="#state-SA">SA</a>
              <a href="#state-TAS">TAS</a>
              <a href="#state-ACT">ACT</a>
              <a href="#state-NT">NT</a>
            </nav>
            <div className="stategrid">
              <article id="state-VIC">
                <small>VIC</small>
                <h3>Victoria</h3>
                <p>Explore Victorian nomination criteria and ROI process.</p>
                <Link href="/migrate-to-australia/victoria-state-nomination">
                  View VIC nomination requirements →
                </Link>
              </article>
              <article id="state-NSW">
                <small>NSW</small>
                <h3>New South Wales</h3>
                <p>Explore NSW selection criteria and occupation requirements.</p>
                <Link href="/migrate-to-australia/nsw-state-nomination">View NSW nomination requirements →</Link>
              </article>
              <article id="state-QLD">
                <small>QLD</small>
                <h3>Queensland</h3>
                <p>Explore Queensland nomination pathways.</p>
                <Link href="/migrate-to-australia/queensland-state-nomination">
                  View QLD nomination requirements →
                </Link>
              </article>
              <article id="state-WA">
                <small>WA</small>
                <h3>Western Australia</h3>
                <p>Explore WA nomination streams and selection requirements.</p>
                <Link href="/migrate-to-australia/western-australia-state-nomination">
                  View WA nomination requirements →
                </Link>
              </article>
              <article id="state-SA">
                <small>SA</small>
                <h3>South Australia</h3>
                <p>Explore South Australian nomination streams.</p>
                <Link href="/south-australia-state-nomination">View SA nomination requirements →</Link>
              </article>
              <article id="state-TAS">
                <small>TAS</small>
                <h3>Tasmania</h3>
                <p>Explore Tasmanian nomination pathways.</p>
                <Link href="/migrate-to-australia/tasmania-state-nomination">
                  View TAS nomination requirements →
                </Link>
              </article>
              <article id="state-ACT">
                <small>ACT</small>
                <h3>Australian Capital Territory</h3>
                <p>Explore Canberra Matrix and nomination requirements.</p>
                <Link href="/migrate-to-australia/act-state-nomination">View ACT nomination requirements →</Link>
              </article>
              <article id="state-NT">
                <small>NT</small>
                <h3>Northern Territory</h3>
                <p>Explore NT nomination pathways and eligibility.</p>
                <Link href="/migrate-to-australia/northern-territory-state-nomination">
                  View NT nomination requirements →
                </Link>
              </article>
            </div>
            <p className="note">
              Program availability, allocations and selection rules change. Check the relevant jurisdiction before
              applying.
            </p>
          </section>

          <section id="s2">
            <small>03</small>
            <h2>Eligibility requirements</h2>
            <ul>
              <li>Be under 45 at invitation.</li>
              <li>
                Have an eligible occupation and suitable skills assessment, generally obtained within three years before
                invitation or within a shorter specified validity period.
              </li>
              <li>Have at least Competent English at invitation; eligible passport holders may not need a test.</li>
              <li>
                Score at least 65 points including nomination points, and substantiate the score specified in your
                invitation.
              </li>
              <li>Obtain state or territory nomination and a federal invitation.</li>
              <li>Meet health, character, applicable Australian Values Statement and government debt requirements.</li>
              <li>
                If applying in Australia, hold a substantive visa or Bridging Visa A, B or C, and meet other applicable
                application requirements.
              </li>
            </ul>
          </section>

          <section id="s3">
            <small>04</small>
            <h2>Benefits of the subclass 190 visa</h2>
            <ul>
              <li>Permanent residence and access to work and study in Australia.</li>
              <li>Access to Medicare and eligibility to sponsor certain relatives.</li>
              <li>Include eligible family members, subject to visa requirements.</li>
              <li>Five nomination points towards the points test.</li>
              <li>Potential citizenship pathway and five-year travel facility.</li>
              <li>No employer sponsorship required. Honour your state nomination commitments.</li>
            </ul>
          </section>

          <section id="s4">
            <small>05</small>
            <h2>How to apply</h2>
            <ol>
              <li>Check federal and state eligibility.</li>
              <li>Obtain a suitable skills assessment.</li>
              <li>Gather evidence of English proficiency.</li>
              <li>Submit or update your SkillSelect EOI.</li>
              <li>Follow the jurisdiction’s selection process, including ROI or Matrix where required.</li>
              <li>Obtain nomination and a Home Affairs invitation.</li>
              <li>Lodge the visa application within 60 days of invitation and provide evidence.</li>
              <li>Complete outstanding checks and await the visa decision.</li>
            </ol>
          </section>

          <section id="s5">
            <small>06</small>
            <h2>Visa duration</h2>
            <p>
              The visa grants permanent residence. Its travel facility generally lasts five years from grant. After
              expiry, a Resident Return visa or Australian citizenship may be needed to return to Australia. Expiry of
              the travel facility does not itself end permanent residence in Australia.
            </p>
          </section>

          <section id="s6">
            <small>07</small>
            <h2>Pathway to Australian citizenship</h2>
            <p>
              General residence requirements ordinarily include four years of lawful residence immediately before
              applying, including the final 12 months as a permanent resident. Absences generally must not exceed 12
              months across four years or 90 days in the final year. Other citizenship requirements and exceptions
              apply.
            </p>
          </section>

          <section id="s7">
            <small>08</small>
            <h2>Processing times</h2>
            <p>
              Nomination selection and processing are separate from federal visa processing. Neither timeframe is
              guaranteed. Check the{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times">
                official processing time guide
              </a>{' '}
              for current estimates.
            </p>
          </section>

          <section id="s8">
            <small>09</small>
            <h2>Visa application charges</h2>
            <p>
              Check the{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/visa-pricing-estimator">
                Home Affairs visa pricing estimator
              </a>{' '}
              for current charges for the primary applicant and accompanying family members. An additional instalment
              may apply to relevant adult applicants without Functional English. Eligible passport holders may qualify
              for reduced charges. State nomination fees, skills assessments, English testing and medical costs are
              separate where applicable.
            </p>
          </section>

          <section id="s9">
            <small>10</small>
            <h2>Common nomination and visa application issues</h2>
            <h3>Nomination issues</h3>
            <p>
              Not meeting state criteria, failing to provide required evidence or being unsuccessful in competitive
              selection may result in no nomination. This is not itself a visa refusal.
            </p>
            <h3>Visa refusal risks</h3>
            <p>
              Failure to substantiate invited points, satisfy skills or English criteria, meet health or character
              requirements, or maintain an effective nomination may jeopardise the visa application.
            </p>
          </section>

          <section id="s10">
            <small>11</small>
            <h2>Visa conditions and state commitments</h2>
            <p>
              Subclass 190 is a permanent visa. State nomination commitments are separate from federal visa conditions.
              Applicants should genuinely intend to settle in their nominating jurisdiction and comply with the
              commitments made during nomination. Requirements differ by state or territory. Moving interstate does not
              automatically breach a federal subclass 190 visa condition. Check your grant notice and seek individual
              advice if circumstances change.
            </p>
          </section>

          <section id="s11">
            <small>12</small>
            <h2>Frequently asked questions</h2>
            <details>
              <summary>Can I apply without nomination?</summary>
              <p>No. State or territory nomination and a federal invitation are required.</p>
            </details>
            <details>
              <summary>Is work experience mandatory?</summary>
              <p>
                There is no universal minimum for subclass 190, but state criteria and skills assessment rules may
                require experience.
              </p>
            </details>
            <details>
              <summary>Does 65 points guarantee nomination?</summary>
              <p>No. Selection is competitive and criteria vary.</p>
            </details>
            <details>
              <summary>Can I move interstate?</summary>
              <p>
                State commitments are distinct from visa conditions. Honour your commitments and seek advice before
                changing your plans.
              </p>
            </details>
            <details>
              <summary>Can I include family?</summary>
              <p>Eligible family members may be included, subject to applicable requirements.</p>
            </details>
            <details>
              <summary>Does an EOI grant a bridging visa?</summary>
              <p>No. An EOI is not a visa application.</p>
            </details>
            <details>
              <summary>Can I apply offshore?</summary>
              <p>Yes, subject to federal and relevant state eligibility requirements.</p>
            </details>
          </section>

          <section id="contact">
            <h2>Speak to a registered migration agent</h2>
            <p>Discuss your points, occupation and state nomination options.</p>
            <a className="btn" href="tel:+61396021330">
              Call +61 3 9602 1330
            </a>
            <p>
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-nominated-190">
                Official subclass 190 requirements
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
