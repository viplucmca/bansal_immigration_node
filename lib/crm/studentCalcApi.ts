const ANNUAL_LIVING_COST = 29710;
const PARTNER_ANNUAL_COST = 10394;
const CHILD_ANNUAL_COST = 4449;
const SCHOOL_FEES_PER_CHILD = 13502;
const INCOME_WITHOUT_DEPENDANTS = 87856;
const INCOME_WITH_DEPENDANTS = 102500;

const IMPORTANT_NOTES = [
  'Living costs: 12 months maximum (or pro-rata if course is shorter)',
  'Tuition fees: Up to 12 months or remainder of course (whichever is less)',
  'OSHC: Mandatory for entire visa duration but NOT included in financial capacity calculation (typically prepaid separately)',
  'Buffer: Consider adding 10-20% extra for unexpected expenses',
  'Travel: Return airfare for all applicants and dependents',
  'School fees: AUD $13,502/year per school-age child (may be waived for some government schools)',
  'Alternative option: Instead of showing funds, you can use income evidence (parent/spouse/de facto): AUD $87,856 (no dependants) or AUD $102,500 (with dependants)',
];

const REFERENCE = 'Based on Migration Instrument LIN 19/198 (Updated May 2024)';

export type StudentCalcResultInput = {
  course_duration: number;
  annual_tuition_fee: number;
  partner_spouse: number;
  dependent_children: number;
  school_age_children: number;
  travel_expenses: number;
};

function buildCourseDurationOptions() {
  const options: { label: string; id: number }[] = [];
  for (let month = 1; month <= 11; month++) {
    options.push({
      label: month === 1 ? '1 month' : `${month} months`,
      id: month,
    });
  }
  for (let year = 1; year <= 25; year++) {
    options.push({
      label: year === 1 ? '1 year' : `${year} years`,
      id: 11 + year,
    });
  }
  return options;
}

export const STUDENT_CALC_LISTS = {
  course_duration: buildCourseDurationOptions(),
  partner_spouse_options: [
    { label: 'No partner', value: 0 },
    { label: '1 partner (AUD $10,394/year)', value: 1 },
  ],
  dependent_children_options: [
    { label: 'No children', value: 0 },
    { label: '1 child (AUD $4,449/year living cost)', value: 1 },
    { label: '2 children', value: 2 },
    { label: '3 children', value: 3 },
    { label: '4 children', value: 4 },
    { label: '5+ children', value: 5 },
  ],
  school_age_children_options: [
    { label: 'No school-age children', value: 0 },
    { label: '1 child (AUD $13,502/year)', value: 1 },
    { label: '2 children', value: 2 },
    { label: '3 children', value: 3 },
    { label: '4 children', value: 4 },
    { label: '5+ children', value: 5 },
  ],
  fixed_rates: {
    annual_living_cost_primary_student: ANNUAL_LIVING_COST,
    partner_annual_cost: PARTNER_ANNUAL_COST,
    child_annual_living_cost: CHILD_ANNUAL_COST,
    school_fees_per_child_per_year: SCHOOL_FEES_PER_CHILD,
  },
  income_evidence_requirements: {
    without_dependants: INCOME_WITHOUT_DEPENDANTS,
    with_dependants: INCOME_WITH_DEPENDANTS,
    note: 'Income must be from official government documentation of your parent/spouse/de facto partner',
  },
  important_notes: IMPORTANT_NOTES,
  reference: REFERENCE,
};

function fieldLabel(field: string): string {
  return field.replace(/_/g, ' ');
}

function isMissing(value: unknown): boolean {
  return value === undefined || value === null || value === '';
}

function parseInteger(value: unknown): number | null {
  if (typeof value === 'number' && Number.isInteger(value)) return value;
  if (typeof value === 'string' && /^-?(0|[1-9]\d*)$/.test(value.trim())) return Number(value.trim());
  return null;
}

function parseNumeric(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value.trim()))) {
    return Number(value.trim());
  }
  return null;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function studentCalculatorPresetIdToYears(presetId: number): number {
  if (presetId <= 11) return presetId / 12;
  return presetId - 11;
}

function laravelInvalidMessage(errors: Record<string, string[]>): string {
  const messages = Object.values(errors).flat();
  if (messages.length <= 1) return messages[0] ?? 'The given data was invalid.';
  const extra = messages.length - 1;
  return `${messages[0]} (and ${extra} more error${extra === 1 ? '' : 's'})`;
}

