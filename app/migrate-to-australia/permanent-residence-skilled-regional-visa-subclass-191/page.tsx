import type { Metadata } from 'next';
import Link from 'next/link';
import { contentMetadata } from '@/components/content/ContentPage';
import { VisaPreviewJsonLd } from '@/components/seo/VisaPreviewJsonLd';
import { VISA_PREVIEW_FAQS } from '@/lib/seo/visaPreviewFaqs';
import './sub191-preview.css';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191';

export function generateMetadata(): Metadata {
  return (
    contentMetadata(PATH) ?? {
      title: 'Subclass 191 Visa Australia | Regional Permanent Residence | Bansal Immigration',
      description:
        'Explore the subclass 191 permanent residence visa for eligible 491 and 494 holders, tax evidence, regional conditions and application requirements.',
    }
  );
}

export default function PermanentResidence191Page() {
  const faqs = VISA_PREVIEW_FAQS[PATH] ?? [];

  return (
    <div className="sub191-preview">
      <VisaPreviewJsonLd
        path={PATH}
        pageName="Permanent Residence (Skilled Regional) Visa (Subclass 191)"
        h1="Permanent Residence (Skilled Regional) Visa Subclass 191"
        description="Allows eligible holders of Subclass 491 or 494 visas who have lived and worked in regional Australia for at least 3 years to obtain permanent residency."
        updated="2026-12-24"
        faqs={faqs}
      />
      <div className="hero">
        <div className="inner">
          <div className="crumb">Home / Skilled Migration / Subclass 191</div>
          <div className="eyebrow">SKILLED MIGRATION · PERMANENT RESIDENCE</div>
          <h1>Permanent Residence (Skilled Regional) Visa Subclass 191</h1>
          <p>
            Transition from an eligible regional provisional visa to Australian permanent residence, subject to meeting
            visa holding, tax evidence and other requirements.
          </p>
          <Link className="btn" href="/book-an-appointment">
            Book a Consultation →
          </Link>
          <a className="secondary" href="#pathways">
            Explore 491 &amp; 494 pathways ↓
          </a>
          <a className="secondary" href="#s4">
            How to apply ↓
          </a>
        </div>
      </div>

      <div className="facts">
        <div>
          <span>Duration</span>
          <strong>Permanent</strong>
        </div>
        <div>
          <span>Eligible visa held</span>
          <strong>3+ years</strong>
        </div>
        <div>
          <span>Income threshold</span>
          <strong>No minimum</strong>
        </div>
        <div>
          <span>Base charge</span>
          <strong>From AUD $630</strong>
        </div>
      </div>

      <div className="layout">
        <aside className="side">
          <b>On this page</b>
          <a href="#s1">
            <span>01</span>Overview
          </a>
          <a href="#pathways">
            <span>02</span>Eligible regional visa pathways
          </a>
          <a href="#s2">
            <span>03</span>Eligibility requirements
          </a>
          <a href="#s3">
            <span>04</span>Benefits of the subclass 191 visa
          </a>
          <a href="#s4">
            <span>05</span>How to apply
          </a>
          <a href="#s5">
            <span>06</span>Visa duration
          </a>
          <a href="#s6">
            <span>07</span>Visa pathways
          </a>
          <a href="#s7">
            <span>08</span>Processing times
          </a>
          <a href="#s8">
            <span>09</span>Visa application charges
          </a>
          <a href="#s9">
            <span>10</span>Common refusal reasons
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
              The Regional Provisional stream provides a permanent residence pathway for eligible subclass 491 and 494
              visa holders. Applicants must meet the visa holding, tax documentation, visa compliance and other grant
              criteria. Permanent residence is not automatic.
            </p>
            <div className="note">
              <strong>No minimum income requirement:</strong> Three ATO notices of assessment are required for three
              income years out of the five years of the eligible visa. No new points test or invitation applies.
            </div>
            <p>
              A separate <Link href="/migrate-to-australia/permanent-residence-191-hong-kong">Hong Kong stream</Link> is
              available for qualifying Hong Kong or British National (Overseas) passport holders with eligible subclass
              457, 482 or 485 visas. Its criteria and fees differ.
            </p>
          </section>

          <section id="pathways">
            <small>02</small>
            <h2>Eligible regional visa pathways</h2>
            <div className="streams">
              <article>
                <small>SKILLED MIGRATION</small>
                <h3>Subclass 491</h3>
                <p>
                  For holders of the Skilled Work Regional (Provisional) visa, including state-nominated and
                  family-sponsored pathways.
                </p>
                <Link href="/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491">
                  Explore subclass 491 →
                </Link>
              </article>
              <article>
                <small>EMPLOYER SPONSORED</small>
                <h3>Subclass 494</h3>
                <p>For holders of the Skilled Employer Sponsored Regional (Provisional) visa.</p>
                <Link href="/employer-sponsored/skilled-regional-494">Explore subclass 494 →</Link>
              </article>
            </div>
            <p className="note">
              <strong>491 or 494 → Meet applicable requirements → Apply for 191 → Permanent residence if granted.</strong>
            </p>
          </section>

          <section id="s2">
            <small>03</small>
            <h2>Eligibility requirements</h2>
            <ul className="checks">
              <li>
                Hold an eligible subclass 491 or 494 visa at application and have held the eligible visa for at least
                three years.
              </li>
              <li>Meet applicable visa condition compliance requirements.</li>
              <li>Provide ATO notices of assessment for three qualifying income years.</li>
              <li>Meet health and character requirements.</li>
              <li>Resolve relevant Australian Government debts or arrange repayment as required.</li>
              <li>Sign the Australian Values Statement where applicable.</li>
            </ul>
            <p>
              There is no general requirement for three years of full-time work, a new skills assessment, points test or
              fresh nomination. Existing visa conditions still matter, including applicable regional and
              employer-related restrictions.
            </p>
            <p>
              Eligible family members may be included. Special provisions may apply to former dependent children who have
              aged out but hold an eligible visa granted as a family member.
            </p>
          </section>

          <section id="s3">
            <small>04</small>
            <h2>Benefits of the subclass 191 visa</h2>
            <ul className="checks">
              <li>Remain in Australia permanently.</li>
              <li>Live, work and study anywhere in Australia after grant.</li>
              <li>Access Medicare and eligible education arrangements.</li>
              <li>Sponsor eligible relatives subject to sponsorship rules.</li>
              <li>Travel to and from Australia during the initial five-year travel facility.</li>
              <li>Apply for citizenship when eligible.</li>
            </ul>
          </section>

          <section id="s4">
            <small>05</small>
            <h2>How to apply</h2>
            <ol className="steps">
              <li>Check your current visa and three-year holding period.</li>
              <li>Collect three qualifying ATO notices of assessment.</li>
              <li>
                Gather evidence of compliance, including regional addresses, employment or study records as relevant.
              </li>
              <li>Prepare identity and family documents.</li>
              <li>
                Lodge online through <a href="https://online.immi.gov.au/lusc/login">ImmiAccount</a>.
              </li>
              <li>Pay applicable application charges and upload supporting documents.</li>
              <li>Complete health, character and additional information requests as applicable.</li>
              <li>Await a decision; continue complying with your existing visa conditions while they apply.</li>
            </ol>
            <div className="note">
              <strong>Document checklist:</strong> Passport, visa grant notice, ATO notices of assessment, residence
              evidence, relevant employment or study evidence, relationship documents and police certificates where
              required.
            </div>
          </section>

          <section id="s5">
            <small>06</small>
            <h2>Visa duration</h2>
            <p>
              The visa grants permanent residence. The initial travel facility lasts five years from grant. If it
              expires, permanent residence does not automatically end while you remain in Australia; a valid travel
              facility or other appropriate permission is needed to return as a permanent resident.
            </p>
          </section>

          <section id="s6">
            <small>07</small>
            <h2>Visa pathways</h2>
            <h3>Pathway to Australian citizenship</h3>
            <p>
              The usual residence requirement is four years of lawful residence immediately before applying, including
              the final 12 months as a permanent resident. Generally, absences must not exceed 12 months in the four-year
              period or 90 days in the final year. Other requirements and exceptions apply.
            </p>
            <a href="https://immi.homeaffairs.gov.au/citizenship/become-a-citizen/permanent-resident">
              Check citizenship eligibility →
            </a>
          </section>

          <section id="s7">
            <small>08</small>
            <h2>Processing times</h2>
            <p>
              Processing varies with application completeness, checks and Department priorities. Use the{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times">
                official processing time guide
              </a>{' '}
              for the latest estimates. These are not guaranteed decision dates.
            </p>
          </section>

          <section id="s8">
            <small>09</small>
            <h2>Visa application charges</h2>
            <table>
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Charge</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Main applicant (Regional Provisional stream)</td>
                  <td>From AUD $630</td>
                </tr>
                <tr>
                  <td>Additional applicants</td>
                  <td>Check official pricing</td>
                </tr>
              </tbody>
            </table>
            <p>
              Concessions may apply. Hong Kong stream charges differ. Health checks, police certificates and
              professional fees may be additional.{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/fees-and-charges/current-visa-pricing">
                Check current official charges →
              </a>
            </p>
          </section>

          <section id="s9">
            <small>10</small>
            <h2>Common refusal reasons</h2>
            <ul>
              <li>Not holding an eligible visa or not meeting the required holding period.</li>
              <li>Missing or non-qualifying ATO notices of assessment.</li>
              <li>Failure to meet applicable visa condition compliance criteria.</li>
              <li>Failure to satisfy health, character or other relevant grant criteria.</li>
              <li>False or misleading information or documents.</li>
            </ul>
            <p>
              Low income alone is not a refusal ground based on a minimum income threshold under the current Regional
              Provisional stream requirements.
            </p>
          </section>

          <section id="s10">
            <small>11</small>
            <h2>Visa conditions</h2>
            <p>
              After grant, subclass 191 holders are not subject to the former regional restriction simply because they
              previously held a 491 or 494. Review your grant notice and VEVO for your individual visa details. Until
              grant, comply with all conditions applicable to your current visa.
            </p>
            <p>
              Permanent residence and its travel facility are distinct. If you plan overseas travel after the facility
              expires, check Resident Return visa requirements.
            </p>
          </section>

          <section id="s11">
            <small>12</small>
            <h2>Frequently asked questions</h2>
            <details>
              <summary>Is there a minimum salary for subclass 191?</summary>
              <p>
                No minimum income amount currently applies to the Regional Provisional stream, but the required ATO
                notices must be provided.
              </p>
            </details>
            <details>
              <summary>Do I need three years of full-time work?</summary>
              <p>
                There is no general three-year full-time employment criterion. You must meet the holding period and
                applicable visa condition compliance criteria.
              </p>
            </details>
            <details>
              <summary>Do I need a new nomination or sponsorship?</summary>
              <p>No fresh state nomination or employer or family sponsorship is required for the Regional Provisional stream.</p>
            </details>
            <details>
              <summary>Is subclass 191 points-tested?</summary>
              <p>No. You do not need a new EOI or invitation.</p>
            </details>
            <details>
              <summary>Can I move to Melbourne after grant?</summary>
              <p>
                Yes, the 191 provides permanent residence without the former regional restriction. Before grant, your
                current visa conditions continue to apply.
              </p>
            </details>
            <details>
              <summary>Can I apply from overseas?</summary>
              <p>You can apply and receive a decision inside or outside Australia, subject to applicable requirements.</p>
            </details>
            <details>
              <summary>Can I include my family?</summary>
              <p>
                Eligible family members can be included, subject to the relevant requirements. Special provisions can
                apply to certain children who have turned 23.
              </p>
            </details>
            <details>
              <summary>Can I apply before holding my eligible visa for three years?</summary>
              <p>No. Meet the required holding period before lodging.</p>
            </details>
            <details>
              <summary>Is permanent residence automatic after three years?</summary>
              <p>No. You must make a valid application and satisfy grant criteria.</p>
            </details>
          </section>

          <div className="cta" id="contact">
            <h2>Ready to transition to permanent residence?</h2>
            <p>Speak to a registered migration agent about your visa history, tax notices and regional compliance.</p>
            <Link className="btn" href="/book-an-appointment">
              Book a Consultation →
            </Link>
          </div>

          <p className="sources">
            Official references:{' '}
            <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-regional-191/regional-provisional">
              Regional Provisional stream
            </a>{' '}
            ·{' '}
            <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-regional-191/hong-kong">
              Hong Kong stream
            </a>{' '}
            · Reviewed 24 December 2026.
          </p>
        </div>
      </div>
    </div>
  );
}
