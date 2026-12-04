import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Clock, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { ACCESS_HIGHLIGHTS, HOSPITAL_INFO } from '../data/hospitalData';
import { ResilientImage, SETTLE_EASE } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenBooking: (preselectedDepartment?: string) => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothHeroScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const leftCardY = useTransform(smoothHeroScroll, [0, 1], [0, -26]);
  const rightPhotoY = useTransform(smoothHeroScroll, [0, 1], [0, 40]);
  const rightPhotoScale = useTransform(smoothHeroScroll, [0, 1], [1, 0.96]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative bg-transparent pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pt-10 lg:pb-16"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          <motion.div
            style={{ y: leftCardY, willChange: 'transform' }}
            className="lg:col-span-6 flex flex-col justify-between bg-white/88 border border-[#CBD5E1] rounded-2xl p-5 sm:p-8 shadow-[0_12px_32px_rgba(10,37,64,0.06)]"
          >
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, ease: SETTLE_EASE }}
                className="font-display font-bold text-[#0A2540] tracking-[-0.03em] leading-[1.08] text-balance mb-5"
                style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)' }}
              >
                Multi-specialty care and 24-hour emergency services in Dammaiguda.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: SETTLE_EASE }}
                className="text-base sm:text-lg text-[#334155] leading-[1.65] max-w-[54ch] mb-7"
              >
                Diyvyansh Hospital at Dubai Building Opposite Line, Dammaiguda offers 24-hour
                emergency pharmacy and laboratory services, laparoscopic &amp; minimal-access
                surgeries, cardiology (2D Echo / TMT), orthopaedics, pediatrics, gynecology,
                infertility evaluation, ENT, and all health checkups.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.14, ease: SETTLE_EASE }}
                className="flex flex-wrap items-center gap-3.5 mb-5"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: SETTLE_EASE }}
                  onClick={() => onOpenBooking()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] text-base font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.a
                  href={HOSPITAL_INFO.emergencyPhoneHref}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.16, ease: SETTLE_EASE }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] text-base font-semibold text-[#0A2540] bg-[#F0FDF9] border border-[#99F6E4] hover:border-[#0F766E] hover:bg-[#CCFBF1] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                >
                  <PhoneCall className="w-4 h-4 text-[#0F766E]" />
                  <span className="tabular-nums">{HOSPITAL_INFO.emergencyPhone}</span>
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: SETTLE_EASE }}
                className="mb-6"
              >
                <a
                  href="#care-guide"
                  className="text-sm font-semibold text-[#0066CC] hover:text-[#0052A3] underline underline-offset-4"
                >
                  Find the right department with our Care Guide
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: SETTLE_EASE }}
              className="pt-5 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4 text-base"
            >
              <div className="p-3.5 rounded-xl bg-[#EEF6FF] border border-[#DBEAFE]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0066CC] mb-1">
                  <Clock className="w-4 h-4" />
                  <span>OPD Timings</span>
                </div>
                <p className="font-semibold text-[#0A2540] tabular-nums">{HOSPITAL_INFO.opdHours}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F0FDF9] border border-[#CCFBF1]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F766E] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Emergency &amp; Pharmacy</span>
                </div>
                <p className="font-semibold text-[#0A2540]">Open 24 Hours Daily</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: rightPhotoY, scale: rightPhotoScale, willChange: 'transform' }}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: SETTLE_EASE }}
            whileHover={{ y: -3 }}
            className="lg:col-span-6"
          >
            <div className="relative w-full rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#06182B] flex flex-col shadow-[0_14px_34px_rgba(10,37,64,0.1)]">
              <div className="relative w-full aspect-video overflow-hidden bg-[#06182B] shrink-0">
                <ResilientImage
                  src="/assets/aistudio/image_483ac52d.png"
                  alt="Diyvyansh Hospital exterior facade showing hospital, pharmacy, and diagnostics center in Dammaiguda, Hyderabad"
                  fallbackTitle="Diyvyansh Hospital"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="relative z-10 px-5 pt-3 pb-5 sm:px-6 sm:pt-3.5 sm:pb-6 bg-[#06182B] flex flex-col gap-3 text-white border-t border-white/10">
                {/* Continuous animated heartbeat ribbon cleanly below photo */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 28"
                  fill="none"
                  className="w-full h-6 opacity-80 pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 14 H180 L192 14 L200 8 L208 20 L216 3 L224 25 L232 11 L240 14 H420 L432 14 L440 8 L448 20 L456 3 L464 25 L472 11 L480 14 H600"
                    stroke="#5EEAD4"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-ecg-flow"
                  />
                </svg>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#99F6E4] mb-1">
                      {HOSPITAL_INFO.landmark}
                    </p>
                    <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                      {HOSPITAL_INFO.addressLine1}, {HOSPITAL_INFO.cityPin}
                    </p>
                  </div>

                  <motion.a
                    href={HOSPITAL_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-white text-[#0A2540] hover:bg-[#CCFBF1] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-4 h-4 text-[#0066CC]" />
                    <span>Open in Google Maps</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-8 lg:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ACCESS_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: SETTLE_EASE }}
              whileHover={{ y: -4 }}
              className={`p-6 rounded-2xl border transition-colors ${
                idx === 1
                  ? 'bg-[#F0FDF9]/95 border-[#99F6E4] hover:border-[#0F766E]'
                  : 'bg-white/92 border-[#CBD5E1] hover:border-[#0066CC]'
              }`}
            >
              <h2 className="font-display text-base font-bold text-[#0A2540] mb-1.5 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`w-2.5 h-2.5 rounded-xs shrink-0 ${
                    idx === 1 ? 'bg-[#0F766E]' : 'bg-[#0066CC]'
                  }`}
                />
                <span>{item.title}</span>
              </h2>
              <p className="text-base text-[#334155] leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