export function validateStudentCalcResult(body: Record<string, unknown>):
  | { ok: true; values: StudentCalcResultInput }
  | { ok: false; message: string; errors: Record<string, string[]> } {
  const errors: Record<string, string[]> = {};
  const values = {} as StudentCalcResultInput;

  const courseDurationRaw = body.course_duration;
  if (isMissing(courseDurationRaw)) {
    errors.course_duration = [`The ${fieldLabel('course_duration')} field is required.`];
  } else {
    const parsed = parseInteger(courseDurationRaw);
    if (parsed === null) {
      errors.course_duration = [`The ${fieldLabel('course_duration')} field must be an integer.`];
    } else if (parsed < 1) {
      errors.course_duration = [`The ${fieldLabel('course_duration')} field must be at least 1.`];
    } else if (parsed > 36) {
      errors.course_duration = [`The ${fieldLabel('course_duration')} field must not be greater than 36.`];
    } else {
      values.course_duration = parsed;
    }
  }

  const tuitionRaw = body.annual_tuition_fee;
  if (isMissing(tuitionRaw)) {
    errors.annual_tuition_fee = [`The ${fieldLabel('annual_tuition_fee')} field is required.`];
  } else {
    const parsed = parseNumeric(tuitionRaw);
    if (parsed === null) {
      errors.annual_tuition_fee = [`The ${fieldLabel('annual_tuition_fee')} field must be a number.`];
    } else if (parsed < 0) {
      errors.annual_tuition_fee = [`The ${fieldLabel('annual_tuition_fee')} field must be at least 0.`];
    } else {
      values.annual_tuition_fee = parsed;
    }
  }

  const partnerRaw = body.partner_spouse;
  if (isMissing(partnerRaw)) {
    errors.partner_spouse = [`The ${fieldLabel('partner_spouse')} field is required.`];
  } else {
    const parsed = parseInteger(partnerRaw);
    if (parsed === null) {
      errors.partner_spouse = [`The ${fieldLabel('partner_spouse')} field must be an integer.`];
    } else if (parsed !== 0 && parsed !== 1) {
      errors.partner_spouse = [`The selected ${fieldLabel('partner_spouse')} is invalid.`];
    } else {
      values.partner_spouse = parsed;
    }
  }

  for (const field of ['dependent_children', 'school_age_children'] as const) {
    const raw = body[field];
    if (isMissing(raw)) {
      errors[field] = [`The ${fieldLabel(field)} field is required.`];
      continue;
    }
    const parsed = parseInteger(raw);
    if (parsed === null) {
      errors[field] = [`The ${fieldLabel(field)} field must be an integer.`];
      continue;
    }
    if (parsed < 0) {
      errors[field] = [`The ${fieldLabel(field)} field must be at least 0.`];
      continue;
    }
    values[field] = parsed;
  }

  const travelRaw = body.travel_expenses;
  if (isMissing(travelRaw)) {
    errors.travel_expenses = [`The ${fieldLabel('travel_expenses')} field is required.`];
  } else {
    const parsed = parseNumeric(travelRaw);
    if (parsed === null) {
      errors.travel_expenses = [`The ${fieldLabel('travel_expenses')} field must be a number.`];
    } else if (parsed < 0) {
      errors.travel_expenses = [`The ${fieldLabel('travel_expenses')} field must be at least 0.`];
    } else {
      values.travel_expenses = parsed;
    }
  }

  if (Object.keys(errors).length) {
    return { ok: false, message: laravelInvalidMessage(errors), errors };
  }
  return { ok: true, values };
}

export function calculateStudentCalcResult(values: StudentCalcResultInput) {
  const courseDurationPresetId = values.course_duration;
  const durationYears = studentCalculatorPresetIdToYears(courseDurationPresetId);
  const monthsForCalculation = Math.min(12, durationYears * 12);
  const monthsDecimal = monthsForCalculation / 12;

  const tuitionFees = Math.min(
    values.annual_tuition_fee * monthsDecimal,
    values.annual_tuition_fee * durationYears
  );
  const primaryStudentLiving = ANNUAL_LIVING_COST * monthsDecimal;
  const partnerLiving = values.partner_spouse > 0 ? PARTNER_ANNUAL_COST * monthsDecimal : 0;
  const childrenLiving = values.dependent_children * CHILD_ANNUAL_COST * monthsDecimal;
  const additionalAccommodation = 0;
  const totalLivingExpenses = primaryStudentLiving + partnerLiving + childrenLiving;
  const schoolFees = values.school_age_children * SCHOOL_FEES_PER_CHILD * monthsDecimal;
  const totalFinancialCapacity = tuitionFees + totalLivingExpenses + schoolFees + values.travel_expenses;
  const hasDependants = values.partner_spouse > 0 || values.dependent_children > 0;
  const incomeEvidenceRequired = hasDependants ? INCOME_WITH_DEPENDANTS : INCOME_WITHOUT_DEPENDANTS;

  return {
    success: true,
    data: {
      calculation_period_months: monthsForCalculation,
      course_duration_preset_id: courseDurationPresetId,
      course_duration_years: durationYears,
      breakdown: {
        tuition_fees: {
          label: 'Total Tuition Fees',
          amount: round2(tuitionFees),
          note: 'Up to 12 months or remainder of course (whichever is less)',
        },
        living_expenses: {
          label: 'Living Expenses',
          amount: round2(totalLivingExpenses),
          breakdown: {
            primary_student: round2(primaryStudentLiving),
            partner: round2(partnerLiving),
            children: round2(childrenLiving),
            additional_accommodation: round2(additionalAccommodation),
          },
          note: '12 months maximum (or pro-rata if course is shorter)',
        },
        school_fees: {
          label: 'School Fees',
          amount: round2(schoolFees),
          note: 'AUD $13,502/year per school-age child (may be waived for some government schools)',
        },
        travel_expenses: {
          label: 'Travel Expenses',
          amount: round2(values.travel_expenses),
          note: 'Return airfare for all applicants and dependents',
        },
      },
      total_financial_capacity_required: round2(totalFinancialCapacity),
      oshc: {
        label: 'Overseas Student Health Cover (OSHC)',
        annual_cost: 0,
        total_cost: 0,
        note: 'Mandatory for entire visa duration but NOT included in financial capacity calculation (typically prepaid separately). This endpoint does not accept OSHC premiums; arrange cover directly with insurers.',
        coverage_type: null,
      },
      income_evidence_alternative: {
        has_dependants: hasDependants,
        required_annual_income: incomeEvidenceRequired,
        note: 'Instead of showing funds, you can provide evidence that your parent/spouse/de facto partner earned sufficient income in the 12 months before application. Income must be from official government documentation.',
      },
      important_notes: IMPORTANT_NOTES,
      reference: REFERENCE,
    },
  };
}
