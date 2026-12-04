import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import { HOSPITAL_INFO, SYMPTOM_GUIDES } from '../data/hospitalData';
import { SETTLE_EASE, ScrollParallaxLayer } from './MotionPrimitives';

interface SymptomTriageSectionProps {
  onBookRecommendation: (departmentName: string) => void;
}

export function SymptomTriageSection({ onBookRecommendation }: SymptomTriageSectionProps) {
  const [selectedId, setSelectedId] = useState(SYMPTOM_GUIDES[0].id);
  const detailCardRef = useRef<HTMLDivElement>(null);
  const activeGuide = SYMPTOM_GUIDES.find((g) => g.id === selectedId) || SYMPTOM_GUIDES[0];

  const handleSelectConcern = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 1024) {
      window.setTimeout(() => {
        detailCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  };

  return (
    <section
      id="care-guide"
      aria-labelledby="triage-heading"
      className="py-12 sm:py-16 lg:py-24 bg-transparent border-y border-[#E2E8F0]/80"
    >
      <ScrollParallaxLayer className="max-w-[1200px] mx-auto px-4 sm:px-6" offsetY={20}>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SETTLE_EASE }}
          className="max-w-2xl mb-10"
        >
          <h2
            id="triage-heading"
            className="font-display font-bold text-[#0A2540] tracking-[-0.025em] leading-[1.15] text-balance mb-3"
            style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.55rem)' }}
          >
            Find the right department for your visit.
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            Select your primary concern to see the matching department at Diyvyansh Hospital.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            role="radiogroup"
            aria-label="Select a health concern"
            className="lg:col-span-5 divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-2xl overflow-hidden bg-white/95"
          >
            {SYMPTOM_GUIDES.map((item, idx) => {
              const isSelected = item.id === selectedId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: SETTLE_EASE }}
                  whileHover={{ x: 3 }}
                  onClick={() => handleSelectConcern(item.id)}
                  className={`relative w-full text-left py-3.5 sm:py-4 px-4 sm:px-5 min-h-[52px] transition-colors duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected ? 'text-[#0066CC]' : 'bg-white/95 hover:bg-[#F8FAFC]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="triage-active-tint"
                      transition={{ duration: 0.24, ease: SETTLE_EASE }}
                      className="absolute inset-0 bg-[#E6F4F1]"
                    />
                  )}
                  <div className="relative z-10">
                    <p
                      className={`font-display text-base font-bold transition-colors ${
                        isSelected ? 'text-[#0066CC]' : 'text-[#0A2540]'
                      }`}
                    >
                      {item.concern}
                    </p>
                    <p className="text-sm text-[#475569] mt-0.5">{item.examples}</p>
                  </div>
                  <ArrowRight
                    className={`relative z-10 w-4 h-4 shrink-0 transition-transform duration-150 ${
                      isSelected ? 'text-[#0066CC] translate-x-1' : 'text-[#475569]'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          <motion.div
            ref={detailCardRef}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: SETTLE_EASE }}
            className="lg:col-span-7 bg-white/95 border border-[#CBD5E1] rounded-2xl p-5 sm:p-8 min-h-[260px] flex flex-col justify-between shadow-[0_8px_24px_rgba(10,37,64,0.04)] scroll-mt-20"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGuide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: SETTLE_EASE }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold">
                    {activeGuide.urgency === 'Emergency 24/7' ? (
                      <>
                        <AlertCircle className="w-4 h-4 text-[#B91C1C]" />
                        <span className="text-[#B91C1C]">24/7 Emergency Services Available</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E]" />
                        <span className="text-[#0F766E]">Outpatient (OPD) Care</span>
                      </>
                    )}
                  </div>

                  <span className="text-sm font-medium text-[#475569]">
                    {activeGuide.concern}
                  </span>
                </div>

                <div>
                  <p className="text-sm font-medium text-[#475569] mb-1">
                    Matching Department
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0A2540]">
                    {activeGuide.recommendedDepartment}
                  </h3>
                </div>

                <p className="text-base text-[#334155] leading-relaxed">
                  {activeGuide.guidance}
                </p>

                <div className="pt-2 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onBookRecommendation(activeGuide.recommendedDepartment)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-xl transition-colors cursor-pointer"
                    >
                      <span>Request OPD Appointment</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>

                    <motion.a
                      href={HOSPITAL_INFO.emergencyPhoneHref}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm font-semibold text-[#0A2540] bg-white border border-[#CBD5E1] hover:border-[#0066CC] rounded-xl transition-colors"
                    >
                      <PhoneCall className="w-4 h-4 text-[#0F766E]" />
                      <span className="tabular-nums">Call {HOSPITAL_INFO.emergencyPhone}</span>
                    </motion.a>
                  </div>

                  <p className="text-xs text-[#475569]">
                    Informational department guide only, not a medical diagnosis. In an emergency,
                    call {HOSPITAL_INFO.emergencyPhone} immediately.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </ScrollParallaxLayer>
    </section>
  );
}
