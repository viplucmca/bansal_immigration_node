import { Metadata } from 'next';
import StudentVisaFinancialCalculatorClient from '@/components/tools/StudentVisaFinancialCalculatorClient';
import { StudentContent } from './content';

export const metadata: Metadata = {
  title: 'Student Visa Funds Calculator (Subclass 500)',
  description:
    'Estimate the funds you may need to show for an Australian student visa (Subclass 500): tuition, living costs, family and travel. Free calculator.',
  keywords: [
    'student visa financial requirements Australia',
    'subclass 500 funds required',
    'student visa living cost Australia',
    'how much money for Australian student visa',
    'student visa financial capacity',
    'student visa calculator',
  ],
  alternates: {
    canonical: 'https://www.bansalimmigration.com.au/study-australia/student-visa-financial-calculator',
  },
};

export default function StudentVisaCalculatorPage() {
  return <StudentVisaFinancialCalculatorClient content={<StudentContent />} />;
}