import React from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export function Footer() {
  return (
    <footer className="relative z-10 bg-[#06182B] text-[#E2E8F0] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-28 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-white"
            >
              <svg aria-hidden="true" className="w-7 h-7 shrink-0" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="7" fill="#0066CC" />
                <path d="M19 0H28V9L19 0Z" fill="#10B981" />
                <path
                  d="M14 7V21M7 14H21"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>{HOSPITAL_INFO.name}</span>
            </a>

            <p className="text-base text-[#CBD5E1] max-w-sm leading-relaxed">
              Multi-specialty medical center on Dammaiguda Road, Hyderabad offering 24/7 emergency
              care, round-the-clock pharmacy, and outpatient specialist consultations.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-base">
            <h3 className="font-display font-semibold text-white">Navigation</h3>
            <ul className="space-y-2 text-[#CBD5E1]">
              <li>
                <a href="#care-guide" className="hover:text-[#5EEAD4] transition-colors">
                  Care Guide
                </a>
              </li>
              <li>
                <a href="#specialties" className="hover:text-[#5EEAD4] transition-colors">
                  Clinical Specialties
                </a>
              </li>
              <li>
                <a href="#doctors" className="hover:text-[#5EEAD4] transition-colors">
                  Consulting Physician
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-[#5EEAD4] transition-colors">
                  24/7 Emergency &amp; Pharmacy
                </a>
              </li>
              <li>
                <a href="#insurance" className="hover:text-[#5EEAD4] transition-colors">
                  Cashless Insurance
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#5EEAD4] transition-colors">
                  Common Questions (FAQ)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-base">
            <h3 className="font-display font-semibold text-white">Visit &amp; Contact</h3>
            <div className="flex items-start gap-2.5 text-[#CBD5E1]">
              <MapPin className="w-4 h-4 text-[#5EEAD4] shrink-0 mt-1" />
              <p className="leading-relaxed">
                {HOSPITAL_INFO.addressLine1}, {HOSPITAL_INFO.addressLine2},{' '}
                {HOSPITAL_INFO.cityPin}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#5EEAD4] shrink-0" />
              <a
                href={HOSPITAL_INFO.emergencyPhoneHref}
                className="font-semibold text-white hover:text-[#5EEAD4] tabular-nums transition-colors"
              >
                {HOSPITAL_INFO.emergencyPhone}
              </a>
            </div>
            <a
              href={HOSPITAL_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5EEAD4] hover:text-white transition-colors"
            >
              <span>Open Hospital Pin on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#CBD5E1]">
          <p>© {new Date().getFullYear()} {HOSPITAL_INFO.name}. All rights reserved.</p>
          <p className="tabular-nums">24/7 Emergency &amp; Pharmacy · OPD {HOSPITAL_INFO.opdHours}</p>
        </div>
      </div>
    </footer>
  );
}
