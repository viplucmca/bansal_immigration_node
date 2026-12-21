'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import { CheckCircle2, AlertCircle, ArrowRight, Phone, RefreshCw, MapPin } from 'lucide-react';
import '../migrate-v3.css';
import { PrContent } from './content';
import {
  StepHeader,
  ResultHeader,
  toolCard,
  toolInput,
  toolLabel,
  toolHint,
  toolPrimaryBtn,
  toolSecondaryBtn,
  toolCheckbox,
} from '@/components/tools/ToolUI';
import {
  type AusExp,
  type EducationLevel,
  type EnglishLevel,
  type NominationGroup,
  type OverseasExp,
  type PartnerEducation,
  type PartnerEnglish,
  type PartnerStatus,
  type SkillLevel,
  type VisaStream,
  formatScore,
  nominationLabel,
  scoreCurrent,
  scoreFuture,
} from '@/lib/points/gsmPoints';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

function DualChip({ current, future }: { current: number; future: number }) {
  return (
    <>
      Now {current} · 2027 {future}
    </>
  );
}

function DualRow({
  label,
  current,
  future,
  strong,
}: {
  label: React.ReactNode;
  current: React.ReactNode;
  future: React.ReactNode;
  strong?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-[1fr_auto_auto] gap-3 py-2 border-b border-slate-100 last:border-0 text-sm ${
        strong ? 'font-bold text-slate-900' : 'text-slate-600'
      }`}
    >
      <span>{label}</span>
      <span className="font-bold text-slate-900 tabular-nums text-right min-w-[3.5rem]">{current}</span>
      <span className="font-bold text-brand-900 tabular-nums text-right min-w-[3.5rem]">{future}</span>
    </div>
  );
}

export default function PRPointCalculatorPage() {
  const [age, setAge] = useState<number | ''>(28);
  const [englishKey, setEnglishKey] = useState<EnglishLevel>('proficient');
  const [educationKey, setEducationKey] = useState<EducationLevel>('bachelor');
  const [overseasExpKey, setOverseasExpKey] = useState<OverseasExp>('3-4');
  const [ausExpKey, setAusExpKey] = useState<AusExp>('1-2');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('1');
  const [has24Months, setHas24Months] = useState(true);
  const [prioritySkills, setPrioritySkills] = useState(false);

  const [ausStudy, setAusStudy] = useState(true);
  const [specialistEdu, setSpecialistEdu] = useState(false);
  const [communityLang, setCommunityLang] = useState(true);
  const [profYear, setProfYear] = useState(false);
  const [regionalStudy, setRegionalStudy] = useState(false);

  const [partnerStatus, setPartnerStatus] = useState<PartnerStatus>('single');
  const [partnerUnder45, setPartnerUnder45] = useState(true);
  const [partnerSkillsAssessment, setPartnerSkillsAssessment] = useState(false);
  const [partnerEducation, setPartnerEducation] = useState<PartnerEducation>('none');
  const [partnerEnglish, setPartnerEnglish] = useState<PartnerEnglish>('competent');

  const [visaStream, setVisaStream] = useState<VisaStream>('189');
  const [nominationGroup, setNominationGroup] = useState<NominationGroup>('unknown');

  const input = {
    age,
    english: englishKey,
    education: educationKey,
    overseasExp: overseasExpKey,
    ausExp: ausExpKey,
    skillLevel,
    has24Months,
    prioritySkills,
    ausStudy,
    specialistEdu,
    communityLang,
    profYear,
    regionalStudy,
    partnerStatus,
    partnerUnder45,
    partnerSkillsAssessment,
    partnerEducation,
    partnerEnglish,
    visaStream,
    nominationGroup,
  };

  const current = scoreCurrent(input);
  const future = scoreFuture(input);
  const future189 = scoreFuture({ ...input, visaStream: '189' });
  const future190 = scoreFuture({ ...input, visaStream: '190' });
  const future491 = scoreFuture({ ...input, visaStream: '491' });
  const currentPass = (current.total ?? current.totalMin) >= 65;
  const futurePass = future.totalMax >= 65;
  const futurePassCertain = future.totalMin >= 65;

  const resetCalculator = () => {
    setAge(28);
    setEnglishKey('proficient');
    setEducationKey('bachelor');
    setOverseasExpKey('none');
    setAusExpKey('1-2');
    setSkillLevel('1');
    setHas24Months(true);
    setPrioritySkills(false);
    setAusStudy(true);
    setSpecialistEdu(false);
    setCommunityLang(true);
    setProfYear(false);
    setRegionalStudy(false);
    setPartnerStatus('single');
    setPartnerUnder45(true);
    setPartnerSkillsAssessment(false);
    setPartnerEducation('none');
    setPartnerEnglish('competent');
    setVisaStream('189');
    setNominationGroup('unknown');
  };

  return (
    <div className={`migrate-v3 ${inter.className}`}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/migrate-to-australia">Skilled Migration</Link>
            </li>
            <li>
              <span aria-current="page">PR Points Calculator</span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="v-hero">
        <div className="v-wrap">
          <p className="v-eyebrow">Free tool · General Skilled Migration points test</p>
          <h1>Australian PR Points Calculator for Visas 189, 190 and 491</h1>
          <p className="v-lead">
            Estimate your points for the Skilled Independent (189), Skilled Nominated (190) and Skilled Work
            Regional (491) visas. The calculator shows your current score and your score under the new points
            test that starts on 1 July 2027.
          </p>
          <div className="v-btns">
            <a className="btn btn-gold" href="#calculator">
              Calculate my points
            </a>
            <a className="v-link" href="#how-it-works">
              How the points test works
              <span className="i" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
          <dl className="v-facts" aria-label="Quick facts">
            <div>
              <dt>Pass mark</dt>
              <dd>
                <b>65 points</b>
                <small>Current minimum to lodge an EOI</small>
              </dd>
            </div>
            <div>
              <dt>New test</dt>
              <dd>
                <b>1 July 2027</b>
                <small>Applications lodged from this date</small>
              </dd>
            </div>
            <div>
              <dt>Subclass 190</dt>
              <dd>
                <b>+5 now</b>
                <small>From 2027: +5 to +25 by state group</small>
              </dd>
            </div>
            <div>
              <dt>Subclass 491</dt>
              <dd>
                <b>+15 now</b>
                <small>From 2027: +5 to +25 by state group</small>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="bg-[#fff8eb] border-b border-[#f0d7a2]">
        <div className="max-w-[1248px] mx-auto px-4 sm:px-6 lg:px-6 py-4">
          <p className="text-sm text-slate-800 leading-relaxed">
            <strong>A new points test is coming.</strong> Home Affairs will use the new table for subclass 189,
            190 and 491 applications lodged on or after 1 July 2027. Applications lodged by 30 June 2027 stay
            on the current test. SkillSelect opens for new or updated EOIs on 2 April 2027. This calculator
            shows both scores side by side.
          </p>
        </div>
      </div>

      <main id="calculator" className="bg-[#f4f8fd] border-b border-[#d9e3f0] scroll-mt-4"><div className="max-w-[1248px] mx-auto px-4 sm:px-6 lg:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className={`${toolCard} p-5 sm:p-6`}>
              <p id="stream-label" className="block text-sm font-bold text-slate-900 mb-3">
                Select your intended visa stream
              </p>
              <div role="group" aria-labelledby="stream-label" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: '189' as const, title: 'Subclass 189', subtitle: 'Skilled Independent', bonus: 'Now +0' },
                  { id: '190' as const, title: 'Subclass 190', subtitle: 'State Nominated', bonus: 'Now +5' },
                  { id: '491' as const, title: 'Subclass 491', subtitle: 'Regional Nominated', bonus: 'Now +15' },
                ].map((stream) => (
                  <button
                    key={stream.id}
                    type="button"
                    onClick={() => setVisaStream(stream.id)}
                    aria-pressed={visaStream === stream.id}
                    className={`p-4 min-h-12 rounded-xl border text-left transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                      visaStream === stream.id
                        ? 'border-brand-900 bg-brand-50 ring-1 ring-brand-900'
                        : 'border-slate-300 hover:border-brand-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 text-sm">{stream.title}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        visaStream === stream.id ? 'bg-brand-900 text-white' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {stream.bonus}
                      </span>
                    </div>
                    <span className="text-sm text-slate-600 block mt-1">{stream.subtitle}</span>
                  </button>
                ))}
              </div>
              {(visaStream === '190' || visaStream === '491') && (
                <div className="mt-4">
                  <label htmlFor="group-select" className={toolLabel}>
                    State or territory group from 1 July 2027
                  </label>
                  <select
                    id="group-select"
                    value={nominationGroup}
                    onChange={(e) => setNominationGroup(e.target.value as NominationGroup)}
                    className={`${toolInput} cursor-pointer`}
                  >
                    <option value="unknown">Group not yet published — show 5 to 25 points</option>
                    <option value="1">Group 1 — 5 points</option>
                    <option value="2">Group 2 — 10 points</option>
                    <option value="3">Group 3 — 15 points</option>
                    <option value="4">Group 4 — 20 points</option>
                    <option value="5">Group 5 — 25 points</option>
                  </select>
                  <p className={toolHint}>
                    Home Affairs has not yet published which state or territory sits in each group. Until then, the 2027 column shows a range.
                  </p>
                </div>
              )}
            </div>

            <div className={`${toolCard} p-5 sm:p-6`}>
              <StepHeader step={1} title="Age at Time of Invitation" chip={<DualChip current={current.age} future={future.age} />} />
              <label htmlFor="age-input" className={toolLabel}>
                Age in years
              </label>
              <input
                id="age-input"
                type="number"
                min={16}
                max={60}
                inputMode="numeric"
                value={age}
                onChange={(e) => {
                  const next = e.target.value;
                  setAge(next === '' ? '' : Number(next));
                }}
                className={toolInput}
              />
              <p className={toolHint}>
                Enter your age on the day you expect to be invited. Current points use broad age bands. From 1 July 2027, each age from 18 to 43 has its own score, and age 44 scores 0.
              </p>
            </div>

            <div className={`${toolCard} p-5 sm:p-6`}>
              <StepHeader step={2} title="English Language Ability" chip={<DualChip current={current.english} future={future.english} />} />
              <select
                id="english-select"
                aria-label="English language ability"
                value={englishKey}
                onChange={(e) => setEnglishKey(e.target.value as EnglishLevel)}
                className={`${toolInput} cursor-pointer`}
              >
                <option value="competent">Competent English (IELTS 6 each band, or PTE 47/48/51/54) — now 0, 2027 0</option>
                <option value="proficient">Proficient English (IELTS 7 each band, or PTE 58/59/69/76) — now 10, 2027 20</option>
                <option value="superior">Superior English (IELTS 8 each band, or PTE 69/70/85/88) — now 20, 2027 40</option>
              </select>
              <p className={toolHint}>
                PTE scores are listening, reading, writing, then speaking, for a test taken on or after 7 August 2025. Results must be less than 3 years old at invitation.
              </p>
            </div>

            <div className={`${toolCard} p-5 sm:p-6`}>
              <StepHeader step={3} title="Highest Educational Qualification" chip={<DualChip current={current.education} future={future.education} />} />
              <select
                id="education-select"
                aria-label="Highest educational qualification"
                value={educationKey}
                onChange={(e) => setEducationKey(e.target.value as EducationLevel)}
                className={`${toolInput} cursor-pointer`}
              >
                <option value="none">No recognized qualification — now 0, 2027 0</option>
                <option value="diploma">Diploma, trade, or assessing-authority qualification — now 10, 2027 10</option>
                <option value="bachelor">Bachelor Degree — now 15, 2027 20</option>
                <option value="master">Master&apos;s Degree — now 15, 2027 20</option>
                <option value="phd">Doctorate / PhD Degree — now 20, 2027 50</option>
              </select>
              <label
                htmlFor="priority-skills"
                className={`mt-4 flex items-start gap-3.5 p-4 rounded-xl border transition-colors motion-reduce:transition-none cursor-pointer ${
                  prioritySkills ? 'bg-brand-50 border-brand-900' : 'bg-white border-slate-300 hover:border-brand-500'
                }`}
              >
                <input
                  type="checkbox"
                  id="priority-skills"
                  checked={prioritySkills}
                  onChange={(e) => setPrioritySkills(e.target.checked)}
                  className={toolCheckbox}
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-slate-900 text-sm">Priority skills requirement from 1 July 2027</span>
                    <span className="text-xs font-bold text-brand-900 bg-brand-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                      2027 up to 50
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Tick this only if you expect to meet the published priority skills rule. Home Affairs has said this is aimed at tradespeople in priority housing construction occupations. The occupation list is not published yet. From 2027, education and priority skills sit in one group, so the calculator uses the higher score only.
                  </p>
                </div>
              </label>
              <p className={toolHint}>
                Overseas degrees must be assessed as comparable to Australian standards by the designated assessing authority.
              </p>
            </div>

            <div className={`${toolCard} p-5 sm:p-6`}>
              <StepHeader
                step={4}
                title="Skilled Work Experience (Past 10 Years)"
                chip={<DualChip current={current.employment} future={future.employment} />}
                chipNote="Current score capped at 20"
              />
              <div className="space-y-4">
                <div>
                  <label htmlFor="overseas-exp-select" className={toolLabel}>
                    Overseas Skilled Employment:
                  </label>
                  <select
                    id="overseas-exp-select"
                    value={overseasExpKey}
                    onChange={(e) => setOverseasExpKey(e.target.value as OverseasExp)}
                    className={`${toolInput} cursor-pointer`}
                  >
                    <option value="none">Less than 3 years (now 0 points)</option>
                    <option value="3-4">3 to 4 years (now 5 points)</option>
                    <option value="5-7">5 to 7 years (now 10 points)</option>
                    <option value="8-plus">8 or more years (now 15 points)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="aus-exp-select" className={toolLabel}>
                    Australian Skilled Employment (Onshore):
                  </label>
                  <select
                    id="aus-exp-select"
                    value={ausExpKey}
                    onChange={(e) => setAusExpKey(e.target.value as AusExp)}
                    className={`${toolInput} cursor-pointer`}
                  >
                    <option value="none">Less than 1 year (now 0 points)</option>
                    <option value="1-2">1 to 2 years (now 5 points)</option>
                    <option value="3-4">3 to 4 years (now 10 points)</option>
                    <option value="5-7">5 to 7 years (now 15 points)</option>
                    <option value="8-plus">8 or more years (now 20 points)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="skill-level-select" className={toolLabel}>
                    ANZSCO skill level of the nominated occupation
                  </label>
                  <select
                    id="skill-level-select"
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
                    className={`${toolInput} cursor-pointer`}
                  >
                    <option value="1">Skill Level 1 — 2027: 20 points with 24 months</option>
                    <option value="2">Skill Level 2 — 2027: 10 points with 24 months</option>
                    <option value="other">Other or not sure — 2027: 0 employment points</option>
                  </select>
                </div>

                <label
                  htmlFor="months-24"
                  className={`flex items-start gap-3.5 p-4 rounded-xl border transition-colors motion-reduce:transition-none cursor-pointer ${
                    has24Months ? 'bg-brand-50 border-brand-900' : 'bg-white border-slate-300 hover:border-brand-500'
                  }`}
                >
                  <input
                    type="checkbox"
                    id="months-24"
                    checked={has24Months}
                    onChange={(e) => setHas24Months(e.target.checked)}
                    className={toolCheckbox}
                  />
                  <div className="flex-1">
                    <span className="font-semibold text-slate-900 text-sm">At least 24 months of skilled employment in the last 10 years</span>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      From 1 July 2027, Australian and overseas work count the same. Extra years add no further points. Check the skill level in the Occupation Finder.
                    </p>
                  </div>
                </label>
              </div>
            </div>

            <div className={`${toolCard} p-5 sm:p-6`}>
              <StepHeader step={5} title="Australian Study & Special Qualifications" chip={<DualChip current={current.study} future={future.study} />} />
              <div className="space-y-3">
                {[
                  {
                    id: 'aus-study',
                    checked: ausStudy,
                    onChange: setAusStudy,
                    title: 'Australian Study Requirement',
                    desc: 'At least 2 academic years (92 weeks CRICOS) study in Australia completed in English.',
                    pts: 'Now +5 · 2027 +5',
                  },
                  {
                    id: 'specialist-edu',
                    checked: specialistEdu,
                    onChange: setSpecialistEdu,
                    title: 'Specialist Educational Qualification (STEM)',
                    desc: 'Masters by Research or PhD in Science, Technology, Engineering, or Mathematics in Australia. These 10 points end on 1 July 2027.',
                    pts: 'Now +10 · 2027 0',
                  },
                  {
                    id: 'community-lang',
                    checked: communityLang,
                    onChange: setCommunityLang,
                    title: 'Credentialed Community Language (NAATI CCL)',
                    desc: 'Accredited paraprofessional translator/interpreter or certified CCL test pass.',
                    pts: 'Now +5 · 2027 +5',
                  },
                  {
                    id: 'prof-year',
                    checked: profYear,
                    onChange: setProfYear,
                    title: 'Professional Year Program (PYP)',
                    desc: 'Completed an approved 44-week Professional Year in Accounting, ICT, or Engineering. These 5 points end on 1 July 2027.',
                    pts: 'Now +5 · 2027 0',
                  },
                  {
                    id: 'regional-study',
                    checked: regionalStudy,
                    onChange: setRegionalStudy,
                    title: 'Designated Regional Study',
                    desc: 'Lived and studied in a designated regional area fulfilling the 2-year Australian study rule. From 1 July 2027 this applies to the 190 and 491 only.',
                    pts: visaStream === '189' ? 'Now +5 · 2027 0 on 189' : 'Now +5 · 2027 +5',
                  },
                ].map((item) => (
                  <label
                    key={item.id}
                    htmlFor={item.id}
                    className={`flex items-start gap-3.5 p-4 rounded-xl border transition-colors motion-reduce:transition-none cursor-pointer ${
                      item.checked ? 'bg-brand-50 border-brand-900' : 'bg-white border-slate-300 hover:border-brand-500'
                    }`}
                  >
                    <input
                      type="checkbox"
                      id={item.id}
                      checked={item.checked}
                      onChange={(e) => item.onChange(e.target.checked)}
                      className={toolCheckbox}
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-slate-900 text-sm">{item.title}</span>
                        <span className="text-xs font-bold text-brand-900 bg-brand-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                          {item.pts}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className={`${toolCard} p-5 sm:p-6`}>
              <StepHeader step={6} title="Partner / Spouse Qualifications & Status" chip={<DualChip current={current.partner} future={future.partner} />} />
              <select
                id="partner-select"
                aria-label="Partner or spouse status"
                value={partnerStatus}
                onChange={(e) => setPartnerStatus(e.target.value as PartnerStatus)}
                className={`${toolInput} cursor-pointer`}
              >
                <option value="single">Single applicant — now 10, 2027 20</option>
                <option value="citizen-pr">Partner is an Australian citizen or Permanent Resident — now 10, 2027 20</option>
                <option value="partner">I have a spouse or de facto partner</option>
              </select>

              {partnerStatus === 'partner' && (
                <div className="mt-4 space-y-4">
                  <label
                    htmlFor="partner-under-45"
                    className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer ${
                      partnerUnder45 ? 'bg-brand-50 border-brand-900' : 'bg-white border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      id="partner-under-45"
                      checked={partnerUnder45}
                      onChange={(e) => setPartnerUnder45(e.target.checked)}
                      className={toolCheckbox}
                    />
                    <span className="text-sm text-slate-800">Partner is under 45 at invitation</span>
                  </label>

                  <label
                    htmlFor="partner-skills"
                    className={`flex items-start gap-3.5 p-4 rounded-xl border cursor-pointer ${
                      partnerSkillsAssessment ? 'bg-brand-50 border-brand-900' : 'bg-white border-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      id="partner-skills"
                      checked={partnerSkillsAssessment}
                      onChange={(e) => setPartnerSkillsAssessment(e.target.checked)}
                      className={toolCheckbox}
                    />
                    <div>
                      <span className="text-sm font-semibold text-slate-900">Partner has a suitable skills assessment</span>
                      <p className="text-sm text-slate-600 mt-1">This is needed for the current 10 partner points. From 1 July 2027 a skills assessment is no longer required.</p>
                    </div>
                  </label>

                  <div>
                    <label htmlFor="partner-education" className={toolLabel}>
                      Partner&apos;s highest qualification
                    </label>
                    <select
                      id="partner-education"
                      value={partnerEducation}
                      onChange={(e) => setPartnerEducation(e.target.value as PartnerEducation)}
                      className={`${toolInput} cursor-pointer`}
                    >
                      <option value="none">No bachelor degree or doctorate</option>
                      <option value="bachelor">Bachelor degree or higher</option>
                      <option value="doctorate">Doctorate</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="partner-english" className={toolLabel}>
                      Partner&apos;s English
                    </label>
                    <select
                      id="partner-english"
                      value={partnerEnglish}
                      onChange={(e) => setPartnerEnglish(e.target.value as PartnerEnglish)}
                      className={`${toolInput} cursor-pointer`}
                    >
                      <option value="none">Below competent English</option>
                      <option value="competent">Competent English</option>
                      <option value="proficient">Proficient English</option>
                      <option value="superior">Superior English</option>
                    </select>
                    <p className={toolHint}>
                      Current points: competent English only is 5; competent English plus a skills assessment is 10. From 2027, points depend on the partner&apos;s qualification and English.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className={`${toolCard} overflow-hidden`}>
              <ResultHeader
                label="Live Points Score"
                right={
                  <button
                    type="button"
                    onClick={resetCalculator}
                    className="text-sm font-semibold text-brand-100 hover:text-white flex items-center gap-1.5 min-h-12 px-2 -my-2 rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset
                  </button>
                }
              />

              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 pb-5 border-b border-slate-100">
                  <div className="text-center rounded-xl bg-slate-50 border border-slate-200 p-3">
                    <div className="text-4xl font-extrabold text-brand-900 tracking-tight tabular-nums" aria-live="polite">
                      {formatScore(current.total, current.totalMin, current.totalMax)}
                    </div>
                    <div className="text-[11px] font-bold text-slate-500 mt-1 uppercase tracking-wider">
                      Current points
                    </div>
                  </div>
                  <div className="text-center rounded-xl bg-brand-50 border border-brand-100 p-3">
                    <div className="text-4xl font-extrabold text-brand-900 tracking-tight tabular-nums" aria-live="polite">
                      {formatScore(future.total, future.totalMin, future.totalMax)}
                    </div>
                    <div className="text-[11px] font-bold text-slate-500 mt-1 uppercase tracking-wider">
                      From 1 July 2027
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {currentPass ? (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      Current score meets 65
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 text-xs font-bold px-3 py-1.5 rounded-full border border-rose-200">
                      <AlertCircle className="w-4 h-4 text-rose-600" aria-hidden="true" />
                      Current score is {65 - (current.total ?? current.totalMin)} below 65
                    </span>
                  )}
                  {futurePassCertain ? (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      2027 score meets 65
                    </span>
                  ) : futurePass ? (
                    <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 text-xs font-bold px-3 py-1.5 rounded-full border border-amber-200">
                      <AlertCircle className="w-4 h-4 text-amber-700" aria-hidden="true" />
                      2027 score may meet 65, depending on the state group
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 text-xs font-bold px-3 py-1.5 rounded-full border border-rose-200">
                      <AlertCircle className="w-4 h-4 text-rose-600" aria-hidden="true" />
                      2027 score is below 65
                    </span>
                  )}
                </div>

                <div className="py-3 mt-3">
                  <div className="grid grid-cols-[1fr_auto_auto] gap-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <span>Category</span>
                    <span className="text-right min-w-[3.5rem]">Now</span>
                    <span className="text-right min-w-[3.5rem]">2027</span>
                  </div>
                  <DualRow label="Age" current={`${current.age}`} future={`${future.age}`} />
                  <DualRow label="English" current={`${current.english}`} future={`${future.english}`} />
                  <DualRow label="Education / priority skills" current={`${current.education}`} future={`${future.education}`} />
                  <DualRow label="Work experience" current={`${current.employment}`} future={`${future.employment}`} />
                  <DualRow label="Study and special points" current={`${current.study}`} future={`${future.study}`} />
                  <DualRow label="Partner" current={`${current.partner}`} future={`${future.partner}`} />
                  <DualRow
                    label={`Nomination (${visaStream})`}
                    current={nominationLabel(current.nomination)}
                    future={nominationLabel(future.nomination)}
                    strong
                  />
                </div>

                <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 mb-5">
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5 mb-2">
                    <MapPin className="w-4 h-4 text-brand-700" aria-hidden="true" /> Subclass Breakdown
                  </div>
                  <div className="grid grid-cols-[1fr_auto_auto] gap-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <span>Visa</span>
                    <span className="text-right min-w-[3.5rem]">Now</span>
                    <span className="text-right min-w-[3.5rem]">2027</span>
                  </div>
                  <DualRow label="189 Independent" current={`${current.base}`} future={`${future189.base}`} />
                  <DualRow
                    label="190 State Nominated"
                    current={`${current.base + 5}`}
                    future={formatScore(future190.total, future190.totalMin, future190.totalMax)}
                  />
                  <DualRow
                    label="491 Regional"
                    current={`${current.base + 15}`}
                    future={formatScore(future491.total, future491.totalMin, future491.totalMax)}
                  />
                </div>

                <div className="space-y-3">
                  <Link href="/book-an-appointment" className={`${toolPrimaryBtn} w-full`}>
                    Book 1-on-1 Consultation
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>

                  <Link href="/occupation-finder" className={`${toolSecondaryBtn} w-full`}>
                    Check Your ANZSCO Occupation on SOL
                  </Link>
                </div>

                <p className="text-xs text-slate-600 text-center mt-4 leading-normal">
                  Current points apply to applications lodged by 30 June 2027. The 2027 column uses the new table for applications lodged from 1 July 2027. Home Affairs has not yet published a new pass mark, the priority occupation list, or the state groups. An EOI score does not guarantee an invitation.
                </p>
              </div>
            </div>

            <div className={`${toolCard} p-5 flex items-center justify-between gap-4`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-50 border border-brand-100 text-brand-700 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-600">Need help claiming points?</div>
                  <a href="tel:+61396021330" className="text-base font-bold text-slate-900 hover:text-brand-700">
                    +61 3 9602 1330
                  </a>
                </div>
              </div>
              <Link
                href="/contact"
                className="px-5 min-h-12 inline-flex items-center rounded-xl bg-brand-50 text-brand-900 font-bold text-sm hover:bg-brand-100 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
              >
                Enquire
              </Link>
            </div>
          </div>
        </div>
      </div></main>
      <PrContent />
    </div>
  );
}
