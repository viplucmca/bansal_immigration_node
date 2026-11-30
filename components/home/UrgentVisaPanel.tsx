import { container } from '@/components/ui/brand';
import UrgentCallbackForm from '@/components/home/UrgentCallbackForm';

/** Crimson/maroon copy from homepage preview urgent panel. */
const urgentCopy = 'text-[#a3163d]';

const BULLETS = [
  'Review rights have strict deadlines, sometimes only days.',
  'A refusal, cancellation notice or looming deadline is stressful. You do not have to face it alone.',
  'An agent reads your decision letter and explains what it means.',
  'You learn what can be done next.',
  'A registered migration agent calls you back.',
];

export default function UrgentVisaPanel() {
  return (
    <section id="visa-urgent" className="scroll-mt-24 py-14 lg:py-20 bg-slate-50 border-y border-slate-200/70">
      <div className={container}>
        <div className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50 via-rose-50/90 to-orange-50/40 p-6 sm:p-8 lg:p-10 xl:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-14 items-start">
            <div className="max-w-xl">
              <p className="inline-block rounded-full bg-[#c9184a] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-white">
                Urgent
              </p>
              <h2
                className={`mt-4 text-2xl font-extrabold leading-snug tracking-tight sm:text-3xl lg:text-[2rem] ${urgentCopy}`}
              >
                Visa refused or deadline approaching? Speak to an agent today.
              </h2>
              <ul className="mt-6 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-900 marker:text-slate-500 sm:text-base">
                {BULLETS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={`mt-8 text-sm font-semibold leading-relaxed ${urgentCopy}`}>
                Have your decision letter and notice ready when we call. A call back does not extend any legal deadline.
              </p>
            </div>

            <div className="w-full lg:max-w-md lg:ml-auto">
              <UrgentCallbackForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}