import { ArrowRight, Check, PhoneCall, ShieldAlert } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_ROTATING_PHRASES, HOSPITAL_INFO } from '../data/hospitalData';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onOpenEmergency: () => void;
  onOpenPortal: () => void;
  confirmedCount: number;
}

export function HeroSection({
  onOpenBooking,
  onOpenEmergency,
  onOpenPortal,
  confirmedCount,
}: HeroSectionProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_PHRASES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="hero-clinical-bg border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        {/* Split 2-column Hero matching crisp white medical editorial layout */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Value proposition & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-semibold text-[#0E7490]">
              Bhandup West, Mumbai · 24×7 Multispecialty &amp; Critical Care
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.75rem)] font-bold leading-[1.09] tracking-tight text-[#0B2545]">
              Trusted Critical Care
              <span className="mt-1 block text-[#0F52BA]">
                {HERO_ROTATING_PHRASES[phraseIndex]}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Comprehensive cardiac, trauma, orthopedic, and neurological care at Sahajivan Heights,
              Jangal Mangal Road. Book specialist consultations, schedule blood tests with home
              collection, or reach our 24×7 emergency desk instantly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0F52BA] px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition-colors duration-200 hover:bg-[#0B3D8F]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenEmergency}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-6 py-3.5 text-sm font-semibold text-rose-700 whitespace-nowrap transition-colors duration-200 hover:bg-rose-700 hover:border-rose-700 hover:text-white"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Emergency 24×7</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#0E7490]" />
                Dedicated ICCU &amp; Ventilators
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#0E7490]" />
                Cashless TPA &amp; Mediclaim
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#0E7490]" />
                Same-Day Diagnostics
              </span>
            </div>
          </div>

          {/* Right column: Clean framed medical visual + crisp white floating metric card */}
          <div className="relative flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg min-h-[300px] sm:min-h-[380px] lg:min-h-full">
              {!imageError ? (
                <img
                  src={HOSPITAL_INFO.heroImage}
                  alt="CritiCare Hospital diagnostic specialist reviewing cardiac and human anatomy imaging"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2545] to-[#0E7490] p-8 text-center">
                  <ShieldAlert className="mb-3 h-10 w-10 text-white" />
                  <p className="font-display text-lg font-semibold text-white">
                    CritiCare Diagnostic Command
                  </p>
                  <p className="mt-1 text-sm text-blue-100">
                    24×7 telemetry monitoring and rapid emergency triage
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
              />

              {/* Clean white floating metric card matching screenshot #3 reference */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xl">
                <p className="text-xs font-medium text-slate-600">
                  Average Emergency Triage Response
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#0F52BA] tabular-nums sm:text-3xl">
                  &lt; 4 Min
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Quick Access & Hospital Metrics Strip */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 shadow-sm sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          <a
            href={HOSPITAL_INFO.primaryEmergencyHref}
            className="group flex flex-col justify-between bg-white p-6 transition-colors hover:bg-rose-50/60"
          >
            <p className="text-xs font-semibold text-rose-700">24×7 Emergency Hotline</p>
            <p className="mt-2 font-mono text-xl font-bold text-[#0B2545] tabular-nums transition-colors group-hover:text-rose-700">
              {HOSPITAL_INFO.primaryEmergencyPhone}
            </p>
            <p className="mt-1 text-xs text-slate-500">Tap to call casualty desk now</p>
          </a>

          <div className="flex flex-col justify-between bg-white p-6">
            <p className="text-xs font-medium text-slate-500">Critical &amp; ICCU Capacity</p>
            <p className="mt-2 font-mono text-xl font-bold text-[#0F52BA] tabular-nums">
              42 Beds
            </p>
            <p className="mt-1 text-xs text-slate-500">Ventilator &amp; telemetry equipped</p>
          </div>

          <a
            href="#book-appointment"
            className="group flex flex-col justify-between bg-white p-6 transition-colors hover:bg-blue-50/50"
          >
            <p className="text-xs font-medium text-slate-500">Online Appointment Desk</p>
            <p className="mt-2 font-mono text-xl font-bold text-[#0B2545] tabular-nums transition-colors group-hover:text-[#0F52BA]">
              Same-Day OPD
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {confirmedCount} active booking{confirmedCount === 1 ? '' : 's'} saved locally
            </p>
          </a>

          <button
            type="button"
            onClick={onOpenPortal}
            className="group flex cursor-pointer flex-col justify-between bg-white p-6 text-left transition-colors hover:bg-blue-50/50"
          >
            <p className="text-xs font-medium text-slate-500">Digital Health Access</p>
            <p className="mt-2 font-mono text-xl font-bold text-[#0B2545] tabular-nums transition-colors group-hover:text-[#0F52BA]">
              Patient Portal
            </p>
            <p className="mt-1 text-xs text-slate-500">Reports, receipts &amp; prescriptions</p>
          </button>
        </div>
      </div>
    </section>
  );
}
