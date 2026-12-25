import type { Metadata } from 'next';
import Link from 'next/link';
import { contentMetadata } from '@/components/content/ContentPage';
import { VisaPreviewJsonLd } from '@/components/seo/VisaPreviewJsonLd';
import { VISA_PREVIEW_FAQS } from '@/lib/seo/visaPreviewFaqs';
import './sub491-preview.css';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491';

export function generateMetadata(): Metadata {
  return contentMetadata(PATH) ?? { title: 'Subclass 491 Visa | Bansal Immigration' };
}

export default function SkilledWorkRegional491Page() {
  const faqs = VISA_PREVIEW_FAQS[PATH] ?? [];

  return (
    <div className="sub491-preview">
      <VisaPreviewJsonLd
        path={PATH}
        pageName="Skilled Work Regional (Provisional) Visa (Subclass 491)"
        h1="Skilled Work Regional (Provisional) Visa Subclass 491"
        description="Allows skilled workers and their families to live, work, and study in regional Australia for up to five years, offering a pathway to permanent residency."
        updated="2026-12-24"
        faqs={faqs}
      />
      <div className="hero">
        <div className="inner">
          <div className="crumb">Home / Skilled Migration / Subclass 491</div>
          <div className="eyebrow">SKILLED MIGRATION · REGIONAL AUSTRALIA</div>
          <h1>Skilled Work Regional (Provisional) Visa Subclass 491</h1>
          <p>
            Live, work and study in designated regional Australia with a five-year skilled visa and a potential pathway
            to permanent residence.
          </p>
          <Link className="btn" href="/book-an-appointment">
            Book a Consultation →
          </Link>
          <a className="secondary" href="#states">
            Explore State Nomination ↓
          </a>
          <a className="secondary" href="#family">
            Family Sponsorship ↓
          </a>
        </div>
      </div>

      <div className="facts">
        <div>
          <span>Duration</span>
          <strong>5 years</strong>
        </div>
        <div>
          <span>Nomination / sponsorship</span>
          <strong>+15 points</strong>
        </div>
        <div>
          <span>Minimum points</span>
          <strong>65</strong>
        </div>
        <div>
          <span>PR pathway</span>
          <strong>Subclass 191</strong>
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
          <a href="#family">
            <span>03</span>Family-sponsored 491 pathway
          </a>
          <a href="#s2">
            <span>04</span>Eligibility requirements
          </a>
          <a href="#s3">
            <span>05</span>Benefits of the subclass 491 visa
          </a>
          <a href="#s4">
            <span>06</span>How to apply
          </a>
          <a href="#s5">
            <span>07</span>Visa duration
          </a>
          <a href="#s6">
            <span>08</span>Pathway to permanent residence (subclass 191)
          </a>
          <a href="#s7">
            <span>09</span>Processing times
          </a>
          <a href="#s8">
            <span>10</span>Visa application charges
          </a>
          <a href="#s9">
            <span>11</span>Common refusal reasons
          </a>
          <a href="#s10">
            <span>12</span>Visa conditions
          </a>
          <a href="#s11">
            <span>13</span>Frequently asked questions
          </a>
        </aside>

        <div className="main-card">
          <section id="s1">
            <small>01</small>
            <h2>Overview</h2>
            <p>
              The subclass 491 is a points-tested provisional visa for skilled workers and eligible family members. It
              requires an invitation following state or territory nomination or eligible relative sponsorship.
            </p>
            <div className="streams">
              <article>
                <h3>State or territory nomination</h3>
                <p>Meet the relevant jurisdiction’s selection rules.</p>
                <a href="#states">Explore all states →</a>
              </article>
              <article>
                <h3>Family-sponsored pathway</h3>
                <p>Have an eligible relative living in designated regional Australia.</p>
                <a href="#family">Check sponsor requirements →</a>
              </article>
            </div>
          </section>

          <section id="states">
            <small>02</small>
            <h2>State and territory nomination</h2>
            <p>
              Choose a state or territory to scroll to its card, then open its nomination guide. Check the current 491
              availability and criteria before applying.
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
                <Link href="/migrate-to-australia/victoria-state-nomination">View VIC 491 nomination guide →</Link>
              </article>
              <article id="state-NSW">
                <small>NSW</small>
                <h3>New South Wales</h3>
                <p>Explore NSW selection criteria and occupation requirements.</p>
                <Link href="/migrate-to-australia/nsw-state-nomination">View NSW 491 nomination guide →</Link>
              </article>
              <article id="state-QLD">
                <small>QLD</small>
                <h3>Queensland</h3>
                <p>Explore Queensland nomination pathways.</p>
                <Link href="/migrate-to-australia/queensland-state-nomination">
                  View QLD 491 nomination guide →
                </Link>
              </article>
              <article id="state-WA">
                <small>WA</small>
                <h3>Western Australia</h3>
                <p>Explore WA nomination streams and selection requirements.</p>
                <Link href="/migrate-to-australia/western-australia-state-nomination">
                  View WA 491 nomination guide →
                </Link>
              </article>
              <article id="state-SA">
                <small>SA</small>
                <h3>South Australia</h3>
                <p>Explore South Australian nomination streams.</p>
                <Link href="/south-australia-state-nomination">View SA 491 nomination guide →</Link>
              </article>
              <article id="state-TAS">
                <small>TAS</small>
                <h3>Tasmania</h3>
                <p>Explore Tasmanian nomination pathways.</p>
                <Link href="/migrate-to-australia/tasmania-state-nomination">View TAS 491 nomination guide →</Link>
              </article>
              <article id="state-ACT">
                <small>ACT</small>
                <h3>Australian Capital Territory</h3>
                <p>Explore Canberra Matrix and nomination requirements.</p>
                <Link href="/migrate-to-australia/act-state-nomination">View ACT 491 nomination guide →</Link>
              </article>
              <article id="state-NT">
                <small>NT</small>
                <h3>Northern Territory</h3>
                <p>Explore NT nomination pathways and eligibility.</p>
                <Link href="/migrate-to-australia/northern-territory-state-nomination">
                  View NT 491 nomination guide →
                </Link>
              </article>
            </div>
            <p className="note">
              Program availability, allocations and selection rules change. Check the relevant jurisdiction before
              applying.
            </p>
          </section>

          <section id="family">
            <small>03</small>
            <h2>Family-sponsored 491 pathway</h2>
            <p>
              You may qualify without state nomination if an eligible relative sponsors you and you receive a federal
              invitation. The occupation list and selection arrangements can differ from the state-nominated pathway.
            </p>
            <h3>Who can sponsor you?</h3>
            <ul className="checks">
              <li>Aged 18 or older.</li>
              <li>An Australian citizen, Australian permanent resident or eligible New Zealand citizen.</li>
              <li>Usually resident in a designated regional area.</li>
              <li>
                An eligible relative of you or your accompanying partner: parent, child, sibling, aunt or uncle, nephew
                or niece, grandparent or first cousin (including applicable step or adoptive relationships).
              </li>
            </ul>
            <p>
              Provide evidence of relationship, status, regional residence and the required sponsorship declaration.
              Check the{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-work-regional-provisional-491/application">
                official sponsorship criteria
              </a>
              .
            </p>
          </section>

          <section id="s2">
            <small>04</small>
            <h2>Eligibility requirements</h2>
            <ul className="checks">
              <li>Under 45 when invited.</li>
              <li>Eligible occupation for your pathway and suitable skills assessment.</li>
              <li>At least Competent English at invitation; eligible passport holders may meet this without testing.</li>
              <li>At least 65 points including 15 nomination or sponsorship points; meet the score in your invitation.</li>
              <li>State nomination or eligible family sponsorship and invitation to apply.</li>
              <li>Meet health, character, applicable values statement and government debt requirements.</li>
            </ul>
            <p>
              Skills assessments generally must be obtained within three years before invitation or the shorter validity
              period specified; consult Home Affairs regarding its 60-day assessment policy.
            </p>
            <p>
              <Link href="/migrate-to-australia/pr-point-calculator">Calculate your PR points →</Link>
            </p>
            <p className="note">65 points is an eligibility threshold, not a guarantee of nomination or invitation.</p>
          </section>

          <section id="s3">
            <small>05</small>
            <h2>Benefits of the subclass 491 visa</h2>
            <ul className="checks">
              <li>Live, work and study in eligible regional locations.</li>
              <li>Work for different employers subject to visa conditions.</li>
              <li>Include eligible family members or apply for eligible subsequent entrants.</li>
              <li>Travel during the visa validity period.</li>
              <li>Potential permanent residence through subclass 191.</li>
            </ul>
            <h3>What counts as regional Australia?</h3>
            <p>
              Designated locations include Adelaide, Perth, Canberra, Hobart, Gold Coast and Geelong. Metropolitan
              Sydney, Melbourne and Brisbane are excluded. Always check the applicable postcode.
            </p>
            <Link href="/postcode-checker">Check your regional postcode →</Link>
          </section>

          <section id="s4">
            <small>06</small>
            <h2>How to apply</h2>
            <ol className="steps">
              <li>Check age, occupation, English and points eligibility.</li>
              <li>Obtain a suitable skills assessment and English evidence.</li>
              <li>Choose state nomination or eligible family sponsorship.</li>
              <li>Submit or update an EOI through SkillSelect.</li>
              <li>
                Follow the jurisdiction’s nomination process where applicable; for family sponsorship, declare the
                pathway and prepare sponsor evidence.
              </li>
              <li>Receive an invitation to apply.</li>
              <li>Lodge through ImmiAccount within 60 days and pay applicable charges.</li>
              <li>Provide supporting evidence and complete health and character checks.</li>
              <li>Await the decision and comply with all conditions if granted.</li>
            </ol>
          </section>

          <section id="s5">
            <small>07</small>
            <h2>Visa duration</h2>
            <p>
              The visa is valid for five years. It cannot simply be extended. If eligible, you can apply for subclass
              191 after holding an eligible visa for at least three years. Permanent residence is not automatic.
            </p>
          </section>

          <section id="s6">
            <small>08</small>
            <h2>Pathway to permanent residence (subclass 191)</h2>
            <div className="streams">
              <article>
                <h3>491 visa</h3>
                <p>Hold an eligible visa for at least three years and comply with applicable conditions.</p>
              </article>
              <article>
                <h3>191 permanent visa</h3>
                <p>Apply if you satisfy all relevant criteria.</p>
              </article>
            </div>
            <ul className="checks">
              <li>Provide ATO notices of assessment for three income years out of the five years of the eligible visa.</li>
              <li>No prescribed minimum income threshold currently applies.</li>
              <li>Demonstrate required visa condition compliance and meet other eligibility requirements.</li>
            </ul>
            <p>Subclass 191 is not points-tested. No automatic grant occurs at the three-year mark.</p>
            <Link href="/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191">
              Explore the subclass 191 pathway →
            </Link>{' '}
            ·{' '}
            <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-regional-191/regional-provisional">
              Official requirements
            </a>
          </section>

          <section id="s7">
            <small>09</small>
            <h2>Processing times</h2>
            <p>
              Processing varies according to the application, evidence and government priorities. The time spent
              awaiting nomination or an invitation is separate from visa processing.
            </p>
            <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times">
              Check official processing times →
            </a>
          </section>

          <section id="s8">
            <small>10</small>
            <h2>Visa application charges</h2>
            <p>Charges depend on the date of application, applicant age and applicable concessions.</p>
            <table>
              <thead>
                <tr>
                  <th>Charge</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Primary applicant</td>
                  <td>Check current pricing</td>
                </tr>
                <tr>
                  <td>Additional applicants</td>
                  <td>Age-based charges</td>
                </tr>
                <tr>
                  <td>Second instalment</td>
                  <td>May apply to adult applicants without Functional English</td>
                </tr>
              </tbody>
            </table>
            <p>
              State nomination fees (if applicable), assessments, English tests, medicals and professional fees are
              separate.{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/fees-and-charges/current-visa-pricing">
                Current official visa pricing
              </a>
              .
            </p>
          </section>

          <section id="s9">
            <small>11</small>
            <h2>Common refusal reasons</h2>
            <ul className="checks">
              <li>Unable to substantiate points claimed in the EOI.</li>
              <li>Unsuitable skills assessment or English evidence.</li>
              <li>Nomination withdrawn or sponsorship criteria not met.</li>
              <li>Health, character or other visa criteria not met.</li>
              <li>Inaccurate, misleading or insufficient supporting evidence.</li>
            </ul>
            <p>Unsuccessful state nomination or lack of an invitation is not itself a visa refusal.</p>
          </section>

          <section id="s10">
            <small>12</small>
            <h2>Visa conditions</h2>
            <table>
              <thead>
                <tr>
                  <th>Condition</th>
                  <th>Obligation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>8578</td>
                  <td>
                    Notify Home Affairs of specified changes, including passport, contact and relevant address details,
                    within 14 days.
                  </td>
                </tr>
                <tr>
                  <td>8579</td>
                  <td>Live, work and study only in applicable designated regional areas while in Australia.</td>
                </tr>
                <tr>
                  <td>8580</td>
                  <td>Provide requested evidence of relevant addresses within 28 days.</td>
                </tr>
                <tr>
                  <td>8581</td>
                  <td>Attend an interview if requested.</td>
                </tr>
              </tbody>
            </table>
            <p>
              Check your grant notice and VEVO. State nomination commitments may also apply separately. Breaches can
              affect visa status and future permanent residence.
            </p>
            <a href="https://immi.homeaffairs.gov.au/visas/already-have-a-visa/check-visa-details-and-conditions/see-your-visa-conditions?product=491">
              Official visa conditions →
            </a>
          </section>

          <section id="s11">
            <small>13</small>
            <h2>Frequently asked questions</h2>
            <details>
              <summary>Does 65 points guarantee an invitation?</summary>
              <p>No. Selection depends on the pathway, ranking and available places.</p>
            </details>
            <details>
              <summary>Can my cousin sponsor me?</summary>
              <p>An eligible first cousin may sponsor you if all sponsorship and visa criteria are met.</p>
            </details>
            <details>
              <summary>Can I live in Adelaide or Perth?</summary>
              <p>
                Yes, designated regional postcodes in those cities are eligible. Check your specific postcode and any
                state commitments.
              </p>
            </details>
            <details>
              <summary>Do I need a minimum salary for subclass 191?</summary>
              <p>
                No prescribed minimum income applies currently, but three ATO notices of assessment and other
                requirements apply.
              </p>
            </details>
            <details>
              <summary>Do I need three years of full-time work for subclass 191?</summary>
              <p>
                There is no general three-year full-time employment requirement. You must hold an eligible visa for at
                least three years and meet the applicable criteria.
              </p>
            </details>
            <details>
              <summary>Can I include my family?</summary>
              <p>Eligible family members may be included, subject to the visa criteria.</p>
            </details>
            <details>
              <summary>Does an EOI give me a bridging visa?</summary>
              <p>No. An EOI is not a visa application.</p>
            </details>
            <details>
              <summary>Can I change employers?</summary>
              <p>Generally yes, subject to regional conditions and any other applicable requirements.</p>
            </details>
          </section>

          <section id="contact">
            <h2>Speak to a registered migration agent</h2>
            <p>Discuss your points, regional location and nomination or sponsorship options.</p>
            <Link className="btn" href="/book-an-appointment">
              Book a consultation →
            </Link>{' '}
            <a href="tel:+61396021330">Call +61 3 9602 1330</a>
            <p className="sources">
              Reviewed 24 December 2026 ·{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-work-regional-provisional-491/application">
                Official 491 guidance
              </a>{' '}
              ·{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-regional-191/regional-provisional">
                Official 191 guidance
              </a>
              . General information only.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
