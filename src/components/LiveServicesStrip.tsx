import React from 'react';
import { Cross } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

const PRIMARY_ITEMS = [
  '24/7 Emergency & Pharmacy Service',
  '24 Hours Laboratory & All Health Checkups',
  'Fully Equipped Operation Theater · Minimal-Access Surgery',
  `OPD Hours: ${HOSPITAL_INFO.opdHours}`,
  'Dr. D. Venugopal, MBBS, MD (Pediatrics & General Practice)',
  'Dubai Building Opposite Line, Dammaiguda, Hyderabad - 500083',
  `Helpline: ${HOSPITAL_INFO.emergencyPhone}`,
];

const SECONDARY_ITEMS = [
  'Laparoscopic Surgery & Hernia, Hydrocele, Piles, Fissure',
  'Kidney Stone Operations & Laser Prostate Surgery',
  'Cardiology & 2D Echo / TMT',
  'Male & Female Infertility Evaluation',
  'Back Epidural Steroid, Knee Injections & Frozen Shoulder Care',
  'Abdominal Hysterectomy & Limb Abscess',
  'Cashless Support: Bajaj Allianz, Aditya Birla, Chola MS, Go Digit',
];

export function LiveServicesStrip() {
  return (
    <section
      aria-label="Hospital services and hours"
      className="relative z-10 overflow-hidden border-y border-[#CBD5E1] marquee-pause-hover"
    >
      {/* Top Deep Navy & Mint Continuous Track */}
      <div className="bg-[#0A2540] text-white py-3 overflow-hidden">
        <div className="flex w-max animate-clinical-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 shrink-0">
              {PRIMARY_ITEMS.map((item) => (
                <div
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-3 text-sm font-semibold tracking-wide whitespace-nowrap"
                >
                  <Cross className="w-3.5 h-3.5 text-[#5EEAD4] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Mint & Ice-Blue Reverse Continuous Track */}
      <div className="bg-[#DCFCE7]/85 text-[#0A2540] py-2.5 overflow-hidden border-t border-[#BAE6FD]">
        <div className="flex w-max animate-clinical-marquee-reverse">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 shrink-0">
              {SECONDARY_ITEMS.map((item) => (
                <div
                  key={`${dup}-${item}`}
                  className="inline-flex items-center gap-3 text-sm font-medium whitespace-nowrap"
                >
                  <span className="w-2 h-2 rounded-xs bg-[#0066CC] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
