import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export const SETTLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-1 z-50 origin-left bg-gradient-to-r from-[#0066CC] via-[#0D9488] to-[#10B981]"
      style={{ scaleX }}
    />
  );
}

interface ScrollParallaxSectionProps {
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
}

export function ScrollParallaxLayer({
  children,
  className = '',
  offsetY = 34,
}: ScrollParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 0.4, 1], [offsetY, 0, -offsetY * 0.45]);
  const scale = useTransform(smoothProgress, [0, 0.25, 0.85, 1], [0.975, 1, 1, 0.99]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  );
}

export function ECGDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden py-3 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-10 text-[#0D9488]"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="24" x2="1200" y2="24" stroke="#CBD5E1" strokeWidth="1" />
        <path
          d="M0 24 H220 L232 24 L240 16 L248 24 L258 24 L265 31 L276 5 L287 39 L296 20 L304 24 H585 L598 24 L606 16 L614 24 L624 24 L631 31 L642 5 L653 39 L662 20 L670 24 H940 L952 24 L960 16 L968 24 L978 24 L985 31 L996 5 L1007 39 L1016 20 L1024 24 H1200"
          stroke="#CBD5E1"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0 24 H220 L232 24 L240 16 L248 24 L258 24 L265 31 L276 5 L287 39 L296 20 L304 24 H585 L598 24 L606 16 L614 24 L624 24 L631 31 L642 5 L653 39 L662 20 L670 24 H940 L952 24 L960 16 L968 24 L978 24 L985 31 L996 5 L1007 39 L1016 20 L1024 24 H1200"
          stroke="url(#ecg-mint-blue)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ecg-flow"
        />
        <defs>
          <linearGradient id="ecg-mint-blue" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0066CC" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#0066CC" stopOpacity="1" />
            <stop offset="55%" stopColor="#10B981" stopOpacity="1" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0.45" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({ src, alt, fallbackTitle, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#EEF6FF] border border-[#D6ECE6] text-[#0A2540] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg className="w-10 h-10 text-[#0066CC] mb-3" viewBox="0 0 36 36" fill="none">
          <rect x="14" y="5" width="8" height="26" rx="2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
          <rect x="5" y="14" width="26" height="8" rx="2" fill="#0D9488" fillOpacity="0.2" stroke="#0D9488" strokeWidth="1.5" />
        </svg>
        <span className="font-display text-base font-semibold text-center text-[#0A2540]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
