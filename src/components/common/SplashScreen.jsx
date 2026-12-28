import { useEffect, useState } from 'react';
import companyLogo from '../../assets/company-logo.png';

/**
 * Branded splash screen shown on initial app launch with logo,
 * company name below it, and an animated loading bar.
 */
export function SplashScreen({ onComplete, durationMs = 2200 }) {
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const start = Date.now();
    const interval = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgress(Math.max(12, pct));
      if (elapsed >= durationMs) {
        window.clearInterval(interval);
        onComplete();
      }
    }, 40);

    return () => window.clearInterval(interval);
  }, [durationMs, onComplete]);

  return (
    <div className="flex min-h-full flex-col items-center justify-between bg-gradient-to-b from-[#E5F2FC] via-[#F7FAFD] to-white px-8 py-16 text-center">
      <div />

      <div className="flex w-full max-w-[260px] flex-col items-center">
        <img
          src={companyLogo}
          alt="Ayush Life Healthcare"
          className="h-24 w-auto object-contain select-none"
        />

        <div className="mt-4 flex flex-col items-center leading-none select-none">
          <span className="text-[24px] font-extrabold tracking-tight text-[#1A3586]">
            AYUSH LIFE
          </span>
          <span className="mt-1 text-[11px] font-semibold tracking-[0.34em] text-[#179AD5]">
            HEALTHCARE
          </span>
        </div>

        {/* Loading Bar */}
        <div className="mt-8 w-full">
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-[#DCEBF7]"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Loading application"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#087DBB] to-[#65B5E8] transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] font-semibold text-[#087DBB]">
            Preparing your care workspace...
          </p>
        </div>
      </div>

      <p className="text-[11px] font-medium text-[#64748B]">
        Compassionate Elderly Care Platform
      </p>
    </div>
  );
}
