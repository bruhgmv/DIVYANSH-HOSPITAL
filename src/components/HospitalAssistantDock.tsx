import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, ExternalLink, MapPin, Send, X } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { SETTLE_EASE } from './MotionPrimitives';

interface HospitalAssistantDockProps {
  onOpenBooking: (departmentName?: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionType?: 'booking' | 'maps' | 'phone';
  departmentParam?: string;
}

const QUICK_TOPICS = [
  'OPD & 24/7 Timings',
  'Hospital Address',
  'Doctor Details',
  'Cashless Insurance',
  'Specialties Available',
  'Emergency Number',
];

function resolveHospitalQuery(rawInput: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = rawInput.toLowerCase().trim();

  if (/(emergency|ambulance|urgent|accident|24\/7|24x7|night|midnight|trauma)/.test(q)) {
    return {
      text: `Diyvyansh Hospital emergency services, emergency pharmacy, and our 24-hour lab remain open 24 hours a day. For urgent assistance, call ${HOSPITAL_INFO.emergencyPhone} immediately while coming to Dubai Building Opposite Line, Dammaiguda.`,
      actionLabel: `Call ${HOSPITAL_INFO.emergencyPhone}`,
      actionType: 'phone',
    };
  }

  if (/(pharmacy|medicine|chemist|medical shop|tablet|drug)/.test(q)) {
    return {
      text: `Yes, Diyvyansh Hospital provides a 24/7 emergency pharmacy service for both emergency and outpatient prescriptions.`,
    };
  }

  if (/(lab|laboratory|blood|test|checkup|health check|diagnostic|pathology)/.test(q)) {
    return {
      text: `Yes, Diyvyansh Hospital has a 24-hour laboratory on site and provides all health checkups alongside 2D Echo and TMT cardiac testing.`,
      actionLabel: 'Book Checkup / OPD',
      actionType: 'booking',
      departmentParam: 'Cardiology & 2D Echo / TMT',
    };
  }

  if (/(cardio|heart|echo|2d echo|tmt|treadmill|chest)/.test(q)) {
    return {
      text: `Cardiology services, 2D Echo, and TMT diagnostics are available at Diyvyansh Hospital, supported by our 24-hour lab and emergency desk.`,
      actionLabel: 'Book Cardiology OPD',
      actionType: 'booking',
      departmentParam: 'Cardiology & 2D Echo / TMT',
    };
  }

  if (/(kidney|stone|prostate|urolog|laser)/.test(q)) {
    return {
      text: `Yes, kidney stone operations and laser prostate surgery are performed at Diyvyansh Hospital using minimal-access techniques in our fully equipped operation theater.`,
      actionLabel: 'Book Urology OPD',
      actionType: 'booking',
      departmentParam: 'Urology (Kidney Stone & Prostate)',
    };
  }

  if (/(infert|fertil|ivf|conceiv|couple|sperm|ovul)/.test(q)) {
    return {
      text: `Male and female infertility evaluation is available at Diyvyansh Hospital, supported by gynecology care and our 24-hour laboratory.`,
      actionLabel: 'Book Fertility Evaluation',
      actionType: 'booking',
      departmentParam: 'Infertility Evaluation',
    };
  }

  if (/(epidural|back|spine|knee|intra-articular|shoulder|frozen|joint|ortho|bone|fracture)/.test(q)) {
    return {
      text: `Our Orthopaedics, Joint & Pain Care team provides joint replacements, epidural steroid injections for severe back pain, intra-articular injections for knee pains, and frozen shoulder treatment.`,
      actionLabel: 'Book Orthopaedics OPD',
      actionType: 'booking',
      departmentParam: 'Orthopaedics, Joint & Pain Care',
    };
  }

  if (/(timing|time|hours|open|opd|when|schedule|sunday|weekend)/.test(q)) {
    return {
      text: `Emergency, Pharmacy, and Lab services are open 24 hours daily. Outpatient (OPD) consultations generally run from ${HOSPITAL_INFO.opdHours}. Call ${HOSPITAL_INFO.emergencyPhone} to confirm specialist timings.`,
      actionLabel: 'Request OPD Slot',
      actionType: 'booking',
    };
  }

  if (/(address|location|where|map|direction|dammaiguda|nagaram|tarapuri|balaji|vivek|reach)/.test(q)) {
    return {
      text: `We are located at ${HOSPITAL_INFO.addressLine1}, ${HOSPITAL_INFO.addressLine2}, ${HOSPITAL_INFO.cityPin} (${HOSPITAL_INFO.landmark}).`,
      actionLabel: 'Open in Google Maps',
      actionType: 'maps',
    };
  }

  if (/(phone|number|call|contact|helpline|mobile|talk)/.test(q)) {
    return {
      text: `You can reach Diyvyansh Hospital on ${HOSPITAL_INFO.emergencyPhone} for emergency help, specialist availability, and OPD appointment confirmation.`,
      actionLabel: `Call ${HOSPITAL_INFO.emergencyPhone}`,
      actionType: 'phone',
    };
  }

  if (/(insurance|cashless|tpa|bajaj|aditya|chola|digit|claim|policy)/.test(q)) {
    return {
      text: `We support cashless hospitalization with major insurers including Bajaj Allianz, Aditya Birla Health, Cholamandalam MS (Chola MS), and Go Digit. Call ${HOSPITAL_INFO.emergencyPhone} to confirm your policy details.`,
      actionLabel: `Call ${HOSPITAL_INFO.emergencyPhone}`,
      actionType: 'phone',
    };
  }

  if (/(venugopal|doctor|physician|mbbs|md|qualification|paediatric|pediatric|child|baby|kid)/.test(q)) {
    return {
      text: `Dr. D. Venugopal (MBBS, MD), Paediatrician & General Practice consultant, is available at our Dammaiguda center. OPD hours generally run ${HOSPITAL_INFO.opdHours}.`,
      actionLabel: 'Request Consultation',
      actionType: 'booking',
      departmentParam: 'Pediatrics',
    };
  }

  if (/(gyn|women|hysterectomy|uterus|lady)/.test(q)) {
    return {
      text: `Our Gynecology & Fertility department offers women’s health consultations, abdominal hysterectomy, and male & female infertility evaluation. Call ${HOSPITAL_INFO.emergencyPhone} or submit an OPD request.`,
      actionLabel: 'Book Gynecology OPD',
      actionType: 'booking',
      departmentParam: 'Gynecology',
    };
  }

  if (/(laparoscop|minimal|hernia|hydrocele|piles|fissure|abscess|operation theater|ot|surgery|surgical|proctology)/.test(q)) {
    return {
      text: `Diyvyansh Hospital has a fully equipped operation theater where all operations are done with minimal access, including laparoscopic surgery, hernia, hydrocele, piles, fissure, abdominal hysterectomy, and limb abscess procedures.`,
      actionLabel: 'Book Surgery OPD',
      actionType: 'booking',
      departmentParam: 'General & Laparoscopic Surgery',
    };
  }

  if (/(gastro|stomach|acidity|digest|liver|general medicine|fever)/.test(q)) {
    return {
      text: `Gastroenterology & General Practice consultations and health checkups are available daily during OPD hours (${HOSPITAL_INFO.opdHours}).`,
      actionLabel: 'Book Medicine OPD',
      actionType: 'booking',
      departmentParam: 'Gastroenterology & General Practice',
    };
  }

  if (/(ent|ear|nose|throat|sinus|tonsil)/.test(q)) {
    return {
      text: `ENT consultations for ear, nose, and throat concerns are available at our Dammaiguda facility. Please call ${HOSPITAL_INFO.emergencyPhone} to confirm specialist OPD hours.`,
      actionLabel: 'Book ENT OPD',
      actionType: 'booking',
      departmentParam: 'ENT & 24/7 Emergency',
    };
  }

  if (/(specialt|department|service|treatment|what do you|facility|facilities)/.test(q)) {
    return {
      text: `Verified services include laparoscopic & minimal-access surgery, kidney stone operations, laser prostate surgery, cardiology (2D Echo/TMT), pain injections (back/knee) & frozen shoulder care, infertility evaluation, pediatrics, gynecology, ENT, health checkups, fully equipped OT, 24-hour lab, and 24/7 emergency pharmacy.`,
      actionLabel: 'Request Appointment',
      actionType: 'booking',
    };
  }

  if (/(book|appointment|slot|token|visit|consult)/.test(q)) {
    return {
      text: `You can prepare an OPD appointment request right here and send it via WhatsApp or confirm by calling ${HOSPITAL_INFO.emergencyPhone}.`,
      actionLabel: 'Open Appointment Form',
      actionType: 'booking',
    };
  }

  if (/(price|cost|fee|charge|tariff|rate|bill)/.test(q)) {
    return {
      text: `Consultation and procedure fees depend on the department and specific procedure. Please call ${HOSPITAL_INFO.emergencyPhone} directly for current reception fee details or insurance cashless guidance.`,
      actionLabel: `Call ${HOSPITAL_INFO.emergencyPhone}`,
      actionType: 'phone',
    };
  }

  return {
    text: `I can help with OPD timings, 24/7 emergency, lab & pharmacy info, Dammaiguda directions, Dr. D. Venugopal (MBBS, MD), laparoscopic & urology surgeries, cardiology (2D Echo/TMT), infertility evaluation, pain care, health checkups, and cashless insurers. Call ${HOSPITAL_INFO.emergencyPhone} for reception help.`,
    actionLabel: 'Open Appointment Form',
    actionType: 'booking',
  };
}

export function HospitalAssistantDock({ onOpenBooking }: HospitalAssistantDockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hello! Ask me about Diyvyansh Hospital timings, location, specialties, Dr. D. Venugopal (MBBS, MD), cashless insurance, or OPD bookings.',
    },
  ]);
  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendQuery = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = resolveHospitalQuery(trimmed);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'bot',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');

    window.setTimeout(() => {
      setMessages((prev) => [...prev, botMsg]);
    }, 160);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuery(inputValue);
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2">
      {/* Compact Local Query Assistant Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.22, ease: SETTLE_EASE }}
            role="dialog"
            aria-label="Hospital Help Assistant"
            className="w-[calc(100vw-1.5rem)] sm:w-[360px] origin-bottom-right bg-white border border-[#CBD5E1] rounded-2xl shadow-[0_14px_36px_rgba(10,37,64,0.16)] overflow-hidden flex flex-col max-h-[72dvh] sm:max-h-[470px]"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-[#0A2540] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#0066CC] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold leading-tight">
                    Hospital Help Desk
                  </p>
                  <p className="text-xs text-[#99F6E4]">Quick answers for visitors</p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close hospital help assistant"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              data-lenis-prevent
              className="p-3.5 space-y-3 overflow-y-auto flex-1 bg-[#F8FAFC]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#0066CC] text-white'
                        : 'bg-white border border-[#E2E8F0] text-[#0A2540]'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.actionLabel && msg.actionType === 'maps' && (
                      <a
                        href={HOSPITAL_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066CC] hover:underline"
                      >
                        <span>{msg.actionLabel}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    {msg.actionLabel && msg.actionType === 'phone' && (
                      <a
                        href={HOSPITAL_INFO.emergencyPhoneHref}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:underline tabular-nums"
                      >
                        <span>{msg.actionLabel}</span>
                      </a>
                    )}

                    {msg.actionLabel && msg.actionType === 'booking' && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          onOpenBooking(msg.departmentParam);
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066CC] hover:underline cursor-pointer"
                      >
                        <span>{msg.actionLabel}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <div ref={listEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-3 py-2 bg-white border-t border-[#E2E8F0] flex items-center sm:flex-wrap gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => sendQuery(topic)}
                  className="px-2.5 py-1.5 min-h-[32px] text-xs font-medium text-[#0A2540] bg-[#F0FDF9] hover:bg-[#CCFBF1] border border-[#D6ECE6] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {topic}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-2.5 bg-white border-t border-[#E2E8F0] flex items-center gap-2 shrink-0"
            >
              <label htmlFor="bot-query-input" className="sr-only">
                Ask a question about Diyvyansh Hospital
              </label>
              <input
                id="bot-query-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask timings, lab, address..."
                className="flex-1 min-w-0 px-3 py-2 text-base sm:text-sm bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] placeholder:text-[#64748B] focus:outline-none focus:border-[#0066CC]"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {/* Informational Notice */}
            <div className="px-3 pb-2.5 pt-1 bg-white text-[11px] text-[#475569] leading-snug">
              General hospital information only, not medical advice. Emergencies: call{' '}
              <a
                href={HOSPITAL_INFO.emergencyPhoneHref}
                className="font-semibold text-[#0066CC] underline tabular-nums"
              >
                {HOSPITAL_INFO.emergencyPhone}
              </a>
              .
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Stacked Icon Controls (Bot above Google Maps) */}
      <motion.button
        type="button"
        aria-label={isOpen ? 'Close hospital help bot' : 'Open hospital help bot'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: [0, -4, 0] }}
        whileHover={{ y: -3, scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={{
          opacity: { duration: 0.25, ease: SETTLE_EASE },
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        }}
        title="Ask Hospital Help Desk"
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#0066CC] hover:bg-[#0052A3] text-white shadow-[0_8px_22px_rgba(0,102,204,0.34)] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </motion.button>

      <motion.a
        href={HOSPITAL_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Diyvyansh Hospital location in Google Maps"
        title="Open Hospital Location in Google Maps"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: [0, -4, 0] }}
        whileHover={{ y: -3, scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={{
          opacity: { duration: 0.25, delay: 0.05, ease: SETTLE_EASE },
          y: { duration: 3, delay: 0.35, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#0F766E] hover:bg-[#0D9488] text-white shadow-[0_8px_22px_rgba(15,118,110,0.34)] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
      >
        <MapPin className="w-5 h-5" />
      </motion.a>
    </div>
  );
}
