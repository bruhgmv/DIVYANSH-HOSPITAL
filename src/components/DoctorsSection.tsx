import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, PhoneCall, Stethoscope } from 'lucide-react';
import { DEPARTMENTS, DOCTORS, Doctor, HOSPITAL_INFO } from '../data/hospitalData';
import { ResilientImage, SETTLE_EASE, ScrollParallaxLayer } from './MotionPrimitives';

interface DoctorsSectionProps {
  onSelectDoctor: (doctor: Doctor) => void;
  onOpenBooking: (departmentName?: string) => void;
}

export function DoctorsSection({ onSelectDoctor, onOpenBooking }: DoctorsSectionProps) {
  const leadDoctor = DOCTORS[0];

  return (
    <section id="doctors" className="py-12 sm:py-16 lg:py-20 bg-transparent border-y border-[#CBD5E1]/70">
      <ScrollParallaxLayer className="max-w-[1200px] mx-auto px-4 sm:px-6" offsetY={20}>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SETTLE_EASE }}
          className="max-w-2xl mb-10"
        >
          <h2
            className="font-display font-bold text-[#0A2540] tracking-[-0.025em] leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.55rem)' }}
          >
            Consulting physician and outpatient desk.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, ease: SETTLE_EASE }}
            whileHover={{ y: -3 }}
            className="lg:col-span-7 bg-white/95 border border-[#CBD5E1] rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-[0_10px_28px_rgba(10,37,64,0.06)]"
          >
            <div className="relative overflow-hidden sm:col-span-5 bg-[#EEF6FF] aspect-[4/3] sm:aspect-auto sm:min-h-full">
              <ResilientImage
                src={leadDoctor.image}
                alt={leadDoctor.imageAlt || leadDoctor.name}
                fallbackTitle={leadDoctor.initials}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <h3 className="font-display text-2xl font-bold text-[#0A2540]">
                    {leadDoctor.name}
                  </h3>
                  {leadDoctor.qualifications && (
                    <span className="inline-flex items-center px-2.5 py-1 text-sm font-display font-bold tracking-wide text-[#06182B] bg-[#CCFBF1] border border-[#0F766E]/45 rounded-md shadow-xs">
                      {leadDoctor.qualifications}
                    </span>
                  )}
                </div>
                <p className="text-base font-semibold text-[#0066CC] mb-4">
                  {leadDoctor.specialty}
                </p>

                <p className="text-base text-[#334155] leading-relaxed mb-6">
                  {leadDoctor.bio}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#E2E8F0]">
                <div className="flex items-start gap-2.5 text-sm text-[#334155]">
                  <Clock className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                  <span className="tabular-nums">{leadDoctor.opdSchedule}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectDoctor(leadDoctor)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-xl transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Request Consultation</span>
                  </motion.button>

                  <motion.a
                    href={HOSPITAL_INFO.emergencyPhoneHref}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-sm font-semibold text-[#0A2540] bg-white border border-[#CBD5E1] hover:border-[#0066CC] rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-[#0F766E]" />
                    <span className="tabular-nums">{HOSPITAL_INFO.emergencyPhone}</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.article>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1, ease: SETTLE_EASE }}
            whileHover={{ y: -3 }}
            className="relative overflow-hidden lg:col-span-5 bg-[#F0FDF9]/95 border border-[#99F6E4] rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_10px_28px_rgba(15,118,110,0.06)]"
          >
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 400 120"
              fill="none"
              className="pointer-events-none absolute -bottom-2 -left-6 w-[115%] h-28 opacity-[0.18]"
              preserveAspectRatio="none"
              animate={{ x: [-15, 15, -15] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M0 60 C 90 10, 180 110, 270 55 C 330 20, 370 70, 400 45"
                stroke="#0D9488"
                strokeWidth="2.5"
              />
            </motion.svg>

            <div className="relative z-10">
              <div className="flex items-center gap-2.5 mb-3">
                <Stethoscope className="w-5 h-5 text-[#0F766E]" />
                <h3 className="font-display text-xl font-bold text-[#0A2540]">
                  Multi-Specialty OPD Desk
                </h3>
              </div>

              <p className="text-base text-[#334155] leading-relaxed mb-4">
                Coordinated daily between{' '}
                <span className="font-semibold tabular-nums text-[#0A2540]">
                  09:00 AM and 09:00 PM
                </span>
                . Select a department to request an appointment:
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {DEPARTMENTS.map((dept) => (
                  <motion.button
                    key={dept.id}
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onOpenBooking(dept.name)}
                    className="px-3 py-2 min-h-[38px] text-xs font-semibold text-[#0A2540] bg-white hover:bg-[#CCFBF1] border border-[#CBD5E1] hover:border-[#0F766E] rounded-lg transition-colors cursor-pointer"
                  >
                    {dept.name}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpenBooking()}
              className="relative z-10 w-full py-3 px-4 min-h-[44px] text-sm font-semibold text-[#0A2540] bg-white hover:bg-[#CCFBF1] border border-[#CBD5E1] rounded-xl transition-colors cursor-pointer"
            >
              Book Specialist OPD Callback
            </motion.button>
          </motion.div>
        </div>
      </ScrollParallaxLayer>
    </section>
  );
}
