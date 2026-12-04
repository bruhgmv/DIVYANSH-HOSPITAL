import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarCheck2, Check, Copy, MessageCircle, Printer, X } from 'lucide-react';
import {
  DEPARTMENTS,
  DOCTORS,
  Doctor,
  HOSPITAL_INFO,
  buildWhatsAppBookingUrl,
} from '../data/hospitalData';
import { SETTLE_EASE } from './MotionPrimitives';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDepartment?: string;
  initialDoctor?: Doctor | null;
}

const MODAL_SLOTS = [
  '09:00 AM to 12:00 PM',
  '12:00 PM to 04:00 PM',
  '04:00 PM to 09:00 PM',
];

export function AppointmentModal({
  isOpen,
  onClose,
  initialDepartment,
  initialDoctor,
}: AppointmentModalProps) {
  const [patientName, setPatientName] = useState('');
  const [mobile, setMobile] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState(DEPARTMENTS[0].name);
  const [selectedDoctor, setSelectedDoctor] = useState('Hospital OPD Desk');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [slot, setSlot] = useState(MODAL_SLOTS[0]);
  const [error, setError] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setBookingCode(null);
      setError('');
      setCopied(false);
      if (initialDoctor) {
        const matchedDept = DEPARTMENTS.find((d) => d.id === initialDoctor.departmentId);
        if (matchedDept) setSelectedDepartment(matchedDept.name);
        setSelectedDoctor(initialDoctor.name);
      } else if (initialDepartment) {
        setSelectedDepartment(initialDepartment);
        setSelectedDoctor('Hospital OPD Desk');
      } else {
        setSelectedDepartment(DEPARTMENTS[0].name);
        setSelectedDoctor('Hospital OPD Desk');
      }
      setSlot(MODAL_SLOTS[0]);
    }
  }, [isOpen, initialDepartment, initialDoctor]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, '');
    if (patientName.trim().length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit contact number.');
      return;
    }

    setError('');
    setBookingCode(`DH-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const handleCopyCode = async () => {
    if (!bookingCode) return;
    try {
      await navigator.clipboard.writeText(bookingCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-[#06182B]/70 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.22, ease: SETTLE_EASE }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-heading"
            data-lenis-prevent
            className="w-full max-w-lg bg-white border border-[#CBD5E1] rounded-t-2xl sm:rounded-2xl overflow-hidden max-h-[90dvh] overflow-y-auto"
          >
            <div className="px-6 py-5 bg-[#EEF6FF] border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div>
                <h2
                  id="booking-modal-heading"
                  className="font-display text-xl font-bold text-[#0A2540]"
                >
                  Request OPD Consultation
                </h2>
                <p className="text-sm font-medium text-[#0F766E] mt-0.5">
                  {HOSPITAL_INFO.name}, Dammaiguda
                </p>
              </div>

              <button
                type="button"
                aria-label="Close booking dialog"
                onClick={onClose}
                className="w-9 h-9 rounded-lg bg-white border border-[#CBD5E1] flex items-center justify-center text-[#334155] hover:text-[#0A2540] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {bookingCode ? (
              <div className="p-6 sm:p-8 text-center space-y-5">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center">
                  <CalendarCheck2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums mb-1">
                    Reference {bookingCode}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0A2540] mb-1.5">
                    Consultation Summary Ready
                  </h3>
                  <p className="text-base text-[#334155]">
                    Please call{' '}
                    <a
                      href={HOSPITAL_INFO.emergencyPhoneHref}
                      className="font-semibold text-[#0066CC] tabular-nums underline"
                    >
                      {HOSPITAL_INFO.emergencyPhone}
                    </a>{' '}
                    to confirm doctor availability before visiting.
                  </p>
                </div>

                <div className="border-y border-[#E2E8F0] py-4 text-left text-base space-y-2">
                  <div className="flex justify-between gap-3">
                    <span className="text-[#475569]">Patient</span>
                    <span className="font-semibold text-[#0A2540]">{patientName}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#475569]">Mobile</span>
                    <span className="font-semibold text-[#0A2540] tabular-nums">{mobile}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#475569]">Department</span>
                    <span className="font-semibold text-[#0A2540] text-right">
                      {selectedDepartment}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#475569]">Consultation Desk</span>
                    <span className="font-semibold text-[#0066CC]">{selectedDoctor}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#475569]">Date &amp; Window</span>
                    <span className="font-semibold text-[#0A2540] tabular-nums">
                      {date} · {slot}
                    </span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppBookingUrl({
                    referenceId: bookingCode,
                    patientName,
                    mobile,
                    department: selectedDepartment,
                    preferredDate: date,
                    timeSlot: slot,
                    detailLabel: selectedDoctor,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[46px] text-base font-semibold text-white bg-[#0F766E] hover:bg-[#0D9488] rounded-xl transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send via WhatsApp to Reception</span>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-semibold text-[#0A2540] bg-[#F8FAFC] hover:bg-[#F0FDF9] border border-[#CBD5E1] rounded-xl transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#0F766E]" />
                        <span>Copied ID</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#0066CC]" />
                        <span>Copy Reference</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-semibold text-[#0A2540] bg-[#F8FAFC] hover:bg-[#F0FDF9] border border-[#CBD5E1] rounded-xl transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#0066CC]" />
                    <span>Print Summary</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 px-4 text-sm font-semibold text-[#0A2540] bg-[#EEF6FF] hover:bg-[#DBEAFE] rounded-xl transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-sm font-semibold text-[#0A2540] mb-1"
                    >
                      Patient Full Name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] focus:outline-none focus:border-[#0066CC] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-mobile"
                      className="block text-sm font-semibold text-[#0A2540] mb-1"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="modal-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] tabular-nums focus:outline-none focus:border-[#0066CC] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-dept"
                    className="block text-sm font-semibold text-[#0A2540] mb-1"
                  >
                    Department
                  </label>
                  <select
                    id="modal-dept"
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] focus:outline-none focus:border-[#0066CC] focus:bg-white"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-doctor"
                    className="block text-sm font-semibold text-[#0A2540] mb-1"
                  >
                    Consultation Selection
                  </label>
                  <select
                    id="modal-doctor"
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] focus:outline-none focus:border-[#0066CC] focus:bg-white"
                  >
                    <option value="Hospital OPD Desk">Hospital OPD Desk</option>
                    {DOCTORS.map((doc) => (
                      <option key={doc.id} value={doc.name}>
                        {doc.name}
                        {doc.qualifications ? `, ${doc.qualifications}` : ''} ({doc.specialty})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-date"
                      className="block text-sm font-semibold text-[#0A2540] mb-1"
                    >
                      Date
                    </label>
                    <input
                      id="modal-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] tabular-nums focus:outline-none focus:border-[#0066CC] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-slot"
                      className="block text-sm font-semibold text-[#0A2540] mb-1"
                    >
                      OPD Window
                    </label>
                    <select
                      id="modal-slot"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-base bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl text-[#0A2540] tabular-nums focus:outline-none focus:border-[#0066CC] focus:bg-white"
                    >
                      {MODAL_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#B91C1C]">
                    {error}
                  </p>
                )}

                <p className="text-xs text-[#475569] leading-relaxed">
                  By preparing a request, you share your contact details for OPD scheduling with
                  Diyvyansh Hospital. For urgent emergencies, call {HOSPITAL_INFO.emergencyPhone}{' '}
                  immediately.
                </p>

                <div className="pt-1 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium text-[#334155] hover:text-[#0A2540] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-xl transition-colors cursor-pointer"
                  >
                    Confirm Request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
