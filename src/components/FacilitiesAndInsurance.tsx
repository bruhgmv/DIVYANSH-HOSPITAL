import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Search, ShieldCheck } from 'lucide-react';
import {
  FACILITIES,
  HOSPITAL_INFO,
  INSURANCE_PARTNERS,
  VERIFIED_FACILITY_GROUPS,
} from '../data/hospitalData';
import { ResilientImage, SETTLE_EASE, ScrollParallaxLayer } from './MotionPrimitives';

export function FacilitiesAndInsurance() {
  const [insurerQuery, setInsurerQuery] = useState('');

  const filteredInsurers = useMemo(() => {
    const q = insurerQuery.trim().toLowerCase();
    if (!q) return INSURANCE_PARTNERS;
    return INSURANCE_PARTNERS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) || item.type.toLowerCase().includes(q)
    );
  }, [insurerQuery]);

  const primaryFacility = FACILITIES[0];
  const supportingFacilities = FACILITIES.slice(1);

  return (
    <>
      {/* Deep Ocean Navy Clinical Infrastructure Showcase */}
      <section id="facilities" className="relative z-10 overflow-hidden py-12 sm:py-16 lg:py-24 bg-[#0A2540] text-white">
        {/* Low-opacity animated Blue & Mint lines inside dark showcase */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          fill="none"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -left-[8%] w-[116%] h-56 opacity-[0.14]"
          preserveAspectRatio="none"
          animate={{ x: [-30, 30, -30] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M0 110 C 260 30, 520 190, 780 110 C 1040 30, 1260 180, 1440 110"
            stroke="#5EEAD4"
            strokeWidth="2"
          />
          <path
            d="M0 140 C 260 200, 540 50, 820 130 C 1080 200, 1280 60, 1440 130"
            stroke="#0066CC"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
        </motion.svg>

        <ScrollParallaxLayer className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6" offsetY={20}>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: SETTLE_EASE }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
          >
            <div className="max-w-2xl">
              <h2
                className="font-display font-bold text-white tracking-[-0.025em] leading-[1.15] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.55rem)' }}
              >
                24-hour emergency, pharmacy, and outpatient care.
              </h2>
            </div>

            <motion.a
              href={HOSPITAL_INFO.emergencyPhoneHref}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-5 py-3 min-h-[44px] rounded-xl bg-[#13385C] border border-white/20 hover:border-[#5EEAD4] text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>Hospital Contact:</span>
              <span className="font-mono text-[#5EEAD4] tabular-nums">
                {HOSPITAL_INFO.emergencyPhone}
              </span>
            </motion.a>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, ease: SETTLE_EASE }}
              whileHover={{ y: -3 }}
              className="p-6 sm:p-8 rounded-2xl bg-[#102F4F]/95 border border-[#2DD4BF]/35 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 flex-1">
                <div className="w-full max-w-[240px] mx-auto sm:mx-0 sm:w-44 md:w-48 aspect-[432/508] rounded-xl overflow-hidden border border-white/20 bg-[#06182B] shrink-0">
                  <ResilientImage
                    src="/assets/aistudio/image_88e0b377.png"
                    alt="Multi-story Diyvyansh Hospital building exterior near Dubai Building Opposite Line, Dammaiguda, Hyderabad"
                    fallbackTitle="Diyvyansh Hospital"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="max-w-xl">
                  <p className="text-sm font-semibold text-[#5EEAD4] mb-2">
                    {primaryFacility.highlight}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white mb-2.5">
                    {primaryFacility.title}
                  </h3>
                  <p className="text-base text-[#E2E8F0] leading-relaxed">
                    {primaryFacility.detail}
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <motion.a
                  href={HOSPITAL_INFO.emergencyPhoneHref}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full lg:w-auto inline-flex items-center justify-center px-5 py-3 min-h-[46px] rounded-xl bg-[#10B981] hover:bg-[#0D9488] text-[#06182B] hover:text-white font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  Call 24/7 Helpline
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, delay: 0.08, ease: SETTLE_EASE }}
              className="rounded-2xl bg-[#102F4F]/95 border border-white/15 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15"
            >
              {supportingFacilities.map((facility, idx) => (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: SETTLE_EASE }}
                  whileHover={{ y: -2 }}
                  className="p-6 sm:p-7 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#5EEAD4] mb-2">
                      {facility.highlight}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-white mb-2.5">
                      {facility.title}
                    </h3>
                    <p className="text-base text-[#CBD5E1] leading-relaxed">
                      {facility.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Verified Clinical Procedures & Facility Directory */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, delay: 0.12, ease: SETTLE_EASE }}
              className="rounded-2xl bg-[#102F4F]/95 border border-white/15 p-6 sm:p-8"
            >
              <div className="mb-6">
                <p className="text-sm font-semibold text-[#5EEAD4] mb-1">
                  Available On Site
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Minimal-Access Surgeries, Diagnostics &amp; Pain Care
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {VERIFIED_FACILITY_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-xl bg-[#0A2540]/80 border border-white/10 p-5"
                  >
                    <h4 className="font-display text-base font-bold text-[#5EEAD4] mb-3">
                      {group.title}
                    </h4>
                    <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#E2E8F0]">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </ScrollParallaxLayer>
      </section>

      {/* Verified Cashless Insurance Support */}
      <section id="insurance" className="py-12 sm:py-16 lg:py-24 bg-transparent">
        <ScrollParallaxLayer className="max-w-[1200px] mx-auto px-4 sm:px-6" offsetY={20}>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: SETTLE_EASE }}
            whileHover={{ y: -2 }}
            className="bg-white/95 border border-[#E2E8F0] rounded-2xl p-5 sm:p-10 shadow-[0_8px_24px_rgba(10,37,64,0.04)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <h2
                  className="font-display font-bold text-[#0A2540] tracking-[-0.025em] leading-[1.15] text-balance mb-4 flex items-start gap-3"
                  style={{ fontSize: 'clamp(1.65rem, 2.7vw, 2.25rem)' }}
                >
                  <ShieldCheck className="w-7 h-7 text-[#0F766E] shrink-0 mt-1" />
                  <span>Cashless hospitalization support.</span>
                </h2>
                <p className="text-base text-[#334155] leading-relaxed">
                  Diyvyansh Hospital supports cashless hospitalization in coordination with major
                  general insurance providers. Contact our reception desk on{' '}
                  <a
                    href={HOSPITAL_INFO.emergencyPhoneHref}
                    className="font-semibold text-[#0066CC] tabular-nums hover:underline"
                  >
                    {HOSPITAL_INFO.emergencyPhone}
                  </a>{' '}
                  to confirm policy eligibility prior to admission.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="mb-5 relative">
                  <label htmlFor="insurer-search" className="sr-only">
                    Search insurance partner
                  </label>
                  <Search
                    aria-hidden="true"
                    className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2"
                  />
                  <input
                    id="insurer-search"
                    type="text"
                    value={insurerQuery}
                    onChange={(e) => setInsurerQuery(e.target.value)}
                    placeholder="Search insurer (Bajaj, Aditya Birla, Chola MS...)"
                    className="w-full pl-10 pr-4 py-3 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] placeholder:text-[#475569] focus:outline-none focus:border-[#0066CC] focus:bg-white transition-colors"
                  />
                </div>

                {filteredInsurers.length === 0 ? (
                  <div className="py-5 border-t border-[#E2E8F0] text-base text-[#0A2540]">
                    <p className="font-semibold mb-1">Insurer not listed in quick search</p>
                    <p className="text-[#334155]">
                      Call{' '}
                      <a
                        href={HOSPITAL_INFO.emergencyPhoneHref}
                        className="font-semibold text-[#0066CC] underline"
                      >
                        {HOSPITAL_INFO.emergencyPhone}
                      </a>{' '}
                      to confirm cashless or reimbursement support for your specific policy.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0]">
                    {filteredInsurers.map((insurer) => (
                      <div key={insurer.name} className="py-4 flex items-start gap-3">
                        <Check className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                        <div>
                          <p className="text-base font-semibold text-[#0A2540]">
                            {insurer.name}
                          </p>
                          <p className="text-sm text-[#475569] mt-0.5">{insurer.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </ScrollParallaxLayer>
      </section>
    </>
  );
}
