import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { homeContainer, SectionHeader } from '@/components/ui/brand';

const COL_FREE = 'Free Initial Assessment';
const COL_PAID = 'Detailed Consultation';

const FEE_ROWS: { label: string; free: string; paid: string; fees?: boolean }[] = [
  { label: 'Consultation fee', free: '$0', paid: '$150', fees: true },
  { label: 'Duration', free: '10 minutes', paid: '30 minutes' },
  { label: 'Profile assessment', free: 'Initial overview', paid: 'Detailed assessment' },
  { label: 'Visa options', free: 'General guidance', paid: 'Personalised advice' },
  { label: 'Complex matters', free: 'Not included', paid: 'In-depth discussion' },
];

export default function ClearFeesSection() {
  return (
    <section id="clear-fees" className="hp-sec hp-sec-alt scroll-mt-24">
      <div className={homeContainer}>
        <SectionHeader
          preview
          align="center"
          eyebrow="Clear fees"
          title="Know the Cost Before You Commit"
          lede="Choose the right consultation for your migration needs."
        />

        <div className="hp-ftable">
          <span className="hp-ftable-rec">RECOMMENDED</span>

          <table className="hp-ftable-t" role="table" aria-label="Consultation fees compared">
          <thead role="rowgroup">
          <tr className="hp-ftable-fh" role="row">
            <th className="hp-ftable-c0" role="columnheader" scope="col">
              What&apos;s included
            </th>
            <th className="hp-ftable-c1" role="columnheader" scope="col">
              {COL_FREE}
            </th>
            <th className="hp-ftable-c2" role="columnheader" scope="col">
              {COL_PAID}
            </th>
          </tr>
          </thead>
          <tbody role="rowgroup">

          {FEE_ROWS.map((row) => (
            <tr
              key={row.label}
              className={row.fees ? 'hp-ftable-fr hp-ftable-fr-top' : 'hp-ftable-fr'}
              role="row"
            >
              <th className="hp-ftable-c0" role="rowheader" scope="row">
                {row.label}
              </th>
              <td className="hp-ftable-c1" role="cell" data-l={COL_FREE}>
                {row.free}
              </td>
              <td className="hp-ftable-c2" role="cell" data-l={COL_PAID}>
                {row.fees ? (
                  <span className="hp-fee-amt">
                    {row.paid}
                    <small>incl GST</small>
                  </span>
                ) : (
                  row.paid
                )}
              </td>
            </tr>
          ))}

          <tr className="hp-ftable-fr hp-ftable-fb" role="row">
            <th className="hp-ftable-c0" role="rowheader" scope="row">
              <span className="sr-only">Book</span>
            </th>
            <td className="hp-ftable-c1" role="cell">
              <Link href="/book-an-appointment" className="hp-btn-outline hp-ftable-btn">
                Book Free Assessment
                <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
              </Link>
            </td>
            <td className="hp-ftable-c2" role="cell">
              <Link href="/book-an-appointment" className="hp-btn-primary hp-ftable-btn">
                Book Consultation
                <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
              </Link>
            </td>
          </tr>
          </tbody>
          </table>
        </div>

        <p className="hp-fineprint mx-auto max-w-2xl">
          Free assessments are available to clients already in Australia.
          <br />
          The $150 consultation fee includes GST. Visa application fees and government charges are separate.
        </p>

        <div className="hp-after mt-4">
          <Link href="/terms-conditions" className="hp-tlink">
            Read our consumer guide
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}