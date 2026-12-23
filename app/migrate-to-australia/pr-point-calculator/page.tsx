'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Inter } from 'next/font/google';
import '../migrate-v3.css';
import './pr-calculator-2027.css';
import { PrContent } from './content';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

type VisaChoice = '189' | '190' | '491s' | '491f';
type GroupChoice = '' | '1' | '2' | '3' | '4' | '5';
type EngChoice = 'competent' | 'proficient' | 'superior';
type LvlChoice = '1' | '2' | '3';
type QualChoice = 'none' | 'dip' | 'bach' | 'phd';
type PartnerChoice = '' | 'single' | 'citpr' | 'incl';
type PartnerEngChoice = 'none' | 'competent' | 'proficient' | 'superior';
type PartnerQualChoice = 'below' | 'bach' | 'phd';

const VISA_LABELS: Record<VisaChoice, string> = {
  '189': 'Subclass 189',
  '190': 'Subclass 190',
  '491s': 'Subclass 491 (state)',
  '491f': 'Subclass 491 (family)',
};

const VISA_LONG: Record<VisaChoice, string> = {
  '189': 'Subclass 189',
  '190': 'Subclass 190',
  '491s': 'Subclass 491, state nominated',
  '491f': 'Subclass 491, family sponsored',
};

const ENG_LABELS: Record<EngChoice, string> = {
  competent: 'Competent',
  proficient: 'Proficient',
  superior: 'Superior',
};

const QUAL_LABELS: Record<QualChoice, string> = {
  none: 'None of these',
  dip: 'Diploma or trade',
  bach: 'Bachelor or Master’s',
  phd: 'Doctorate',
};

const DEFAULT_SUMMARIES = [
  'Which visa you want',
  'Your age when invited',
  'Your English level',
  'Years of skilled work',
  'Highest qualification',
  'Study, language and more',
  'Your partner',
];

function curAgePts(ageNum: number | null): number {
  if (ageNum === null || ageNum < 18 || ageNum >= 45) return 0;
  if (ageNum <= 24) return 25;
  if (ageNum <= 32) return 30;
  if (ageNum <= 39) return 25;
  return 15;
}

function newAgePts(ageNum: number | null): number {
  if (ageNum === null) return 0;
  if (ageNum >= 18 && ageNum <= 20) return 35;
  if (ageNum >= 21 && ageNum <= 29) return 40;
  if (ageNum >= 30 && ageNum <= 33) return 32;
  if (ageNum >= 34 && ageNum <= 36) return 24;
  if (ageNum >= 37 && ageNum <= 39) return 16;
  if (ageNum >= 40 && ageNum <= 41) return 8;
  if (ageNum >= 42 && ageNum <= 43) return 4;
  return 0;
}

function osCurPts(years: number): number {
  if (years >= 8) return 15;
  if (years >= 5) return 10;
  if (years >= 3) return 5;
  return 0;
}

