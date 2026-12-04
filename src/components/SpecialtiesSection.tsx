import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  Baby,
  Bone,
  CheckCircle2,
  Clock,
  HeartHandshake,
  HeartPulse,
  PhoneCall,
  Scissors,
  Stethoscope,
  X,
} from 'lucide-react';
import { DEPARTMENTS, Department, HOSPITAL_INFO } from '../data/hospitalData';
import { ResilientImage, SETTLE_EASE, ScrollParallaxLayer } from './MotionPrimitives';

interface SpecialtiesSectionProps {
  onBookDepartment: (departmentName: string) => void;
}

type CategoryFilter = 'all' | 'surgical' | 'women-child' | 'medicine';

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Specialties' },
  { id: 'surgical', label: 'Surgical & Pain Care' },
  { id: 'women-child', label: 'Women, Child & Fertility' },
  { id: 'medicine', label: 'Cardiology, Medicine & ENT' },
];

function getDepartmentIcon(id: string) {
  switch (id) {
    case 'orthopaedics':
      return Bone;
    case 'pediatrics':
      return Baby;
    case 'gynecology':
    case 'infertility':
      return HeartHandshake;
    case 'general-surgery':
    case 'urology':
      return Scissors;
    case 'cardiology':
      return HeartPulse;
    case 'gastroenterology':
      return Activity;
    default:
      return Stethoscope;
  }
}

