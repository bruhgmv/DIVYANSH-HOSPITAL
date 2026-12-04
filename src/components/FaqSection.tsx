import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { SETTLE_EASE, ScrollParallaxLayer } from './MotionPrimitives';

const FAQ_ITEMS = [
  {
    question: 'What are the emergency, pharmacy, lab, and OPD timings at Diyvyansh Hospital?',
    answer:
      'Diyvyansh Hospital emergency care, emergency pharmacy service, and the 24-hour laboratory are open round the clock. Outpatient (OPD) consultations generally run from 09:00 AM to 09:00 PM. Call +91 98856 34512 to confirm specialist timings.',
  },
  {
    question: 'Where is Diyvyansh Hospital located in Hyderabad?',
    answer:
      'Diyvyansh Hospital is located at Door No. 1, MVR Arcade, Venkateshwara Nagar Colony, Dammaiguda Road, Nagaram, Keesara Mandal, Hyderabad, Telangana 500083, near Tarapuri Colony, Balaji Nagar, and Vivek Nagar.',
  },
  {
    question: 'Which clinical specialties, surgeries, and diagnostics are available?',
    answer:
      'Services include minimal-access laparoscopic surgery, fully equipped operation theater care, hernia, hydrocele, piles, fissure, abdominal hysterectomy, limb abscess, kidney stone operations, laser prostate surgery, cardiology (2D Echo / TMT), orthopaedics (back epidural steroid injections, intra-articular knee injections, frozen shoulder care), male and female infertility evaluation, pediatrics, gastroenterology, ENT, and all health checkups.',
  },
  {
    question: 'Does Diyvyansh Hospital offer cashless insurance support?',
    answer:
      'Yes. Diyvyansh Hospital coordinates cashless hospitalization support with major insurers including Bajaj Allianz General Insurance, Aditya Birla Health Insurance, Cholamandalam MS General Insurance (Chola MS), and Go Digit General Insurance.',
  },
  {
    question:
      'How can I book an OPD consultation with Dr. D. Venugopal (MBBS, MD) or another department?',
    answer:
      'You can prepare an appointment request online and forward it directly to reception via WhatsApp, or call +91 98856 34512 to confirm your OPD slot.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 lg:py-20 bg-transparent border-t border-[#CBD5E1]/70"
    >
      <ScrollParallaxLayer className="max-w-[1200px] mx-auto px-4 sm:px-6" offsetY={24}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: SETTLE_EASE }}
            className="lg:col-span-4"
          >
            <h2
              id="faq-heading"
              className="font-display font-bold text-[#0A2540] tracking-[-0.025em] leading-[1.15] text-balance mb-3"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)' }}
            >
              Common questions before visiting.
            </h2>
            <p className="text-base text-[#334155] leading-relaxed">
              Verified timings, location details, cashless insurance support, and OPD booking steps
              for Diyvyansh Hospital in Dammaiguda.
            </p>
          </motion.div>

          <div className="lg:col-span-8 bg-white/95 border border-[#CBD5E1] rounded-2xl divide-y divide-[#E2E8F0] overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F0FDF9]/70 transition-colors cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#0A2540]">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: SETTLE_EASE }}
                      className="shrink-0 text-[#0066CC]"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: SETTLE_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-base text-[#334155] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </ScrollParallaxLayer>
    </section>
  );
}