function auCurPts(years: number): number {
  if (years >= 8) return 20;
  if (years >= 5) return 15;
  if (years >= 3) return 10;
  if (years >= 1) return 5;
  return 0;
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function formatRange(min: number, max: number): string {
  return max > min ? `${min}–${max}` : String(min);
}

export default function PRPointCalculatorPage() {
  const [step, setStep] = useState<number>(1);
  const [maxSeen, setMaxSeen] = useState<number>(1);

  // Step 1: Visa
  const [visa, setVisa] = useState<VisaChoice>('189');
  const [grp, setGrp] = useState<GroupChoice>('');

  // Step 2: Age
  const [ageRaw, setAgeRaw] = useState<string>('');
  const [ageErr, setAgeErr] = useState<string>('');

  // Step 3: English
  const [eng, setEng] = useState<EngChoice>('competent');

  // Step 4: Work
  const [os, setOs] = useState<number>(0);
  const [au, setAu] = useState<number>(0);
  const [lvl, setLvl] = useState<LvlChoice>('1');

  // Step 5: Education
  const [qual, setQual] = useState<QualChoice>('none');
  const [prio, setPrio] = useState<boolean>(false);

  // Step 6: Extras
  const [aus, setAus] = useState<boolean>(false);
  const [reg, setReg] = useState<boolean>(false);
  const [ccl, setCcl] = useState<boolean>(false);
  const [py, setPy] = useState<boolean>(false);
  const [spec, setSpec] = useState<boolean>(false);

  // Step 7: Partner
  const [partner, setPartner] = useState<PartnerChoice>('');
  const [partnerErr, setPartnerErr] = useState<boolean>(false);
  const [pu45, setPu45] = useState<'yes' | 'no'>('yes');
  const [peng, setPeng] = useState<PartnerEngChoice>('none');
  const [pqual, setPqual] = useState<PartnerQualChoice>('below');
  const [pskill, setPskill] = useState<boolean>(false);

  const resultRef = useRef<HTMLDivElement>(null);
  const ageInputRef = useRef<HTMLInputElement>(null);

  const parsedAge = useMemo(() => {
    if (ageRaw.trim() === '') return null;
    const n = Number(ageRaw);
    return Number.isFinite(n) ? n : null;
  }, [ageRaw]);

  const scores = useMemo(() => {
    const cAge = curAgePts(parsedAge);
    const nAge = newAgePts(parsedAge);

    const cEng = eng === 'superior' ? 20 : eng === 'proficient' ? 10 : 0;
    const nEng = eng === 'superior' ? 40 : eng === 'proficient' ? 20 : 0;

    const cWork = Math.min(20, osCurPts(os) + auCurPts(au));
    const nWork = os + au >= 2 ? (lvl === '1' ? 20 : lvl === '2' ? 10 : 0) : 0;

    const cQual = qual === 'phd' ? 20 : qual === 'bach' ? 15 : qual === 'dip' ? 10 : 0;
    const nQualBase = qual === 'phd' ? 50 : qual === 'bach' ? 20 : qual === 'dip' ? 10 : 0;
    const nQual = Math.max(nQualBase, prio ? 50 : 0);

    const cAus = aus ? 5 : 0;
    const nAus = aus ? 5 : 0;

    const cReg = reg ? 5 : 0;
    const nReg = reg && visa !== '189' ? 5 : 0;

    const cCcl = ccl ? 5 : 0;
    const nCcl = ccl ? 5 : 0;

    const cPy = py ? 5 : 0;
    const cSpec = spec ? 10 : 0;

    let cPartner = 0;
    let nPartner = 0;
    if (partner === 'single' || partner === 'citpr') {
      cPartner = 10;
      nPartner = 20;
    } else if (partner === 'incl') {
      const engComp = peng === 'competent' || peng === 'proficient' || peng === 'superior';
      if (pu45 === 'yes' && pskill && engComp) cPartner = 10;
      else if (engComp) cPartner = 5;

      if (pu45 === 'yes') {
        const doc = pqual === 'phd';
        const bach = doc || pqual === 'bach';
        if (doc && peng === 'superior') nPartner = 20;
        else if (doc && peng === 'proficient') nPartner = 15;
        else if (doc) nPartner = 10;
        else if (bach && peng === 'superior') nPartner = 15;
        else if (bach && peng === 'proficient') nPartner = 10;
        else if (bach) nPartner = 5;
        else if (peng === 'superior') nPartner = 10;
        else if (peng === 'proficient') nPartner = 5;
      }
    }

    const cNom = visa === '190' ? 5 : visa === '491s' || visa === '491f' ? 15 : 0;
    let nNomMin = 0;
    let nNomMax = 0;
    if (visa !== '189') {
      if (grp === '') {
        nNomMin = 5;
        nNomMax = 25;
      } else {
        const gPts = Number(grp) * 5;
        nNomMin = gPts;
        nNomMax = gPts;
      }
    }

    const cTotal = cAge + cEng + cWork + cQual + cAus + cReg + cCcl + cPy + cSpec + cPartner + cNom;
    const nBase = nAge + nEng + nWork + nQual + nAus + nReg + nCcl + nPartner;
    const nMin = nBase + nNomMin;
    const nMax = nBase + nNomMax;

    return {
      cAge,
      nAge,
      cEng,
      nEng,
      cWork,
      nWork,
      cQual,
      nQual,
      cAus,
      nAus,
      cReg,
      nReg,
      cCcl,
      nCcl,
      cPy,
      cSpec,
      cPartner,
      nPartner,
      cNom,
      nNomMin,
      nNomMax,
      cTotal,
      nMin,
      nMax,
    };
  }, [parsedAge, eng, os, au, lvl, qual, prio, aus, reg, ccl, py, spec, partner, pu45, peng, pqual, pskill, visa, grp]);

  const summaries = useMemo(() => {
    const s1 = 1 < step ? VISA_LABELS[visa] : DEFAULT_SUMMARIES[0];
    const s2 = 2 < step && parsedAge !== null ? `${parsedAge} years old` : DEFAULT_SUMMARIES[1];
    const s3 = 3 < step ? ENG_LABELS[eng] : DEFAULT_SUMMARIES[2];
    const totalWork = os + au;
    const s4 =
      4 < step
        ? totalWork
          ? `${totalWork} ${totalWork === 1 ? 'year' : 'years'} in total`
          : 'No skilled work'
        : DEFAULT_SUMMARIES[3];
    const s5 = 5 < step ? QUAL_LABELS[qual] : DEFAULT_SUMMARIES[4];
    const extrasCount = [aus, reg, ccl, py, spec].filter(Boolean).length;
    const s6 =
      6 < step ? (extrasCount ? `${extrasCount} selected` : 'None selected') : DEFAULT_SUMMARIES[5];
    const s7 =
      7 < step
        ? partner === 'single'
          ? 'Single'
          : partner === 'citpr'
            ? 'Partner is citizen or PR'
            : partner === 'incl'
              ? 'Partner applying with me'
              : DEFAULT_SUMMARIES[6]
        : DEFAULT_SUMMARIES[6];

    return [s1, s2, s3, s4, s5, s6, s7];
  }, [step, visa, parsedAge, eng, os, au, qual, aus, reg, ccl, py, spec, partner]);

  function validateStep(s: number): boolean {
    if (s === 2) {
      if (parsedAge === null) {
        setAgeErr('Please enter your age.');
        ageInputRef.current?.focus();
        return false;
      }
      if (parsedAge < 16 || parsedAge > 50) {
        setAgeErr('Please enter an age between 16 and 50.');
        ageInputRef.current?.focus();
        return false;
      }
      setAgeErr('');
    }
    if (s === 7) {
      if (!partner) {
        setPartnerErr(true);
        return false;
      }
      setPartnerErr(false);
    }
    return true;
  }

  function goToStep(nextStep: number) {
    setStep(nextStep);
    setMaxSeen((prev) => Math.max(prev, nextStep));
    if (nextStep === 8) {
      requestAnimationFrame(() => {
        resultRef.current?.focus();
      });
    }
  }

  function handleNext() {
    if (!validateStep(step)) return;
    goToStep(step + 1);
  }

  function handleBack() {
    if (step > 1) {
      setStep(step - 1);
    }
  }

  function handleBoardGo() {
    if (parsedAge === null) {
      goToStep(2);
      setAgeErr('Please enter your age.');
      requestAnimationFrame(() => ageInputRef.current?.focus());
      return;
    }
    if (!partner) {
      goToStep(7);
      setPartnerErr(true);
      return;
    }
    goToStep(8);
  }

  function handleRestart() {
    setVisa('189');
    setGrp('');
    setAgeRaw('');
    setAgeErr('');
    setEng('competent');
    setOs(0);
    setAu(0);
    setLvl('1');
    setQual('none');
    setPrio(false);
    setAus(false);
    setReg(false);
    setCcl(false);
    setPy(false);
    setSpec(false);
    setPartner('');
    setPartnerErr(false);
    setPu45('yes');
    setPeng('none');
    setPqual('below');
    setPskill(false);
    setMaxSeen(1);
    setStep(1);
  }

  function stepAge(delta: number) {
    const next = parsedAge === null ? 30 : clamp(parsedAge + delta, 16, 50);
    setAgeRaw(String(next));
    setAgeErr('');
  }

  function stepYears(which: 'os' | 'au', delta: number) {
    if (which === 'os') {
      setOs((prev) => clamp(Math.round((prev + delta * 0.5) * 2) / 2, 0, 10));
    } else {
      setAu((prev) => clamp(Math.round((prev + delta * 0.5) * 2) / 2, 0, 10));
    }
  }

  const boardDiffText = useMemo(() => {
    const d = scores.nMin - scores.cTotal;
    if (d > 0) {
      return `You gain ${d} points under the new test${scores.nMax > scores.nMin ? ', at the lowest state group.' : '.'}`;
    }
    if (d < 0) return `You lose ${-d} points under the new test.`;
    return 'Your score is the same under both tests';
  }, [scores]);

  const resultDiffText = useMemo(() => {
    const d = scores.nMin - scores.cTotal;
    if (d > 0) {
      return `You score ${d} more points under the new test${scores.nMax > scores.nMin ? ', at the lowest state group.' : '.'}`;
    }
    if (d < 0) return `You score ${-d} fewer points under the new test.`;
    return 'Your score is the same under both tests.';
  }, [scores]);

  const boardHint = useMemo(() => {
    const h: string[] = [];
    if (parsedAge === null) h.push('Set your age in step 2 for a complete score.');
    if (!partner) h.push('Answer step 7 to include partner points.');
    return h.join(' ');
  }, [parsedAge, partner]);

  const resultStatus = useMemo(() => {
    if (parsedAge !== null && parsedAge >= 45) {
      return { text: 'You must be under 45 when invited', cls: 'bad' as const };
    }
    if (scores.cTotal >= 65) {
      return { text: 'Meets the 65-point pass mark', cls: 'ok' as const };
    }
    return { text: `${65 - scores.cTotal} points short of the 65 pass mark`, cls: 'bad' as const };
  }, [parsedAge, scores.cTotal]);

  const stepTitles = ['Visa', 'Age', 'English', 'Work', 'Education', 'Extras', 'Partner'];

  const breakdownRows = useMemo(() => {
    const rows: { label: string; cur: number; nxt: number | string; zero: boolean }[] = [
      { label: 'Age', cur: scores.cAge, nxt: scores.nAge, zero: !scores.cAge && !scores.nAge },
      { label: 'English', cur: scores.cEng, nxt: scores.nEng, zero: !scores.cEng && !scores.nEng },
      {
        label: 'Work experience',
        cur: scores.cWork,
        nxt: scores.nWork,
        zero: !scores.cWork && !scores.nWork,
      },
      {
        label: 'Qualifications or priority skills',
        cur: scores.cQual,
        nxt: scores.nQual,
        zero: !scores.cQual && !scores.nQual,
      },
      {
        label: 'Specialist education',
        cur: scores.cSpec,
        nxt: 'Removed',
        zero: !scores.cSpec,
      },
      {
        label: 'Australian study',
        cur: scores.cAus,
        nxt: scores.nAus,
        zero: !scores.cAus && !scores.nAus,
      },
      {
        label: 'Regional study',
        cur: scores.cReg,
        nxt: scores.nReg,
        zero: !scores.cReg && !scores.nReg,
      },
      {
        label: 'Community language',
        cur: scores.cCcl,
        nxt: scores.nCcl,
        zero: !scores.cCcl && !scores.nCcl,
      },
      {
        label: 'Professional Year',
        cur: scores.cPy,
        nxt: 'Removed',
        zero: !scores.cPy,
      },
      {
        label: 'Partner',
        cur: scores.cPartner,
        nxt: scores.nPartner,
        zero: !scores.cPartner && !scores.nPartner,
      },
    ];

    if (visa !== '189') {
      rows.push({
        label: 'Nomination or sponsorship',
        cur: scores.cNom,
        nxt: formatRange(scores.nNomMin, scores.nNomMax),
        zero: !scores.cNom && !scores.nNomMin,
      });
    }

    return rows;
  }, [scores, visa]);

  const mobileBarWidth = `${Math.min(100, ((step - 1) / 7) * 100 + (step > 7 ? 0 : 100 / 7 / 2))}%`;

  return (
    <div className={`migrate-v3 ${inter.className}`}>
      <nav className="crumbs" aria-label="Breadcrumb">
        <div className="wrap">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/migrate-to-australia">Migrate to Australia</Link>
            </li>
            <li>
              <span aria-current="page">PR Points Calculator</span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="v-hero">
        <div className="v-wrap">
          <p className="v-eyebrow">Free tool · Skilled visas 189, 190 and 491</p>
          <h1>Your PR points today, and from 1&nbsp;July&nbsp;2027</h1>
          <p className="v-lead">
            Answer seven questions. Watch your score build under the current points test and the new one, side by
            side, for subclass 189, 190 and 491 visas.
          </p>
          <div className="v-btns">
            <a className="btn btn-gold" href="#pc">
              Start the calculator
            </a>
            <a className="v-link" href="#bpc-chg-h">
              What changes in 2027{' '}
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
              <dt>Current pass mark</dt>
              <dd>
                <b>65 points</b>
                <small>Applications before 1 July 2027</small>
              </dd>
            </div>
            <div>
              <dt>New points test</dt>
              <dd>
                <b>1 July 2027</b>
                <small>Applications on or after</small>
              </dd>
            </div>
            <div>
              <dt>New pass mark</dt>
              <dd>
                <b>Not announced</b>
                <small>Still to be set</small>
              </dd>
            </div>
            <div>
              <dt>Visas covered</dt>
              <dd>
                <b>189 · 190 · 491</b>
                <small>Skilled migration</small>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="pc" id="pc" aria-label="PR points calculator">
        <div className="pc-wrap">
          <div className="pc-intro">
            <h2>Check your PR points</h2>
            <p>Seven short questions. Your score under both points tests updates as you answer.</p>
          </div>
          <div className="pc-layout">
            <div className="pc-card" id="pc-card">
              <aside className="pc-side" aria-label="Your progress">
                <p className="pc-side-t">Your points check</p>
                <ol className="pc-steps" id="pc-dots">
                  {stepTitles.map((title, idx) => {
                    const num = idx + 1;
                    const isNow = step === num;
                    const isDone = num < step || (num <= maxSeen && num !== step);
                    return (
                      <li key={title} className={isNow ? 'now' : isDone ? 'done' : undefined}>
                        <button
                          type="button"
                          onClick={() => {
                            if (isDone) setStep(num);
                          }}
                          disabled={!isDone && !isNow}
                        >
                          <span className="n">{num}</span>
                          <span className="tx">
                            <b>{title}</b>
                            <small>{summaries[idx]}</small>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <div className="pc-live" id="pc-live" aria-live="polite">
                  <div>
                    <span>Points now</span>
                    <strong id="pc-live-c">{scores.cTotal}</strong>
                  </div>
                  <div className="is-new">
                    <span>From July 2027</span>
                    <strong id="pc-live-n">{formatRange(scores.nMin, scores.nMax)}</strong>
                  </div>
                </div>
                <div className="pc-mbar" aria-hidden="true">
                  <span id="pc-mbar" style={{ width: mobileBarWidth }} />
                </div>
              </aside>

              <div className="pc-main">
                <p className="pc-stepno" id="pc-stepno">
                  {step <= 7 ? `Step ${step} of 7` : 'Your result'}
                </p>
                <form id="pc-form" noValidate onSubmit={(e) => e.preventDefault()}>
                  {/* 1 Visa */}
                  <fieldset className="pc-step" hidden={step !== 1}>
                    <legend className="pc-q">Which visa are you applying for?</legend>
                    <div className="pc-opts c2">
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="visa"
                          value="189"
                          checked={visa === '189'}
                          onChange={() => setVisa('189')}
                        />
                        <span className="pc-box">
                          <b>Subclass 189</b>
                          <small>Skilled Independent. No nomination needed.</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="visa"
                          value="190"
                          checked={visa === '190'}
                          onChange={() => setVisa('190')}
                        />
                        <span className="pc-box">
                          <b>Subclass 190</b>
                          <small>Nominated by a state or territory.</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="visa"
                          value="491s"
                          checked={visa === '491s'}
                          onChange={() => setVisa('491s')}
                        />
                        <span className="pc-box">
                          <b>Subclass 491 (state)</b>
                          <small>Regional, nominated by a state or territory.</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="visa"
                          value="491f"
                          checked={visa === '491f'}
                          onChange={() => setVisa('491f')}
                        />
                        <span className="pc-box">
                          <b>Subclass 491 (family)</b>
                          <small>Regional, sponsored by an eligible relative.</small>
                        </span>
                      </label>
                    </div>
                    <div className="pc-more" id="pc-grp" hidden={visa === '189'}>
                      <p className="pc-q2">
                        State or territory group <span>(new test only)</span>
                      </p>
                      <p className="pc-help">
                        From 1 July 2027, nomination or sponsorship is worth 5 to 25 points, depending on which
                        of five groups the state or territory is in. The groups haven&rsquo;t been published yet.
                      </p>
                      <div className="pc-opts c3 sm">
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="grp"
                            value=""
                            checked={grp === ''}
                            onChange={() => setGrp('')}
                          />
                          <span className="pc-box">
                            <b>Not published yet</b>
                          </span>
                        </label>
                        {(['1', '2', '3', '4', '5'] as const).map((g) => (
                          <label key={g} className="pc-o">
                            <input
                              type="radio"
                              name="grp"
                              value={g}
                              checked={grp === g}
                              onChange={() => setGrp(g)}
                            />
                            <span className="pc-box">
                              <b>Group {g}</b>
                              <small>+{Number(g) * 5}</small>
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </fieldset>

                  {/* 2 Age */}
                  <fieldset className="pc-step" hidden={step !== 2}>
                    <legend className="pc-q">How old will you be on the day you&rsquo;re invited to apply?</legend>
                    <div className={`pc-num${ageErr ? ' is-bad' : ''}`}>
                      <button
                        type="button"
                        className="pc-nb"
                        aria-label="One year younger"
                        onClick={() => stepAge(-1)}
                      >
                        &minus;
                      </button>
                      <input
                        ref={ageInputRef}
                        type="number"
                        id="pc-age"
                        inputMode="numeric"
                        min={16}
                        max={50}
                        placeholder="–"
                        aria-label="Your age"
                        value={ageRaw}
                        onChange={(e) => {
                          setAgeRaw(e.target.value);
                          if (ageErr) setAgeErr('');
                        }}
                      />
                      <button
                        type="button"
                        className="pc-nb"
                        aria-label="One year older"
                        onClick={() => stepAge(1)}
                      >
                        +
                      </button>
                      <span className="pc-num-u">years old</span>
                    </div>
                    <p className="pc-err" id="pc-age-err" hidden={!ageErr}>
                      {ageErr}
                    </p>
                    <p className="pc-help">
                      You must currently be under 45 when invited. Under the new table, age 44 scores no points.
                    </p>
                  </fieldset>

                  {/* 3 English */}
                  <fieldset className="pc-step" hidden={step !== 3}>
                    <legend className="pc-q">What&rsquo;s your English level?</legend>
                    <p className="pc-help top">
                      Competent English is the minimum. PTE scores are listening, reading, writing and speaking
                      for tests taken on or after 7 August 2025.
                    </p>
                    <div className="pc-opts">
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="eng"
                          value="competent"
                          checked={eng === 'competent'}
                          onChange={() => setEng('competent')}
                        />
                        <span className="pc-box">
                          <b>Competent</b>
                          <small>IELTS 6 in each band, or PTE 47, 48, 51, 54</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="eng"
                          value="proficient"
                          checked={eng === 'proficient'}
                          onChange={() => setEng('proficient')}
                        />
                        <span className="pc-box">
                          <b>Proficient</b>
                          <small>IELTS 7 in each band, or PTE 58, 59, 69, 76</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="eng"
                          value="superior"
                          checked={eng === 'superior'}
                          onChange={() => setEng('superior')}
                        />
                        <span className="pc-box">
                          <b>Superior</b>
                          <small>IELTS 8 in each band, or PTE 69, 70, 85, 88</small>
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  {/* 4 Work */}
                  <fieldset className="pc-step" hidden={step !== 4}>
                    <legend className="pc-q">How many years have you worked in your occupation?</legend>
                    <p className="pc-help top">
                      Paid work of at least 20 hours a week in your nominated or a closely related occupation, in
                      the 10 years before you&rsquo;re invited.
                    </p>
                    <div className="pc-pair">
                      <div>
                        <p className="pc-q2">Outside Australia</p>
                        <div className="pc-num">
                          <button
                            type="button"
                            className="pc-nb"
                            aria-label="Less"
                            onClick={() => stepYears('os', -1)}
                          >
                            &minus;
                          </button>
                          <input
                            type="number"
                            id="pc-os"
                            inputMode="decimal"
                            min={0}
                            max={10}
                            step={0.5}
                            value={os}
                            aria-label="Years outside Australia"
                            onChange={(e) => setOs(clamp(Number(e.target.value) || 0, 0, 10))}
                          />
                          <button
                            type="button"
                            className="pc-nb"
                            aria-label="More"
                            onClick={() => stepYears('os', 1)}
                          >
                            +
                          </button>
                          <span className="pc-num-u">years</span>
                        </div>
                      </div>
                      <div>
                        <p className="pc-q2">In Australia</p>
                        <div className="pc-num">
                          <button
                            type="button"
                            className="pc-nb"
                            aria-label="Less"
                            onClick={() => stepYears('au', -1)}
                          >
                            &minus;
                          </button>
                          <input
                            type="number"
                            id="pc-au"
                            inputMode="decimal"
                            min={0}
                            max={10}
                            step={0.5}
                            value={au}
                            aria-label="Years in Australia"
                            onChange={(e) => setAu(clamp(Number(e.target.value) || 0, 0, 10))}
                          />
                          <button
                            type="button"
                            className="pc-nb"
                            aria-label="More"
                            onClick={() => stepYears('au', 1)}
                          >
                            +
                          </button>
                          <span className="pc-num-u">years</span>
                        </div>
                      </div>
                    </div>
                    <div className="pc-more">
                      <p className="pc-q2">
                        Skill level of your occupation <span>(new test only)</span>
                      </p>
                      <p className="pc-help">
                        From 1 July 2027, work counts once you have at least 24 months in total, and only for
                        Skill Level 1 or 2 occupations.{' '}
                        <Link href="/occupation-finder" target="_blank" rel="noopener">
                          Check your occupation
                        </Link>
                      </p>
                      <div className="pc-opts">
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="lvl"
                            value="1"
                            checked={lvl === '1'}
                            onChange={() => setLvl('1')}
                          />
                          <span className="pc-box">
                            <b>Skill Level 1</b>
                            <small>
                              Most professionals, such as accountants, engineers, registered nurses and software
                              engineers
                            </small>
                          </span>
                        </label>
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="lvl"
                            value="2"
                            checked={lvl === '2'}
                            onChange={() => setLvl('2')}
                          />
                          <span className="pc-box">
                            <b>Skill Level 2</b>
                            <small>Such as chefs and ICT support technicians</small>
                          </span>
                        </label>
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="lvl"
                            value="3"
                            checked={lvl === '3'}
                            onChange={() => setLvl('3')}
                          />
                          <span className="pc-box">
                            <b>Skill Level 3 to 5</b>
                            <small>Most trades, such as electricians, carpenters and motor mechanics</small>
                          </span>
                        </label>
                      </div>
                    </div>
                  </fieldset>

                  {/* 5 Education */}
                  <fieldset className="pc-step" hidden={step !== 5}>
                    <legend className="pc-q">What&rsquo;s your highest qualification?</legend>
                    <p className="pc-help top">Overseas qualifications must be of a recognised standard.</p>
                    <div className="pc-opts">
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="qual"
                          value="none"
                          checked={qual === 'none'}
                          onChange={() => setQual('none')}
                        />
                        <span className="pc-box">
                          <b>None of these</b>
                          <small>No recognised qualification</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="qual"
                          value="dip"
                          checked={qual === 'dip'}
                          onChange={() => setQual('dip')}
                        />
                        <span className="pc-box">
                          <b>Diploma or trade</b>
                          <small>
                            Australian diploma or trade qualification, or one your assessing authority recognises
                          </small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="qual"
                          value="bach"
                          checked={qual === 'bach'}
                          onChange={() => setQual('bach')}
                        />
                        <span className="pc-box">
                          <b>Bachelor or Master&rsquo;s</b>
                          <small>At least a bachelor degree</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="qual"
                          value="phd"
                          checked={qual === 'phd'}
                          onChange={() => setQual('phd')}
                        />
                        <span className="pc-box">
                          <b>Doctorate</b>
                          <small>Australian or recognised overseas PhD</small>
                        </span>
                      </label>
                    </div>
                    <div className="pc-more">
                      <label className="pc-o pc-chk">
                        <input
                          type="checkbox"
                          name="prio"
                          checked={prio}
                          onChange={(e) => setPrio(e.target.checked)}
                        />
                        <span className="pc-box">
                          <b>
                            My occupation will meet the priority skills requirement <em>(new test only)</em>
                          </b>
                          <small>
                            A new 50-point item for occupations the Minister will specify. The list isn&rsquo;t
                            out yet. We count the higher of this or your qualification, not both.
                          </small>
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  {/* 6 Extras */}
                  <fieldset className="pc-step" hidden={step !== 6}>
                    <legend className="pc-q">Do any of these apply to you?</legend>
                    <p className="pc-help top">Tick all that apply. If none apply, just continue.</p>
                    <div className="pc-opts">
                      <label className="pc-o pc-chk">
                        <input
                          type="checkbox"
                          name="aus"
                          checked={aus}
                          onChange={(e) => setAus(e.target.checked)}
                        />
                        <span className="pc-box">
                          <b>Australian study</b>
                          <small>At least two academic years (92 weeks CRICOS) at an Australian institution</small>
                        </span>
                      </label>
                      <label className="pc-o pc-chk">
                        <input
                          type="checkbox"
                          name="reg"
                          checked={reg}
                          onChange={(e) => setReg(e.target.checked)}
                        />
                        <span className="pc-box">
                          <b>Study in regional Australia</b>
                          <small>
                            Studied at a regional campus while living in a designated regional area. From July
                            2027, for 190 and 491 only.
                          </small>
                        </span>
                      </label>
                      <label className="pc-o pc-chk">
                        <input
                          type="checkbox"
                          name="ccl"
                          checked={ccl}
                          onChange={(e) => setCcl(e.target.checked)}
                        />
                        <span className="pc-box">
                          <b>NAATI community language</b>
                          <small>A Credentialled Community Language (CCL) result</small>
                        </span>
                      </label>
                      <label className="pc-o pc-chk">
                        <input
                          type="checkbox"
                          name="py"
                          checked={py}
                          onChange={(e) => setPy(e.target.checked)}
                        />
                        <span className="pc-box">
                          <b>Professional Year</b>
                          <small>
                            A 44-week Professional Year in accounting, ICT or engineering. Removed from July 2027.
                          </small>
                        </span>
                      </label>
                      <label className="pc-o pc-chk">
                        <input
                          type="checkbox"
                          name="spec"
                          checked={spec}
                          onChange={(e) => setSpec(e.target.checked)}
                        />
                        <span className="pc-box">
                          <b>Specialist education</b>
                          <small>
                            An Australian Master&rsquo;s by research or PhD in a STEM field. Removed from July
                            2027.
                          </small>
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  {/* 7 Partner */}
                  <fieldset className="pc-step" hidden={step !== 7}>
                    <legend className="pc-q">Do you have a spouse or de facto partner?</legend>
                    <div className="pc-opts">
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="partner"
                          value="single"
                          checked={partner === 'single'}
                          onChange={() => {
                            setPartner('single');
                            setPartnerErr(false);
                          }}
                        />
                        <span className="pc-box">
                          <b>I&rsquo;m single</b>
                          <small>No spouse or de facto partner</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="partner"
                          value="citpr"
                          checked={partner === 'citpr'}
                          onChange={() => {
                            setPartner('citpr');
                            setPartnerErr(false);
                          }}
                        />
                        <span className="pc-box">
                          <b>My partner is an Australian citizen or PR</b>
                          <small>Australian citizen or permanent resident</small>
                        </span>
                      </label>
                      <label className="pc-o">
                        <input
                          type="radio"
                          name="partner"
                          value="incl"
                          checked={partner === 'incl'}
                          onChange={() => {
                            setPartner('incl');
                            setPartnerErr(false);
                          }}
                        />
                        <span className="pc-box">
                          <b>My partner is applying with me</b>
                          <small>Points depend on their age, English and skills</small>
                        </span>
                      </label>
                    </div>
                    <p className="pc-err" id="pc-partner-err" hidden={!partnerErr}>
                      Please choose one option.
                    </p>
                    <div className="pc-more" id="pc-psub" hidden={partner !== 'incl'}>
                      <p className="pc-q2">Will your partner be under 45 when you&rsquo;re invited?</p>
                      <div className="pc-opts c2 sm">
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="pu45"
                            value="yes"
                            checked={pu45 === 'yes'}
                            onChange={() => setPu45('yes')}
                          />
                          <span className="pc-box">
                            <b>Yes, under 45</b>
                          </span>
                        </label>
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="pu45"
                            value="no"
                            checked={pu45 === 'no'}
                            onChange={() => setPu45('no')}
                          />
                          <span className="pc-box">
                            <b>No, 45 or over</b>
                          </span>
                        </label>
                      </div>
                      <p className="pc-q2">Your partner&rsquo;s English</p>
                      <div className="pc-opts c2 sm">
                        {(['none', 'competent', 'proficient', 'superior'] as const).map((level) => (
                          <label key={level} className="pc-o">
                            <input
                              type="radio"
                              name="peng"
                              value={level}
                              checked={peng === level}
                              onChange={() => setPeng(level)}
                            />
                            <span className="pc-box">
                              <b>
                                {level === 'none'
                                  ? 'Below competent'
                                  : level.charAt(0).toUpperCase() + level.slice(1)}
                              </b>
                            </span>
                          </label>
                        ))}
                      </div>
                      <p className="pc-q2">
                        Your partner&rsquo;s highest qualification <span>(new test only)</span>
                      </p>
                      <div className="pc-opts c3 sm">
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="pqual"
                            value="below"
                            checked={pqual === 'below'}
                            onChange={() => setPqual('below')}
                          />
                          <span className="pc-box">
                            <b>Below bachelor</b>
                          </span>
                        </label>
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="pqual"
                            value="bach"
                            checked={pqual === 'bach'}
                            onChange={() => setPqual('bach')}
                          />
                          <span className="pc-box">
                            <b>Bachelor or Master&rsquo;s</b>
                          </span>
                        </label>
                        <label className="pc-o">
                          <input
                            type="radio"
                            name="pqual"
                            value="phd"
                            checked={pqual === 'phd'}
                            onChange={() => setPqual('phd')}
                          />
                          <span className="pc-box">
                            <b>Doctorate</b>
                          </span>
                        </label>
                      </div>
                      <label className="pc-o pc-chk">
                        <input
                          type="checkbox"
                          name="pskill"
                          checked={pskill}
                          onChange={(e) => setPskill(e.target.checked)}
                        />
                        <span className="pc-box">
                          <b>
                            My partner has a positive skills assessment <em>(current test only)</em>
                          </b>
                          <small>In an occupation on the same list as mine.</small>
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  {/* 8 Result */}
                  <div
                    className="pc-step pc-result"
                    hidden={step !== 8}
                    tabIndex={-1}
                    id="pc-result"
                    ref={resultRef}
                  >
                    <p className="pc-q">Your estimated points</p>
                    <p className="pc-help top" id="pc-res-visa">
                      For {VISA_LONG[visa]}, aged {parsedAge}.
                    </p>
                    <div className="pc-scores">
                      <div className="pc-score">
                        <p className="pc-score-l">
                          Current test<small>Applications before 1 July 2027</small>
                        </p>
                        <p className="pc-score-n" id="pc-res-c">
                          {scores.cTotal}
                        </p>
                        <p className={`pc-score-s ${resultStatus.cls}`} id="pc-res-cs">
                          {resultStatus.text}
                        </p>
                      </div>
                      <div className="pc-score is-new">
                        <p className="pc-score-l">
                          New test<small>Applications from 1 July 2027</small>
                        </p>
                        <p className="pc-score-n" id="pc-res-n">
                          {formatRange(scores.nMin, scores.nMax)}
                        </p>
                        <p className="pc-score-s">Pass mark not announced yet</p>
                      </div>
                    </div>
                    <p className="pc-diff" id="pc-diff">
                      {resultDiffText}
                    </p>
                    <table className="pc-table">
                      <thead>
                        <tr>
                          <th scope="col">Points for</th>
                          <th scope="col">Now</th>
                          <th scope="col">From July 2027</th>
                        </tr>
                      </thead>
                      <tbody id="pc-rows">
                        {breakdownRows.map((row) => (
                          <tr key={row.label} className={row.zero ? 'zero' : undefined}>
                            <td>{row.label}</td>
                            <td>{row.cur}</td>
                            <td>{row.nxt}</td>
                          </tr>
                        ))}
                        <tr className="total">
                          <td>Total</td>
                          <td>{scores.cTotal}</td>
                          <td>{formatRange(scores.nMin, scores.nMax)}</td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="pc-res-btns">
                      <Link className="pc-btn pc-btn-gold" href="/book-an-appointment">
                        Book a consultation
                      </Link>
                      <button
                        type="button"
                        className="pc-btn pc-btn-line"
                        id="pc-edit"
                        onClick={() => setStep(1)}
                      >
                        Change my answers
                      </button>
                      <button type="button" className="pc-link" id="pc-restart" onClick={handleRestart}>
                        Start again
                      </button>
                    </div>
                    <p className="pc-fine">
                      Indicative only. The new-test score is a preview based on the registered regulations. The
                      pass mark, state groups and priority skills occupations are still to be set, and reaching a
                      pass mark doesn&rsquo;t guarantee an invitation.
                    </p>
                  </div>
                </form>

                <div className="pc-foot" id="pc-foot" hidden={step === 8}>
                  <button
                    type="button"
                    className="pc-btn pc-btn-line"
                    id="pc-back"
                    hidden={step === 1}
                    onClick={handleBack}
                  >
                    Back
                  </button>
                  <button type="button" className="pc-btn pc-btn-gold" id="pc-next" onClick={handleNext}>
                    {step === 7 ? 'See my result' : 'Continue'}
                  </button>
                </div>
              </div>
            </div>

            <aside className="pc-board" id="pc-board" aria-label="Your live score" aria-live="polite">
              <p className="pc-bv">
                Scoring for <b id="pb-visa">{VISA_LABELS[visa]}</b>
              </p>
              <div className="pc-meter is-cur">
                <div className="pc-mt">
                  <p>
                    Current test<small>Applications before 1 July 2027</small>
                  </p>
                  <strong id="pb-c">{scores.cTotal}</strong>
                </div>
                <div className="pc-bar">
                  <span
                    className="pc-fill"
                    id="pb-cbar"
                    style={{ width: `${clamp((scores.cTotal / 200) * 100, 0, 100)}%` }}
                  />
                  <i className="pc-pass" aria-hidden="true" />
                </div>
                <p className={`pc-st ${scores.cTotal >= 65 ? 'ok' : 'bad'}`} id="pb-cs">
                  {scores.cTotal >= 65 ? 'Meets the 65-point pass mark' : `${65 - scores.cTotal} points short of 65`}
                </p>
              </div>
              <div className="pc-meter is-new">
                <div className="pc-mt">
                  <p>
                    New test<small>Applications from 1 July 2027</small>
                  </p>
                  <strong id="pb-n">
                    {scores.nMax > scores.nMin ? (
                      <>
                        {scores.nMin}
                        <small>&ndash;{scores.nMax}</small>
                      </>
                    ) : (
                      scores.nMin
                    )}
                  </strong>
                </div>
                <div className="pc-bar">
                  <span
                    className="pc-fill"
                    id="pb-nbar"
                    style={{ width: `${clamp((scores.nMin / 200) * 100, 0, 100)}%` }}
                  />
                  <span
                    className="pc-range"
                    id="pb-nrange"
                    style={{ width: `${clamp(((scores.nMax - scores.nMin) / 200) * 100, 0, 100)}%` }}
                  />
                  <i className="pc-pass" aria-hidden="true" />
                </div>
                <p className={`pc-st ${scores.nMin >= 65 ? 'info' : 'bad'}`} id="pb-ns">
                  {scores.nMin >= 65
                    ? 'Above 65. The new pass mark isn’t set yet.'
                    : `${65 - scores.nMin} below 65. The new pass mark isn’t set yet.`}
                </p>
              </div>
              <div className="pc-scale" aria-hidden="true">
                <span style={{ left: '0%' }}>0</span>
                <span className="is-pass" style={{ left: '32.5%' }}>
                  65 pass mark
                </span>
                <span style={{ left: '50%' }}>100</span>
                <span style={{ left: '75%' }}>150</span>
                <span style={{ left: '100%' }}>200</span>
              </div>
              <p className="pc-bdiff" id="pb-diff">
                {boardDiffText}
              </p>
              <p className="pc-bhint" id="pb-hint">
                {boardHint}
              </p>
              <button type="button" className="pc-bbtn" id="pb-go" onClick={handleBoardGo}>
                See full breakdown
              </button>
            </aside>
          </div>
        </div>
      </section>

      <PrContent />
    </div>
  );
}
