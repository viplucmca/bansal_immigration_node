export type EnglishLevel = 'competent' | 'proficient' | 'superior';
export type EducationLevel = 'none' | 'diploma' | 'bachelor' | 'master' | 'phd';
export type OverseasExp = 'none' | '3-4' | '5-7' | '8-plus';
export type AusExp = 'none' | '1-2' | '3-4' | '5-7' | '8-plus';
export type PartnerStatus = 'single' | 'citizen-pr' | 'partner';
export type PartnerEducation = 'none' | 'bachelor' | 'doctorate';
export type PartnerEnglish = 'none' | 'competent' | 'proficient' | 'superior';
export type SkillLevel = '1' | '2' | 'other';
export type VisaStream = '189' | '190' | '491';
export type NominationGroup = 'unknown' | '1' | '2' | '3' | '4' | '5';

export type PointsInput = {
  age: number | '';
  english: EnglishLevel;
  education: EducationLevel;
  overseasExp: OverseasExp;
  ausExp: AusExp;
  skillLevel: SkillLevel;
  has24Months: boolean;
  prioritySkills: boolean;
  ausStudy: boolean;
  specialistEdu: boolean;
  communityLang: boolean;
  profYear: boolean;
  regionalStudy: boolean;
  partnerStatus: PartnerStatus;
  partnerUnder45: boolean;
  partnerSkillsAssessment: boolean;
  partnerEducation: PartnerEducation;
  partnerEnglish: PartnerEnglish;
  visaStream: VisaStream;
  nominationGroup: NominationGroup;
};

export type ScoreBreakdown = {
  age: number;
  english: number;
  education: number;
  employment: number;
  study: number;
  partner: number;
  nomination: number | null;
  base: number;
  total: number | null;
  totalMin: number;
  totalMax: number;
};

const GROUP_POINTS: Record<Exclude<NominationGroup, 'unknown'>, number> = {
  '1': 5,
  '2': 10,
  '3': 15,
  '4': 20,
  '5': 25,
};

function ageNumber(age: number | ''): number {
  return typeof age === 'number' && Number.isFinite(age) ? age : 0;
}

export function currentAgePoints(age: number | ''): number {
  const n = ageNumber(age);
  if (n < 18 || n >= 45) return 0;
  if (n <= 24) return 25;
  if (n <= 32) return 30;
  if (n <= 39) return 25;
  return 15;
}

export function futureAgePoints(age: number | ''): number {
  const n = ageNumber(age);
  if (n >= 18 && n <= 20) return 35;
  if (n >= 21 && n <= 29) return 40;
  if (n >= 30 && n <= 33) return 32;
  if (n >= 34 && n <= 36) return 24;
  if (n >= 37 && n <= 39) return 16;
  if (n >= 40 && n <= 41) return 8;
  if (n >= 42 && n <= 43) return 4;
  return 0;
}

export function currentEnglishPoints(level: EnglishLevel): number {
  if (level === 'superior') return 20;
  if (level === 'proficient') return 10;
  return 0;
}

export function futureEnglishPoints(level: EnglishLevel): number {
  if (level === 'superior') return 40;
  if (level === 'proficient') return 20;
  return 0;
}

export function currentEducationPoints(level: EducationLevel): number {
  if (level === 'phd') return 20;
  if (level === 'bachelor' || level === 'master') return 15;
  if (level === 'diploma') return 10;
  return 0;
}

export function futureEducationPoints(level: EducationLevel, prioritySkills: boolean): number {
  const education =
    level === 'phd' ? 50 : level === 'bachelor' || level === 'master' ? 20 : level === 'diploma' ? 10 : 0;
  return Math.max(education, prioritySkills ? 50 : 0);
}

function overseasPoints(key: OverseasExp): number {
  if (key === '8-plus') return 15;
  if (key === '5-7') return 10;
  if (key === '3-4') return 5;
  return 0;
}

function ausPoints(key: AusExp): number {
  if (key === '8-plus') return 20;
  if (key === '5-7') return 15;
  if (key === '3-4') return 10;
  if (key === '1-2') return 5;
  return 0;
}

export function currentEmploymentPoints(overseas: OverseasExp, aus: AusExp): number {
  return Math.min(20, overseasPoints(overseas) + ausPoints(aus));
}

export function futureEmploymentPoints(has24Months: boolean, skillLevel: SkillLevel): number {
  if (!has24Months) return 0;
  if (skillLevel === '1') return 20;
  if (skillLevel === '2') return 10;
  return 0;
}