export function SpecialtiesSection({ onBookDepartment }: SpecialtiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  const visibleDepartments =
    activeFilter === 'all'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((dept) => dept.category === activeFilter);

  return (
    <section id="specialties" className="py-12 sm:py-16 lg:py-20 bg-transparent">
      <ScrollParallaxLayer className="max-w-[1200px] mx-auto px-4 sm:px-6" offsetY={22}>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SETTLE_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl">
            <h2
              className="font-display font-bold text-[#0A2540] tracking-[-0.025em] leading-[1.15] text-balance"
              style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.55rem)' }}
            >
              Specialized departments coordinated under one roof.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter clinical departments"
            className="flex items-center gap-1 p-1.5 bg-white/95 border border-[#CBD5E1] rounded-xl max-w-full overflow-x-auto no-scrollbar self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-2.5 min-h-[40px] text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-[#334155] hover:text-[#0A2540]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="specialty-active-tab"
                      transition={{ duration: 0.2, ease: SETTLE_EASE }}
                      className="absolute inset-0 bg-[#0066CC] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleDepartments.map((dept, idx) => {
              const isMarquee = Boolean(dept.image);
              const DeptIcon = getDepartmentIcon(dept.id);

              return (
                <motion.article
                  key={dept.id}
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.12 }}
                  whileHover={{ y: -4 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.34, delay: idx * 0.05, ease: SETTLE_EASE }}
                  className={`relative group bg-white/95 border border-[#CBD5E1] hover:border-[#0F766E] rounded-2xl overflow-hidden transition-colors duration-150 flex flex-col shadow-[0_10px_26px_rgba(10,37,64,0.05)] ${
                    isMarquee && activeFilter === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {isMarquee ? (
                    <div className="grid grid-cols-1 sm:grid-cols-12 h-full">
                      <div className="sm:col-span-5 relative min-h-[220px] overflow-hidden bg-[#EEF6FF]">
                        <motion.div
                          className="w-full h-full"
                          whileHover={{ scale: 1.04 }}
                          transition={{ duration: 0.4, ease: SETTLE_EASE }}
                        >
                          <ResilientImage
                            src={dept.image}
                            alt={dept.imageAlt || dept.name}
                            fallbackTitle={dept.name}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                      </div>

                      <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                        <div>
                          <p className="text-sm font-medium text-[#0F766E] mb-2">
                            {dept.categoryLabel}
                          </p>

                          <div className="flex items-center gap-2.5 mb-2.5">
                            <motion.span
                              animate={{ rotate: [-3, 3, -3] }}
                              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#EEF6FF] text-[#0066CC] shrink-0"
                            >
                              <DeptIcon className="w-4 h-4" />
                            </motion.span>
                            <h3 className="font-display text-xl font-bold text-[#0A2540] group-hover:text-[#0066CC] transition-colors">
                              {dept.name}
                            </h3>
                          </div>

                          <p className="text-base text-[#334155] leading-relaxed mb-5">
                            {dept.summary}
                          </p>

                          <ul className="grid grid-cols-1 gap-2 mb-6">
                            {dept.focusAreas.map((area) => (
                              <li
                                key={area}
                                className="flex items-start gap-2 text-[15px] text-[#334155]"
                              >
                                <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                                <span>{area}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => setSelectedDepartment(dept)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066CC] hover:text-[#0052A3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>View Details</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </button>

                          <motion.button
                            type="button"
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => onBookDepartment(dept.name)}
                            className="px-4 py-2 text-sm font-semibold text-[#0A2540] bg-[#F0FDF9] hover:bg-[#CCFBF1] border border-[#D6ECE6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Book OPD
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative p-6 sm:p-7 flex flex-col justify-between h-full">
                      {/* Animated low-opacity clinical wave header pattern for non-photo cards */}
                      <motion.svg
                        aria-hidden="true"
                        viewBox="0 0 320 60"
                        fill="none"
                        className="pointer-events-none absolute top-0 left-0 w-full h-16 opacity-[0.18]"
                        preserveAspectRatio="none"
                        animate={{ x: [-12, 12, -12] }}
                        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <path
                          d="M0 32 C 80 8, 160 56, 240 28 C 280 14, 300 32, 320 26"
                          stroke={idx % 2 === 0 ? '#0066CC' : '#0D9488'}
                          strokeWidth="2"
                        />
                        <path
                          d="M0 44 C 90 60, 180 12, 270 42 C 295 50, 310 38, 320 40"
                          stroke={idx % 2 === 0 ? '#0D9488' : '#0066CC'}
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />
                      </motion.svg>

                      <div className="relative z-10">
                        <p className="text-sm font-medium text-[#0F766E] mb-2">
                          {dept.categoryLabel}
                        </p>

                        <div className="flex items-center gap-2.5 mb-2.5">
                          <motion.span
                            animate={{ rotate: [-4, 4, -4] }}
                            transition={{
                              duration: 4.5,
                              delay: idx * 0.25,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#EEF6FF] text-[#0066CC] shrink-0"
                          >
                            <DeptIcon className="w-4 h-4" />
                          </motion.span>
                          <h3 className="font-display text-xl font-bold text-[#0A2540] group-hover:text-[#0066CC] transition-colors">
                            {dept.name}
                          </h3>
                        </div>

                        <p className="text-base text-[#334155] leading-relaxed mb-5">
                          {dept.summary}
                        </p>

                        <ul className="space-y-2 mb-6">
                          {dept.focusAreas.map((area) => (
                            <li
                              key={area}
                              className="flex items-start gap-2 text-[15px] text-[#334155]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="relative z-10 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedDepartment(dept)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066CC] hover:text-[#0052A3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>

                        <motion.button
                          type="button"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onBookDepartment(dept.name)}
                          className="px-4 py-2 text-sm font-semibold text-[#0A2540] bg-[#F0FDF9] hover:bg-[#CCFBF1] border border-[#D6ECE6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Book OPD
                        </motion.button>
                      </div>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedDepartment && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-50 bg-[#06182B]/70 flex items-end sm:items-center justify-center p-0 sm:p-4"
              onClick={() => setSelectedDepartment(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.22, ease: SETTLE_EASE }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="dept-modal-title"
                data-lenis-prevent
                className="w-full max-w-xl bg-white border border-[#CBD5E1] rounded-t-2xl sm:rounded-2xl overflow-hidden max-h-[88dvh] overflow-y-auto"
              >
                <div className="p-6 sm:p-8 border-b border-[#E2E8F0] flex items-start justify-between gap-4 bg-[#EEF6FF]">
                  <div>
                    <h3
                      id="dept-modal-title"
                      className="font-display text-2xl font-bold text-[#0A2540]"
                    >
                      {selectedDepartment.name}
                    </h3>
                    <p className="text-sm font-medium text-[#0F766E] mt-1">
                      {selectedDepartment.categoryLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Close department details"
                    onClick={() => setSelectedDepartment(null)}
                    className="w-10 h-10 rounded-lg bg-white border border-[#CBD5E1] flex items-center justify-center text-[#334155] hover:text-[#0A2540] cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <p className="text-base text-[#334155] leading-relaxed">
                    {selectedDepartment.summary}
                  </p>

                  <div>
                    <h4 className="font-display text-base font-semibold text-[#0A2540] mb-3">
                      Services Covered
                    </h4>
                    <ul className="space-y-2">
                      {selectedDepartment.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2 text-[15px] text-[#334155]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] space-y-2 text-[15px]">
                    <div className="flex items-center gap-2 text-[#334155]">
                      <Clock className="w-4 h-4 text-[#0F766E]" />
                      <span className="tabular-nums">{selectedDepartment.opdHours}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#0A2540]">
                      <PhoneCall className="w-4 h-4 text-[#0066CC]" />
                      <a
                        href={HOSPITAL_INFO.emergencyPhoneHref}
                        className="font-semibold text-[#0066CC] tabular-nums hover:underline"
                      >
                        {HOSPITAL_INFO.emergencyPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedDepartment(null)}
                    className="px-4 py-2.5 text-sm font-medium text-[#334155] hover:text-[#0A2540] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const deptName = selectedDepartment.name;
                      setSelectedDepartment(null);
                      onBookDepartment(deptName);
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors cursor-pointer"
                  >
                    Book Consultation
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ScrollParallaxLayer>
    </section>
  );
}
