import type { Metadata } from 'next';
import { contentMetadata } from '@/components/content/ContentPage';
import { VisaPreviewJsonLd } from '@/components/seo/VisaPreviewJsonLd';
import { VISA_PREVIEW_FAQS } from '@/lib/seo/visaPreviewFaqs';
import './sub189-preview.css';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/skilled-independent-visa-subclass-189';

export function generateMetadata(): Metadata {
  return (
    contentMetadata(PATH) ?? {
      title: 'Subclass 189 Visa | Bansal Immigration',
    }
  );
}

export default function SkilledIndependentVisa189Page() {
  const faqs = VISA_PREVIEW_FAQS[PATH] ?? [];

  return (
    <div className="sub189-preview">
      <VisaPreviewJsonLd
        path={PATH}
        pageName="Skilled Independent Visa (Subclass 189)"
        h1="Skilled Independent Visa Subclass 189"
        description="Skilled workers live and work permanently anywhere in Australia without an employer or state sponsorship."
        updated="2026-12-24"
        faqs={faqs}
      />
      <div className="hero">
        <div className="inner">
          <div className="crumb">Home / Skilled Migration / Subclass 189</div>
          <div className="eyebrow">SKILLED MIGRATION · POINTS-TESTED STREAM</div>
          <h1>Skilled Independent Visa Subclass 189</h1>
          <p>
            Build your future in Australia with a permanent skilled visa that does not require employer sponsorship or
            state nomination.
          </p>
          <a className="btn" href="#contact">
            Book a Consultation →
          </a>
          <a className="secondary" href="#s4">
            How to Apply
          </a>
        </div>
      </div>

      <div className="facts">
        <div>
          <span>Duration</span>
          <strong>Permanent</strong>
        </div>
        <div>
          <span>Visa charge</span>
          <strong>From $6,135</strong>
        </div>
        <div>
          <span>Processing time</span>
          <strong>Varies</strong>
        </div>
        <div>
          <span>Pathway</span>
          <strong>Citizenship</strong>
        </div>
      </div>

      <div className="layout">
        <aside className="side">
          <b>On this page</b>
          <a href="#s1">
            <span>01</span> Overview
          </a>
          <a href="#s2">
            <span>02</span> Eligibility
          </a>
          <a href="#s3">
            <span>03</span> Benefits
          </a>
          <a href="#s4">
            <span>04</span> How to apply
          </a>
          <a href="#s5">
            <span>05</span> Visa duration
          </a>
          <a href="#s6">
            <span>06</span> Visa pathways
          </a>
          <a href="#s7">
            <span>07</span> Processing times
          </a>
          <a href="#s8">
            <span>08</span> Costs
          </a>
          <a href="#s9">
            <span>09</span> Common refusal reasons
          </a>
          <a href="#s10">
            <span>10</span> Visa conditions
          </a>
          <a href="#s11">
            <span>11</span> FAQs
          </a>
        </aside>

        <div className="main-card">
          <section id="s1">
            <small>01 / OVERVIEW</small>
            <h2>Overview</h2>
            <p>
              The Skilled Independent visa (subclass 189) provides a pathway to permanent residence for eligible skilled
              workers without employer or state nomination.
            </p>
            <div className="streams">
              <article>
                <b>Points-tested stream</b>
                <p>
                  For skilled workers selected through an invitation process. The eligibility information below applies
                  to this stream.
                </p>
              </article>
              <article>
                <b>Hong Kong stream</b>
                <p>
                  A separate pathway for eligible Hong Kong or British National (Overseas) passport holders who meet the
                  applicable visa and residence requirements.
                </p>
              </article>
            </div>
            <p>The New Zealand stream is closed to new applications.</p>
          </section>

          <section id="s2">
            <small>02 / ELIGIBILITY</small>
            <h2>Do you have what it takes?</h2>
            <ul className="checks">
              <li>Be younger than 45 when invited.</li>
              <li>Nominate an occupation on the applicable skilled occupation list.</li>
              <li>Meet the suitable skills assessment requirements, including validity.</li>
              <li>Demonstrate at least Competent English at invitation, through accepted evidence.</li>
              <li>Meet the minimum 65-point threshold and substantiate the score specified in your invitation.</li>
              <li>Receive an invitation through SkillSelect.</li>
              <li>Meet applicable health, character, Australian Values Statement and government debt requirements.</li>
            </ul>
            <p className="note">65 points does not guarantee an invitation. Your immigration history may also affect eligibility.</p>
          </section>

          <section id="s3">
            <small>03 / BENEFITS</small>
            <h2>Why choose this pathway?</h2>
            <ul className="checks">
              <li>Live, work and study throughout Australia.</li>
              <li>No employer sponsorship or state nomination required.</li>
              <li>Include eligible family members.</li>
              <li>Access Medicare, subject to eligibility.</li>
              <li>Sponsor eligible relatives for permanent residence.</li>
              <li>Apply for citizenship when eligible.</li>
            </ul>
            <p>Waiting periods may apply to some government benefits.</p>
          </section>

          <section id="s4">
            <small>04 / HOW TO APPLY</small>
            <h2>Your roadmap to permanent residence</h2>
            <ol className="steps">
              <li>
                <b>Check eligibility</b>
                <p>Review your occupation, age and potential points.</p>
              </li>
              <li>
                <b>Obtain a skills assessment</b>
                <p>Contact the relevant assessing authority and check the assessment validity.</p>
              </li>
              <li>
                <b>Meet English requirements</b>
                <p>Obtain accepted evidence; eligible passport holders may not need a test.</p>
              </li>
              <li>
                <b>Submit an EOI</b>
                <p>Use the current SkillSelect access arrangements. An EOI generally remains active for two years.</p>
              </li>
              <li>
                <b>Receive an invitation</b>
                <p>Selection depends on ranking and the criteria for each round. Invitations are not guaranteed.</p>
              </li>
              <li>
                <b>Lodge your visa application</b>
                <p>Submit your application and supporting evidence within 60 days of invitation.</p>
              </li>
              <li>
                <b>Complete outstanding checks</b>
                <p>
                  Provide health and character evidence as requested. Police certificates may be required for relevant
                  countries of residence.
                </p>
              </li>
              <li>
                <b>Await a decision</b>
                <p>Respond to any further information requests from Home Affairs.</p>
              </li>
            </ol>
          </section>

          <section id="s5">
            <small>05 / VISA DURATION</small>
            <h2>Permanent residence</h2>
            <p>
              The visa permits indefinite residence in Australia. Its initial travel facility lasts five years from
              grant. After expiry, a valid Resident Return visa or Australian citizenship is generally needed to return
              to Australia as a permanent resident.
            </p>
          </section>

          <section id="s6">
            <small>06 / VISA PATHWAYS</small>
            <h2>Pathway to Australian citizenship</h2>
            <p>
              Eligible permanent residents may apply for citizenship. The general residence rule requires four years of
              lawful residence immediately before application, including the final 12 months as a permanent resident.
              Absences generally must not exceed 12 months in those four years or 90 days in the final year. Other
              requirements and exceptions apply.
            </p>
            <a href="https://immi.homeaffairs.gov.au/citizenship/become-a-citizen/permanent-resident">
              Check citizenship eligibility →
            </a>
          </section>

          <section id="s7">
            <small>07 / PROCESSING TIMES</small>
            <h2>How long does it take?</h2>
            <p>
              Processing varies by application complexity, priority and completeness. Time spent waiting for an
              invitation is separate from visa processing.
            </p>
            <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-processing-times/global-visa-processing-times">
              View official processing time guide →
            </a>
          </section>

          <section id="s8">
            <small>08 / COSTS</small>
            <h2>Visa application charges</h2>
            <table>
              <thead>
                <tr>
                  <th>Applicant</th>
                  <th>Standard charge</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Primary applicant</td>
                  <td>AUD $6,135</td>
                </tr>
                <tr>
                  <td>Additional applicant aged 18 or older</td>
                  <td>AUD $3,070</td>
                </tr>
                <tr>
                  <td>Additional applicant under 18</td>
                  <td>AUD $1,540</td>
                </tr>
              </tbody>
            </table>
            <p>
              Concessions may apply to eligible Pacific Island and Timor-Leste citizens. A second instalment may apply
              to adult family applicants without Functional English. Other expenses, such as assessments, tests and
              medical checks, are separate.
            </p>
            <a href="https://immi.homeaffairs.gov.au/visas/visa-pricing-estimator">Check current visa charges →</a>
          </section>

          <section id="s9">
            <small>09 / COMMON REFUSAL REASONS</small>
            <h2>Avoid common application mistakes</h2>
            <ul className="bullets">
              <li>Inability to substantiate the points specified in the invitation.</li>
              <li>Unsuitable or invalid skills assessment.</li>
              <li>Insufficient evidence of claimed skilled employment.</li>
              <li>Failure to meet English, health or character criteria.</li>
              <li>Incorrect or misleading information or undisclosed relevant immigration history.</li>
            </ul>
            <p>Previous refusals may affect future options. Seek advice promptly if you receive a refusal notice.</p>
          </section>

          <section id="s10">
            <small>10 / VISA CONDITIONS</small>
            <h2>Understand your visa obligations</h2>
            <p>
              There is no employer or state sponsorship obligation under the points-tested stream. Check your grant notice
              and VEVO for applicable conditions and travel rights. Permanent visas may be cancelled on applicable
              statutory grounds, including certain cases involving false information.
            </p>
          </section>

          <section id="s11">
            <small>11 / FAQS</small>
            <h2>Frequently asked questions</h2>
            <details>
              <summary>What is the subclass 189 visa?</summary>
              <p>A permanent skilled migration visa. This page focuses on the points-tested stream.</p>
            </details>
            <details>
              <summary>How many points do I need?</summary>
              <p>At least 65 to meet the threshold for invitation. Actual invitation scores vary and may be higher.</p>
            </details>
            <details>
              <summary>How do I apply?</summary>
              <p>
                Meet the relevant assessment and English requirements, submit an EOI, receive an invitation and lodge
                within 60 days.
              </p>
            </details>
            <details>
              <summary>How are invitations issued?</summary>
              <p>
                Home Affairs conducts periodic selection rounds. Ranking and selection criteria vary; there is no fixed
                monthly schedule.
              </p>
            </details>
            <details>
              <summary>Can I include my partner or children?</summary>
              <p>Eligible members of the family unit can be included, subject to applicable requirements.</p>
            </details>
            <details>
              <summary>What is an occupation ceiling?</summary>
              <p>
                An invitation limit may apply to an occupation group. Check the published invitation round information
                for current arrangements.
              </p>
            </details>
            <details>
              <summary>Does an EOI give me a bridging visa?</summary>
              <p>No. Submitting an EOI is not lodging a visa application.</p>
            </details>
            <details>
              <summary>Can I apply from overseas?</summary>
              <p>Yes, subject to the applicable visa requirements and location rules.</p>
            </details>
            <details>
              <summary>What if I turn 45 after invitation?</summary>
              <p>
                The age criterion is assessed at invitation; turning 45 afterwards does not by itself prevent an
                application.
              </p>
            </details>
          </section>

          <div className="sources">
            <p>
              Official references:{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189/points-tested">
                Home Affairs – subclass 189
              </a>{' '}
              ·{' '}
              <a href="https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect/expression-of-interest/">
                Expression of interest
              </a>
              . Charges and requirements may change. Draft for registered migration agent review.
            </p>
          </div>

          <div className="cta" id="contact">
            <h2>Talk to a registered migration agent</h2>
            <p>Discuss your eligibility, points and skilled migration options with our team.</p>
            <a className="btn" href="tel:+61396021330">
              Call +61 3 9602 1330
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