export function currentStudyPoints(input: Pick<PointsInput, 'ausStudy' | 'specialistEdu' | 'communityLang' | 'profYear' | 'regionalStudy'>): number {
  return (
    (input.ausStudy ? 5 : 0) +
    (input.specialistEdu ? 10 : 0) +
    (input.communityLang ? 5 : 0) +
    (input.profYear ? 5 : 0) +
    (input.regionalStudy ? 5 : 0)
  );
}

export function futureStudyPoints(
  input: Pick<PointsInput, 'ausStudy' | 'communityLang' | 'regionalStudy' | 'visaStream'>,
): number {
  const regional = input.regionalStudy && (input.visaStream === '190' || input.visaStream === '491') ? 5 : 0;
  return (input.ausStudy ? 5 : 0) + (input.communityLang ? 5 : 0) + regional;
}

function englishAtLeastCompetent(level: PartnerEnglish): boolean {
  return level === 'competent' || level === 'proficient' || level === 'superior';
}

export function currentPartnerPoints(input: Pick<PointsInput, 'partnerStatus' | 'partnerUnder45' | 'partnerSkillsAssessment' | 'partnerEnglish'>): number {
  if (input.partnerStatus === 'single' || input.partnerStatus === 'citizen-pr') return 10;
  if (input.partnerUnder45 && input.partnerSkillsAssessment && englishAtLeastCompetent(input.partnerEnglish)) return 10;
  if (englishAtLeastCompetent(input.partnerEnglish)) return 5;
  return 0;
}

export function futurePartnerPoints(
  input: Pick<PointsInput, 'partnerStatus' | 'partnerUnder45' | 'partnerEducation' | 'partnerEnglish'>,
): number {
  if (input.partnerStatus === 'single' || input.partnerStatus === 'citizen-pr') return 20;
  if (!input.partnerUnder45) return 0;

  const doctorate = input.partnerEducation === 'doctorate';
  const bachelor = doctorate || input.partnerEducation === 'bachelor';

  if (doctorate && input.partnerEnglish === 'superior') return 20;
  if (doctorate && input.partnerEnglish === 'proficient') return 15;
  if (doctorate) return 10;
  if (bachelor && input.partnerEnglish === 'superior') return 15;
  if (bachelor && input.partnerEnglish === 'proficient') return 10;
  if (bachelor) return 5;
  if (input.partnerEnglish === 'superior') return 10;
  if (input.partnerEnglish === 'proficient') return 5;
  return 0;
}

export function currentNominationPoints(visa: VisaStream): number {
  if (visa === '190') return 5;
  if (visa === '491') return 15;
  return 0;
}

export function futureNominationPoints(visa: VisaStream, group: NominationGroup): number | null {
  if (visa === '189') return 0;
  if (group === 'unknown') return null;
  return GROUP_POINTS[group];
}

function withNomination(base: number, nomination: number | null): Pick<ScoreBreakdown, 'nomination' | 'base' | 'total' | 'totalMin' | 'totalMax'> {
  if (nomination === null) {
    return { nomination, base, total: null, totalMin: base + 5, totalMax: base + 25 };
  }
  return { nomination, base, total: base + nomination, totalMin: base + nomination, totalMax: base + nomination };
}

export function scoreCurrent(input: PointsInput): ScoreBreakdown {
  const age = currentAgePoints(input.age);
  const english = currentEnglishPoints(input.english);
  const education = currentEducationPoints(input.education);
  const employment = currentEmploymentPoints(input.overseasExp, input.ausExp);
  const study = currentStudyPoints(input);
  const partner = currentPartnerPoints(input);
  const nomination = currentNominationPoints(input.visaStream);
  const base = age + english + education + employment + study + partner;
  return { age, english, education, employment, study, partner, ...withNomination(base, nomination) };
}

export function scoreFuture(input: PointsInput): ScoreBreakdown {
  const age = futureAgePoints(input.age);
  const english = futureEnglishPoints(input.english);
  const education = futureEducationPoints(input.education, input.prioritySkills);
  const employment = futureEmploymentPoints(input.has24Months, input.skillLevel);
  const study = futureStudyPoints(input);
  const partner = futurePartnerPoints(input);
  const nomination = futureNominationPoints(input.visaStream, input.nominationGroup);
  const base = age + english + education + employment + study + partner;
  return { age, english, education, employment, study, partner, ...withNomination(base, nomination) };
}

export function formatScore(total: number | null, min: number, max: number): string {
  if (total === null) return `${min}–${max}`;
  return String(total);
}

export function nominationLabel(points: number | null): string {
  if (points === null) return '5–25 pts';
  return `${points} pts`;
}
