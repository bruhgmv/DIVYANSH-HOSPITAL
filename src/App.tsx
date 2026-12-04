/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AmbientClinicalBackdrop } from './components/AmbientClinicalBackdrop';
import { AppointmentModal } from './components/AppointmentModal';
import { DoctorsSection } from './components/DoctorsSection';
import { FacilitiesAndInsurance } from './components/FacilitiesAndInsurance';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HospitalAssistantDock } from './components/HospitalAssistantDock';
import { LiveServicesStrip } from './components/LiveServicesStrip';
import { LocationAndBookingSection } from './components/LocationAndBookingSection';
import { ECGDivider, ScrollProgressLine } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { SymptomTriageSection } from './components/SymptomTriageSection';
import { Doctor } from './data/hospitalData';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<string | undefined>(undefined);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, []);

  const handleOpenBooking = (preselectedDepartment?: string) => {
    setSelectedDoctor(null);
    setSelectedDepartment(preselectedDepartment);
    setBookingOpen(true);
  };

  const handleSelectDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setSelectedDepartment(undefined);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="never">
      <SmoothScrollProvider paused={bookingOpen}>
        <div className="relative min-h-screen flex flex-col bg-[#EAF3FB] text-[#0A2540] overflow-x-clip">
          <AmbientClinicalBackdrop />
          <ScrollProgressLine />
          <Navbar onOpenBooking={handleOpenBooking} />

          <main className="relative z-10 flex-1">
            <HeroSection onOpenBooking={handleOpenBooking} />
            <LiveServicesStrip />
            <ECGDivider className="max-w-[1200px] mx-auto px-4 sm:px-6" />
            <SymptomTriageSection onBookRecommendation={handleOpenBooking} />
            <SpecialtiesSection onBookDepartment={handleOpenBooking} />
            <DoctorsSection
              onSelectDoctor={handleSelectDoctor}
              onOpenBooking={handleOpenBooking}
            />
            <FacilitiesAndInsurance />
            <LocationAndBookingSection />
            <FaqSection />
          </main>

          <Footer />

          <HospitalAssistantDock onOpenBooking={handleOpenBooking} />

          <AppointmentModal
            isOpen={bookingOpen}
            onClose={() => setBookingOpen(false)}
            initialDepartment={selectedDepartment}
            initialDoctor={selectedDoctor}
          />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
