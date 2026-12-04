import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { SETTLE_EASE } from './MotionPrimitives';

interface NavbarProps {
  onOpenBooking: (preselectedDepartment?: string) => void;
}

const NAV_LINKS = [
  { label: 'Specialties', href: '#specialties' },
  { label: 'Care Guide', href: '#care-guide' },
  { label: 'Doctor', href: '#doctors' },
  { label: 'Insurance', href: '#insurance' },
  { label: 'Location', href: '#location' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 border-b border-[#CBD5E1] shadow-[0_4px_18px_rgba(10,37,64,0.06)]'
          : 'bg-[#EAF3FB]/90 border-b border-[#CBD5E1]/50'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="group flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066CC] rounded-md"
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2, ease: SETTLE_EASE }}
            className="bg-white rounded-md p-0.5 shadow-xs"
          >
            <img
              src="/assets/aistudio/Divyaansh_Hospital_Logo_53cebec5.png"
              alt="Divyaansh Hospital logo"
              className="h-10 sm:h-12 w-auto object-contain block"
            />
          </motion.div>
          <span className="sr-only">Diyvyansh Hospital</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#334155]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#0066CC] transition-colors duration-150 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066CC] rounded-sm"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute left-0 bottom-0 w-full h-[2px] bg-[#0D9488] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-150"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066CC]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#CBD5E1] bg-white text-[#0A2540] hover:bg-[#F0FDF9] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: SETTLE_EASE }}
            className="md:hidden bg-white border-b border-[#E2E8F0] px-4 py-4 shadow-lg max-h-[82dvh] overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 min-h-[46px] flex items-center text-base font-medium text-[#0A2540] hover:bg-[#F0FDF9] hover:text-[#0066CC] rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 min-h-[46px] flex items-center text-base font-medium text-[#0A2540] hover:bg-[#F0FDF9] hover:text-[#0066CC] rounded-lg transition-colors"
              >
                Common Questions (FAQ)
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="mt-2 w-full py-3.5 px-4 min-h-[48px] text-base font-semibold text-white bg-[#0066CC] hover:bg-[#0052A3] rounded-xl transition-colors cursor-pointer"
              >
                Book Appointment
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
