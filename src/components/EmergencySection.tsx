import { Ambulance, Clock, MapPin, PhoneCall, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { COVERAGE_AREAS, HOSPITAL_INFO } from '../data/hospitalData';

interface EmergencySectionProps {
  onOpenEmergencyModal: () => void;
}

export function EmergencySection({ onOpenEmergencyModal }: EmergencySectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="emergency" className="bg-white py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          {/* Left architectural ICCU image */}
          <div className="relative min-h-[280px] bg-slate-900 lg:col-span-6 lg:min-h-full">
            {!imageError ? (
              <img
                src={HOSPITAL_INFO.iccuImage}
                alt="CritiCare Hospital Bhandup Intensive Cardiac Care Unit and hybrid catheterization suite"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2545] to-rose-900 p-8 text-center">
                <ShieldAlert className="mb-3 h-10 w-10 text-white" />
                <p className="font-display text-lg font-semibold text-white">
                  24×7 ICCU &amp; Trauma Bay
                </p>
              </div>
            )}
          </div>

          {/* Right Emergency Actions & Bhandup Location */}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <p className="text-sm font-semibold text-rose-700">24×7 Emergency &amp; Trauma Access</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl">
              Immediate Care When Every Minute Counts
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Our casualty bay, ICCU telemetry team, and standby ambulances operate continuously
              across Bhandup West, Nahur, Kanjurmarg, and Mulund.
            </p>

            {/* Quick-access emergency hotline buttons */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={HOSPITAL_INFO.primaryEmergencyHref}
                className="flex items-center justify-between rounded-xl bg-rose-700 px-5 py-3.5 text-white shadow-sm transition-colors hover:bg-rose-800"
              >
                <div>
                  <p className="text-xs text-rose-100">Primary Casualty</p>
                  <p className="font-mono text-base font-bold tabular-nums">
                    {HOSPITAL_INFO.primaryEmergencyPhone}
                  </p>
                </div>
                <PhoneCall className="h-5 w-5 shrink-0" />
              </a>

              <a
                href={HOSPITAL_INFO.secondaryEmergencyHref}
                className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-5 py-3.5 text-rose-900 transition-colors hover:bg-rose-100"
              >
                <div>
                  <p className="text-xs text-rose-700">Alternate Desk</p>
                  <p className="font-mono text-base font-bold tabular-nums">
                    {HOSPITAL_INFO.secondaryEmergencyPhone}
                  </p>
                </div>
                <PhoneCall className="h-5 w-5 shrink-0 text-rose-700" />
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenEmergencyModal}
              className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#0F52BA]/30 bg-blue-50 px-5 py-3 text-sm font-semibold text-[#0F52BA] transition-colors hover:bg-blue-100"
            >
              <Ambulance className="h-4 w-4" />
              <span>Request Ambulance Dispatch / SOS Desk</span>
            </button>

            {/* Coverage ETA list */}
            <div className="mt-7 border-t border-slate-200 pt-5">
              <p className="mb-3 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5 text-[#0E7490]" />
                Typical Ambulance Response Windows (Central Suburbs)
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {COVERAGE_AREAS.map((item) => (
                  <div
                    key={item.area}
                    className="flex items-center justify-between gap-2 text-xs text-slate-700"
                  >
                    <span className="truncate">{item.area}</span>
                    <span className="font-mono font-semibold text-[#0F52BA] tabular-nums whitespace-nowrap shrink-0">
                      {item.eta}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hospital Address & Circular Map Icon Link */}
            <div
              id="location"
              className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-5"
            >
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F52BA]" />
                <span>
                  {HOSPITAL_INFO.address}{' '}
                  <span className="text-slate-500">({HOSPITAL_INFO.landmark})</span>
                </span>
              </div>
              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open map in new window"
                aria-label="Open hospital location in map"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0B2545] shadow-xs transition-colors hover:border-[#0F52BA] hover:bg-blue-50 hover:text-[#0F52BA]"
              >
                <MapPin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
