'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Award } from 'lucide-react';

export default function LandingHeader() {
  return (
    <header className="bg-white header-shadow sticky top-0 z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 md:py-4">
          <Link href="/" className="shrink-0" aria-label="Bansal Immigration Consultants home">
            <Image
              src="/img/logo/logo_transparent.png"
              alt="Bansal Immigration Consultants"
              width={196}
              height={70}
              priority
              className="header-logo h-14 sm:h-16 w-auto object-contain"
            />
          </Link>

          <div className="hidden md:flex flex-col items-end text-right max-w-xs">
            <div className="flex items-center gap-2">
              <Award className="text-yellow-500 h-5 w-5 shrink-0" aria-hidden />
              <span className="text-sm font-semibold text-sg-navy">MARA Registered</span>
            </div>
            <p className="text-xs text-sg-medium-gray font-medium">10+ Years Experience | 1000+ Successful Cases</p>
          </div>

          <div className="flex items-center gap-2">
            <a href="#book-consultation" className="btn-primary px-6 py-2 rounded-lg text-sm font-semibold">
              <span className="hidden sm:inline">Book Consultation</span>
              <span className="sm:hidden">Book Now</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}