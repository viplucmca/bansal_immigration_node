import { MigrateCallbackForm } from '../MigrateCallbackForm';

export function PrContent() {
  return (
    <>
      <div className="pi" id="how-it-works">
        <section className="pi-sec" aria-labelledby="bpc-chg-h">
          <div className="pi-wrap">
            <div className="pi-head">
              <p className="pi-eye">The new points test</p>
              <h2 id="bpc-chg-h">What changes on 1 July 2027</h2>
              <p>
                A new points table replaces Schedule 6D of the Migration Regulations 1994 for subclass 189, 190
                and 491 visa applications made on or after 1 July 2027. Points are still counted at the time of
                invitation.
              </p>
            </div>
            <div className="pi-tw">
              <table className="pi-table">
                <thead>
                  <tr>
                    <th scope="col">Points for</th>
                    <th scope="col">Current test</th>
                    <th scope="col">From 1 July 2027</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Age</th>
                    <td data-l="Current test">Up to 30, highest at ages 25 to 32. 15 at ages 40 to 44.</td>
                    <td data-l="From 1 July 2027">
                      Up to 40, highest at ages 21 to 29. Then 32, 24, 16, 8 and 4, with none at 44.{' '}
                      <span className="pi-tag up">Higher peak</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">English</th>
                    <td data-l="Current test">Proficient 10, superior 20</td>
                    <td data-l="From 1 July 2027">
                      Proficient 20, superior 40 <span className="pi-tag up">Doubled</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Work experience</th>
                    <td data-l="Current test">
                      Outside Australia up to 15 and in Australia up to 20, capped at 20 in total
                    </td>
                    <td data-l="From 1 July 2027">
                      At least 24 months in the last 10 years, anywhere: 20 for Skill Level 1, 10 for Skill
                      Level 2, none for Skill Levels 3 to 5
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Qualifications</th>
                    <td data-l="Current test">Doctorate 20, bachelor or Master&rsquo;s 15, diploma or trade 10</td>
                    <td data-l="From 1 July 2027">
                      Doctorate 50, bachelor or Master&rsquo;s 20, diploma or trade 10{' '}
                      <span className="pi-tag up">Higher</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Priority skills</th>
                    <td data-l="Current test">Not available</td>
                    <td data-l="From 1 July 2027">
                      50 for occupations the Minister specifies <span className="pi-tag new">New</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Specialist education</th>
                    <td data-l="Current test">10 for an Australian STEM research degree</td>
                    <td data-l="From 1 July 2027">
                      No points <span className="pi-tag down">Removed</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Professional Year</th>
                    <td data-l="Current test">5</td>
                    <td data-l="From 1 July 2027">
                      No points <span className="pi-tag down">Removed</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Australian study and NAATI CCL</th>
                    <td data-l="Current test">5 each</td>
                    <td data-l="From 1 July 2027">5 each, unchanged</td>
                  </tr>
                  <tr>
                    <th scope="row">Regional study</th>
                    <td data-l="Current test">5 for every subclass</td>
                    <td data-l="From 1 July 2027">5 for 190 and 491 only</td>
                  </tr>
                  <tr>
                    <th scope="row">Partner</th>
                    <td data-l="Current test">
                      10 if single or your partner is a citizen or PR. 10 for a skilled partner, 5 for a partner
                      with competent English.
                    </td>
                    <td data-l="From 1 July 2027">
                      20 if single or your partner is a citizen or PR. 5 to 20 for a partner under 45 with a
                      degree, proficient or superior English, or both. No partner skills assessment needed.
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">State nomination (190)</th>
                    <td data-l="Current test">5</td>
                    <td data-l="From 1 July 2027">5 to 25, depending on the state or territory group</td>
                  </tr>
                  <tr>
                    <th scope="row">Regional nomination or sponsorship (491)</th>
                    <td data-l="Current test">15</td>
                    <td data-l="From 1 July 2027">5 to 25, depending on the state or territory group</td>
                  </tr>
                  <tr>
                    <th scope="row">Pass mark</th>
                    <td data-l="Current test">65</td>
                    <td data-l="From 1 July 2027">Not announced yet</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="pi-sec pi-alt" aria-labelledby="bpc-tba-h">
          <div className="pi-wrap">
            <div className="pi-head">
              <p className="pi-eye">Not announced yet</p>
              <h2 id="bpc-tba-h">Still to be set</h2>
              <p>
                Parts of the new test will be set later by the Minister. We&rsquo;ll update this calculator as
                they&rsquo;re published.
              </p>
            </div>
            <ul className="pi-tba">
              <li>
                <span className="pi-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div>
                  <h3>The pass mark</h3>
                  <p>65 applies today. The pass mark for the new test hasn&rsquo;t been announced.</p>
                </div>
              </li>
              <li>
                <span className="pi-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div>
                  <h3>State and territory groups</h3>
                  <p>
                    Which states and territories sit in Groups 1 to 5, worth 5 to 25 points, is still to be
                    published.
                  </p>
                </div>
              </li>
              <li>
                <span className="pi-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div>
                  <h3>Priority skills occupations</h3>
                  <p>
                    The occupations that qualify for the 50-point priority skills item haven&rsquo;t been listed
                    yet.
                  </p>
                </div>
              </li>
              <li>
                <span className="pi-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </span>
                <div>
                  <h3>Invited before 1 July, applying after</h3>
                  <p>
                    If you&rsquo;re invited before 1 July 2027 but would lodge on or after that date, get advice
                    before you apply.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="pi-sec" aria-labelledby="bpc-faq-h">
          <div className="pi-wrap pi-faqwrap">
            <div className="pi-head pi-faqhead">
              <p className="pi-eye">FAQs</p>
              <h2 id="bpc-faq-h">Questions people ask</h2>
            </div>
            <div>
              <div className="pi-faq">
                <details>
                  <summary>
                    <span>When does the new points test start?</span>
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    The new points table applies to subclass 189, 190 and 491 visa applications made on or after
                    1 July 2027. Applications made before then are assessed under the current test. Under both,
                    your points are counted at the time of invitation.
                  </p>
                </details>
                <details>
                  <summary>
                    <span>What&rsquo;s the pass mark under the new test?</span>
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    It hasn&rsquo;t been announced. The pass mark is set separately from the points table and is
                    65 today. This calculator shows 65 only as a reference for your new-test score.
                  </p>
                </details>
                <details>
                  <summary>
                    <span>What is the priority skills requirement?</span>
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    It&rsquo;s a new 50-point item for applicants whose occupation meets requirements the Minister
                    will set in a legislative instrument. No occupation list has been published yet.
                  </p>
                </details>
                <details>
                  <summary>
                    <span>Can I get priority skills points and degree points together?</span>
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    Both items sit in the same part of the new points table. Like education points in the current
                    test, this calculator counts only the highest item in that part. We&rsquo;ll update it if
                    Home Affairs guidance says otherwise.
                  </p>
                </details>
                <details>
                  <summary>
                    <span>Why could my score go down under the new test?</span>
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    Common reasons are age (from 37 onwards you get fewer points), an occupation at Skill Level 3
                    or below (no work experience points), relying on a Professional Year or STEM research degree
                    (both removed), Australian work no longer scoring extra, or a partner with only competent
                    English.
                  </p>
                </details>
                <details>
                  <summary>
                    <span>Is this calculator official?</span>
                    <i aria-hidden="true" />
                  </summary>
                  <p>
                    No. It gives an indicative score only. The Department of Home Affairs decides your points,
                    and a score above the pass mark doesn&rsquo;t guarantee an invitation. Speak with a
                    registered migration agent before you lodge an EOI.
                  </p>
                </details>
              </div>
              <div className="pi-disc">
                <span className="pi-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 11v5" />
                    <path d="M12 8h.01" />
                  </svg>
                </span>
                <div>
                  <p>
                    This calculator gives general information and an indicative score only. It isn&rsquo;t
                    migration advice. Current-test points follow Schedule 6D of the Migration Regulations 1994.
                    New-test points follow the replacement table commencing 1 July 2027, made by the Migration
                    Amendment (Points Test Reform) Regulations 2026. Your actual points are assessed by the
                    Department of Home Affairs. Updated 18 December 2026.
                  </p>
                  <p>
                    Reviewed by Shubam Kumar, Registered Migration Agent, MARN 2619683, Bansal Immigration
                    Consultants.{' '}
                    <a
                      href="https://portal.mara.gov.au/search-the-register-of-migration-agents/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Check the OMARA register
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <MigrateCallbackForm
        subject="Callback Request: PR Points Calculator 2027"
        message="Callback requested from PR Points Calculator (/migrate-to-australia/pr-point-calculator) page."
        formSource="pr_calculator_callback"
      />
    </>
  );
}
