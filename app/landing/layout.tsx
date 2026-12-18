import './landing.css';
import { LandingBodyClass } from '@/components/landing/LandingBodyClass';

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LandingBodyClass />
      {children}
    </>
  );
}