import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CalendarCheck2,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { DEPARTMENTS, HOSPITAL_INFO, buildWhatsAppBookingUrl } from '../data/hospitalData';
import { SETTLE_EASE, ScrollParallaxLayer } from './MotionPrimitives';

const TIME_SLOTS = [
  '09:00 AM to 12:00 PM',
  '12:00 PM to 04:00 PM',
  '04:00 PM to 09:00 PM',
];

export function LocationAndBookingSection() {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0].name);
  const [preferredDate, setPreferredDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [visitType, setVisitType] = useState<'New OPD Visit' | 'Follow-Up'>('New OPD Visit');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = patientName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setErrorMsg('Please enter the patient’s full name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setErrorMsg('');
    setCopiedRef(false);
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmedRef(`DH-${randomCode}`);
  };

  const handleCopyRef = async () => {
    if (!confirmedRef) return;
    try {
      await navigator.clipboard.writeText(confirmedRef);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  return (
    <section id="location" className="py-12 sm:py-16 lg:py-24 bg-transparent border-t border-[#E2E8F0]/80">
      <ScrollParallaxLayer className="max-w-[1200px] mx-auto px-4 sm:px-6" offsetY={20}>
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: SETTLE_EASE }}
          className="max-w-2xl mb-8 sm:mb-12"
        >
          <h2
            className="font-display font-bold text-[#0A2540] tracking-[-0.025em] leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.55rem)' }}
          >
            Visit Diyvyansh Hospital in Dammaiguda or request an OPD callback.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.55, ease: SETTLE_EASE }}
            whileHover={{ y: -2 }}
            className="lg:col-span-6 flex flex-col justify-between bg-white/95 border border-[#E2E8F0] rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(10,37,64,0.04)]"
          >
            <div className="relative h-[230px] sm:h-[310px] w-full bg-[#EAF4F2] border-b border-[#E2E8F0]">
              <iframe
                title="Diyvyansh Hospital Location Map, Dammaiguda, Hyderabad"
                src={HOSPITAL_INFO.googleMapsEmbedUrl}
                loading="lazy"
                className="w-full h-full border-0"
              />
              <motion.a
                href={HOSPITAL_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="absolute bottom-3 right-3 inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-xl bg-[#0A2540] hover:bg-[#0066CC] text-white text-sm font-semibold transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#5EEAD4]" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </motion.a>
            </div>

            <div className="p-5 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0066CC] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0A2540] mb-1">
                      {HOSPITAL_INFO.name}
                    </h3>
                    <p className="text-base text-[#334155] leading-relaxed">
                      {HOSPITAL_INFO.addressLine1}
                      <br />
                      {HOSPITAL_INFO.addressLine2}
                      <br />
                      {HOSPITAL_INFO.cityPin}
                    </p>
                    <p className="text-sm text-[#0F766E] font-medium mt-2">
                      {HOSPITAL_INFO.landmark} ·{' '}
                      <span className="font-mono tabular-nums">{HOSPITAL_INFO.coordinates}</span>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E8F0]">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#0F766E] shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-[#475569]">Hospital &amp; Pharmacy</p>
                      <p className="text-base font-semibold text-[#0A2540]">Open 24 Hours</p>
                      <p className="text-sm text-[#334155] tabular-nums mt-0.5">
                        OPD: {HOSPITAL_INFO.opdHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#0066CC] shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-[#475569]">Contact Number</p>
                      <a
                        href={HOSPITAL_INFO.emergencyPhoneHref}
                        className="text-base font-semibold text-[#0066CC] hover:underline tabular-nums block"
                      >
                        {HOSPITAL_INFO.emergencyPhone}
                      </a>
                      <p className="text-sm text-[#475569] mt-0.5">
                        Call to confirm doctor timings
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-[#475569]">
                  Dammaiguda, Keesara Mandal, Medchal-Malkajgiri Dist
                </span>
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#0066CC] hover:text-[#0052A3] inline-flex items-center gap-1 whitespace-nowrap"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ duration: 0.55, delay: 0.08, ease: SETTLE_EASE }}
            whileHover={{ y: -2 }}
            className="lg:col-span-6 bg-white/95 border border-[#E2E8F0] rounded-2xl p-5 sm:p-8 flex flex-col justify-between shadow-[0_8px_24px_rgba(10,37,64,0.04)]"
          >
            {confirmedRef ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: SETTLE_EASE }}
                className="my-auto py-4 text-center space-y-6"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center">
                  <CalendarCheck2 className="w-6 h-6" />
                </div>

                <div>
                  <p className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums mb-1">
                    Reference {confirmedRef}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0A2540] mb-2">
                    Appointment Request Prepared
                  </h3>
                  <p className="text-base text-[#334155] max-w-md mx-auto leading-relaxed">
                    To confirm your exact slot with{' '}
                    <span className="font-semibold text-[#0A2540]">{department}</span>, please
                    also call{' '}
                    <a
                      href={HOSPITAL_INFO.emergencyPhoneHref}
                      className="font-semibold text-[#0066CC] tabular-nums underline"
                    >
                      {HOSPITAL_INFO.emergencyPhone}
                    </a>{' '}
                    before visiting.
                  </p>
                </div>

                <div className="border-y border-[#E2E8F0] py-4 text-left text-base space-y-2.5 max-w-md mx-auto">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#475569]">Patient</span>
                    <span className="font-semibold text-[#0A2540]">{patientName}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#475569]">Mobile</span>
                    <span className="font-semibold text-[#0A2540] tabular-nums">{phone}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#475569]">Department</span>
                    <span className="font-semibold text-[#0A2540] text-right">{department}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#475569]">Preferred Date</span>
                    <span className="font-semibold text-[#0A2540] tabular-nums">
                      {preferredDate}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#475569]">OPD Window</span>
                    <span className="font-semibold text-[#0F766E] tabular-nums">{timeSlot}</span>
                  </div>
                </div>

                <div className="space-y-3 max-w-md mx-auto">
                  <a
                    href={buildWhatsAppBookingUrl({
                      referenceId: confirmedRef,
                      patientName,
                      mobile: phone,
                      department,
                      preferredDate,
                      timeSlot,
                      detailLabel: visitType,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-base font-semibold text-white bg-[#0F766E] hover:bg-[#0D9488] rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0A2540] bg-white border border-[#CBD5E1] hover:border-[#0066CC] rounded-xl cursor-pointer"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="w-4 h-4 text-[#0F766E]" />
                          <span>Copied Reference</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#0066CC]" />
                          <span>Copy Reference ID</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedRef(null);
                        setPatientName('');
                        setPhone('');
                      }}
                      className="px-4 py-2.5 text-sm font-semibold text-[#0066CC] hover:text-[#0052A3] cursor-pointer"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0A2540] mb-1.5">
                    Request an OPD Appointment
                  </h3>
                  <p className="text-base text-[#334155]">
                    Choose your department and preferred OPD hours (09:00 AM to 09:00 PM).
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EAF4F2] border border-[#D6ECE6] rounded-xl">
                  {(['New OPD Visit', 'Follow-Up'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setVisitType(type)}
                      className={`py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                        visitType === type
                          ? 'bg-white text-[#0A2540] border border-[#CBD5E1]'
                          : 'text-[#334155] hover:text-[#0A2540]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inline-patient-name"
                      className="block text-sm font-semibold text-[#0A2540] mb-1.5"
                    >
                      Patient Full Name
                    </label>
                    <input
                      id="inline-patient-name"
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] placeholder:text-[#64748B] focus:outline-none focus:border-[#0066CC] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inline-patient-phone"
                      className="block text-sm font-semibold text-[#0A2540] mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="inline-patient-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] placeholder:text-[#64748B] tabular-nums focus:outline-none focus:border-[#0066CC] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inline-department"
                    className="block text-sm font-semibold text-[#0A2540] mb-1.5"
                  >
                    Department
                  </label>
                  <select
                    id="inline-department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] focus:outline-none focus:border-[#0066CC] focus:bg-white"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept.id} value={dept.name}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inline-date"
                      className="block text-sm font-semibold text-[#0A2540] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="inline-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] tabular-nums focus:outline-none focus:border-[#0066CC] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inline-slot"
                      className="block text-sm font-semibold text-[#0A2540] mb-1.5"
                    >
                      OPD Time Window
                    </label>
                    <select
                      id="inline-slot"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] tabular-nums focus:outline-none focus:border-[#0066CC] focus:bg-white"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-medium text-[#B91C1C]">
                    {errorMsg}
                  </p>
                )}

                <p className="text-xs text-[#475569] leading-relaxed">
                  Submitting shares your name and mobile number solely for OPD slot coordination
                  with Diyvyansh Hospital. For medical emergencies, call{' '}
                  {HOSPITAL_INFO.emergencyPhone} directly.
                </p>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 min-h-[48px] text-base font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-xl transition-colors duration-150 cursor-pointer"
                >
                  Prepare Appointment Request
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </ScrollParallaxLayer>
    </section>
  );
}
