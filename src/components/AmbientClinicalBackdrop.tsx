import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export function AmbientClinicalBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    restDelta: 0.001,
  });

  const stethoscopeScrollY = useTransform(smoothScroll, [0, 1], [-52, 64]);
  const stethoscopeScrollRotate = useTransform(smoothScroll, [0, 1], [-4.5, 6.5]);
  const stethoscopeScrollScale = useTransform(smoothScroll, [0, 0.5, 1], [0.97, 1.05, 0.99]);
  const ecgScrollX = useTransform(smoothScroll, [0, 1], [0, -160]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let wavePhase = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      wavePhase += 0.02;

      // Subtle low-opacity Blue & Mint fluid background waves
      for (let layer = 0; layer < 2; layer++) {
        ctx.beginPath();
        const baseY = layer === 0 ? height * 0.38 : height * 0.74;
        const amp = layer === 0 ? 32 : 26;
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 24) {
          const y =
            baseY +
            Math.sin(x * 0.0042 + wavePhase * (layer === 0 ? 1 : -0.85)) * amp +
            Math.cos(x * 0.002 - wavePhase * 0.55) * 14;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle =
          layer === 0 ? 'rgba(0, 102, 204, 0.065)' : 'rgba(13, 148, 136, 0.065)';
        ctx.fill();
      }

      animFrameId = window.requestAnimationFrame(render);
    };

    animFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#EAF3FB]"
    >
      {/* Calm undulating low-opacity Blue & Mint background waves */}
      <canvas ref={canvasRef} className="block w-full h-full" />

      {/* Continuous sweeping ECG heartbeat trace with horizontal scroll parallax */}
      <motion.svg
        style={{ x: ecgScrollX, willChange: 'transform' }}
        viewBox="0 0 1200 90"
        fill="none"
        className="absolute top-[15%] -left-[8%] w-[124%] h-24 opacity-[0.22]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 45 H220 L235 45 L245 25 L256 66 L270 10 L284 80 L296 36 L308 45 H620 L635 45 L645 25 L656 66 L670 10 L684 80 L696 36 L708 45 H1020 L1035 45 L1045 25 L1056 66 L1070 10 L1084 80 L1096 36 L1108 45 H1200"
          stroke="#0066CC"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ecg-flow"
        />
      </motion.svg>

      {/* Wide Dark Stethoscope spanning full viewport width with scroll parallax + floating breath */}
      <motion.div
        style={{
          y: stethoscopeScrollY,
          rotate: stethoscopeScrollRotate,
          scale: stethoscopeScrollScale,
          willChange: 'transform',
        }}
        className="absolute inset-0 flex items-center justify-center px-1 sm:px-3"
      >
        <motion.div
          style={{ willChange: 'transform' }}
          className="w-full opacity-[0.28]"
          animate={{
            y: [-18, 18, -18],
            rotate: [-1.4, 1.4, -1.4],
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
        <svg
          viewBox="0 0 1440 580"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto max-h-[82vh]"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* LEFT END: Eartips, Binaural Headset & Y-Junction */}
          <g transform="rotate(-16 145 190)">
            {/* Left & Right Dark Eartips */}
            <rect x="64" y="54" width="34" height="22" rx="11" fill="#06182B" />
            <rect x="218" y="54" width="34" height="22" rx="11" fill="#06182B" />

            {/* Dark Steel Binaural Ear Tubes */}
            <path
              d="M84 74 C76 178, 100 248, 158 286"
              stroke="#06182B"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M232 74 C240 178, 216 248, 158 286"
              stroke="#06182B"
              strokeWidth="16"
              strokeLinecap="round"
            />

            {/* Tension Spring Band */}
            <path
              d="M104 176 C136 202, 180 202, 212 176"
              stroke="#0D9488"
              strokeWidth="9"
              strokeLinecap="round"
            />

            {/* Y-Junction Collar */}
            <rect x="142" y="272" width="32" height="44" rx="10" fill="#0A2540" />
            <rect x="146" y="286" width="24" height="14" rx="4" fill="#0D9488" />
          </g>

          {/* FULL-WIDTH SWEEPING DARK ACOUSTIC TUBING */}
          <path
            d="M188 308 C220 515, 515 555, 765 405 C1005 262, 1185 495, 1298 318"
            stroke="#06182B"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <path
            d="M188 308 C220 515, 515 555, 765 405 C1005 262, 1185 495, 1298 318"
            stroke="#0066CC"
            strokeWidth="8"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <path
            d="M188 308 C220 515, 515 555, 765 405 C1005 262, 1185 495, 1298 318"
            stroke="#5EEAD4"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="animate-ecg-flow"
          />

          {/* RIGHT END: Stem & Large Dark Diaphragm Chest-Piece */}
          <path
            d="M1298 318 L1318 260"
            stroke="#06182B"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <circle cx="1330" cy="212" r="78" fill="#06182B" />
          <circle cx="1330" cy="212" r="62" fill="#0A2540" />
          <circle cx="1330" cy="212" r="48" stroke="#0D9488" strokeWidth="7" fill="#13385C" />
          <circle cx="1330" cy="212" r="24" fill="#0D9488" />
          <circle cx="1330" cy="212" r="10" fill="#99F6E4" />
        </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
