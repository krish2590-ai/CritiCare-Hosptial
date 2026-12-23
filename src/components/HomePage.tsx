import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  Gift,
  MapPin,
  PhoneCall,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  TestTube2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_ROTATING_PHRASES, HOSPITAL_INFO } from '../data/hospitalData';

export type AppPage =
  | 'home'
  | 'departments'
  | 'doctors'
  | 'lab-tests'
  | 'book'
  | 'emergency'
  | 'portal';

interface HomePageProps {
  onNavigate: (page: AppPage) => void;
  onOpenQuickEmergencyPopup: () => void;
  onBookFeaturedOffer: () => void;
  confirmedCount: number;
}

export function HomePage({
  onNavigate,
  onOpenQuickEmergencyPopup,
  onBookFeaturedOffer,
  confirmedCount,
}: HomePageProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [offerPopupOpen, setOfferPopupOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_PHRASES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  const optionCards: Array<{
    id: AppPage;
    title: string;
    meta: string;
    description: string;
    icon: typeof Building2;
    circleClass: string;
    hoverBorderClass: string;
  }> = [
    {
      id: 'book',
      title: 'Book Appointment',
      meta: `${confirmedCount} saved booking${confirmedCount === 1 ? '' : 's'}`,
      description: 'Doctor OPD visits, blood tests, and optional advance payment desk.',
      icon: CalendarCheck,
      circleClass: 'bg-sky-100/85 text-sky-700',
      hoverBorderClass: 'hover:border-sky-300',
    },
    {
      id: 'departments',
      title: 'Specialities & Units',
      meta: '6 Centres · 8 Services',
      description: 'Cardiology & ICCU, Trauma, Orthopedics, Neurology, Gynecology & Dialysis.',
      icon: Building2,
      circleClass: 'bg-violet-100/85 text-violet-700',
      hoverBorderClass: 'hover:border-violet-300',
    },
    {
      id: 'doctors',
      title: 'Doctors Directory',
      meta: 'Names, Ages & Fees',
      description: 'Search specialists, inspect consultation schedules, and reserve a slot.',
      icon: Stethoscope,
      circleClass: 'bg-teal-100/85 text-teal-700',
      hoverBorderClass: 'hover:border-teal-300',
    },
    {
      id: 'lab-tests',
      title: 'Blood Tests & Offers',
      meta: 'Free Acupuncture Scheme',
      description: 'Individual blood test charges, home collection, and full-body checkup offers.',
      icon: TestTube2,
      circleClass: 'bg-emerald-100/85 text-emerald-700',
      hoverBorderClass: 'hover:border-emerald-300',
    },
    {
      id: 'emergency',
      title: '24×7 Emergency & Map',
      meta: HOSPITAL_INFO.primaryEmergencyPhone,
      description: 'Casualty hotlines, ambulance dispatch, ETAs, and Google Maps directions.',
      icon: PhoneCall,
      circleClass: 'bg-rose-100/85 text-rose-700',
      hoverBorderClass: 'hover:border-rose-300',
    },
    {
      id: 'portal',
      title: 'Patient Portal',
      meta: 'Reports & Receipts',
      description: 'Login to view booked appointments, payment receipts, and lab results.',
      icon: ShieldCheck,
      circleClass: 'bg-fuchsia-100/85 text-fuchsia-700',
      hoverBorderClass: 'hover:border-fuchsia-300',
    },
  ];

  return (
    <div className="bg-white">
      {/* Compact Split Hero */}
      <section className="hero-clinical-bg border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-3 text-sm font-semibold text-[#0E7490]">
                Mumbai · 24×7 Multispecialty Hospital
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.09] tracking-tight text-[#0B2545]">
                Trusted Critical Care
                <span className="mt-1 block text-[#0F52BA]">
                  {HERO_ROTATING_PHRASES[phraseIndex]}
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                Choose any option below to open its dedicated page—book doctor visits, check blood
                test rates and health schemes, reach 24×7 emergency care, or sign in to the Patient
                Portal.
              </p>

              {/* Fortis-style compact circular Call + Map pin icon buttons & Find a Doctor */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={HOSPITAL_INFO.primaryEmergencyHref}
                  title={`Call ${HOSPITAL_INFO.primaryEmergencyPhone}`}
                  aria-label={`Call ${HOSPITAL_INFO.primaryEmergencyPhone}`}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B2545] shadow-xs transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                >
                  <PhoneCall className="h-4 w-4" />
                </a>
                <a
                  href={HOSPITAL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open map in new window"
                  aria-label="Open hospital location in map"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B2545] shadow-xs transition-colors hover:border-[#0F52BA]/50 hover:bg-blue-50 hover:text-[#0F52BA]"
                >
                  <MapPin className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('doctors')}
                  className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50/80 px-5 py-2.5 text-sm font-semibold text-[#0B2545] whitespace-nowrap transition-colors hover:bg-rose-100"
                >
                  Find a Doctor
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('book')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0F52BA] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition-colors hover:bg-[#0B3D8F]"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#0E7490]" />
                  42 ICU &amp; ICCU Beds
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#0E7490]" />
                  Cashless TPA Support
                </span>
                <button
                  type="button"
                  onClick={() => setOfferPopupOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
                >
                  <Gift className="h-4 w-4" />
                  Free Acupuncture Offer
                </button>
              </div>
            </div>

            <div className="relative flex flex-col lg:col-span-6">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg min-h-[260px] sm:min-h-[340px] lg:min-h-full">
                {!imageError ? (
                  <img
                    src={HOSPITAL_INFO.heroImage}
                    alt="CritiCare Hospital diagnostic specialist reviewing cardiac and anatomy imaging"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2545] to-[#0E7490] p-8 text-center">
                    <ShieldAlert className="mb-3 h-10 w-10 text-white" />
                    <p className="font-display text-lg font-semibold text-white">
                      CritiCare Diagnostic Command
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                />

                <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-xl">
                  <p className="text-xs font-medium text-slate-600">Emergency Triage Response</p>
                  <p className="mt-0.5 font-mono text-xl font-bold text-[#0F52BA] tabular-nums sm:text-2xl">
                    &lt; 4 Min
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Fortis-inspired 4-column Soft Pastel KPI Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-violet-200/80 bg-violet-50/70 p-5">
              <p className="font-display text-sm font-bold tracking-wide text-[#0B2545] uppercase">
                24×7 Critical &amp; ICCU Care
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Lab · Pharmacy · Trauma Stabilization
              </p>
            </div>
            <div className="rounded-xl border border-lime-200/90 bg-lime-50/75 p-5">
              <p className="font-mono text-2xl font-bold text-[#0B2545] tabular-nums">42+</p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">ICU &amp; Telemetry Beds</p>
            </div>
            <div className="rounded-xl border border-sky-200/90 bg-sky-50/75 p-5">
              <p className="font-mono text-2xl font-bold text-[#0B2545] tabular-nums">28+</p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">
                Specialist Consultants
              </p>
            </div>
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/70 p-5">
              <p className="font-mono text-2xl font-bold text-[#0B2545] tabular-nums">&lt; 4 Min</p>
              <p className="mt-0.5 text-xs font-medium text-slate-600">
                Emergency Triage Window
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Dedicated-Page Option Hub (no long scrolling wall!) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0B2545]">
              Explore CritiCare Services
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Tap any option to open its dedicated page.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={HOSPITAL_INFO.primaryEmergencyHref}
              title={`Call ${HOSPITAL_INFO.primaryEmergencyPhone}`}
              aria-label={`Call ${HOSPITAL_INFO.primaryEmergencyPhone}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              <PhoneCall className="h-4 w-4" />
            </a>
            <a
              href={HOSPITAL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open map in new window"
              aria-label="Open hospital location in map"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#0F52BA]/50 hover:bg-blue-50 hover:text-[#0F52BA]"
            >
              <MapPin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {optionCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-all duration-150 hover:shadow-md ${card.hoverBorderClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${card.circleClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                      {card.meta}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B2545] group-hover:text-[#0F52BA]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F52BA]">
                  <span>Open page</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Split Health Scheme Pop-up (triggered by user click, inspired by Reference Screenshot #2) */}
      {offerPopupOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="offer-popup-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/55 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <button
              type="button"
              aria-label="Close offer pop-up"
              onClick={() => setOfferPopupOpen(false)}
              className="absolute right-3 top-3 z-10 cursor-pointer rounded-lg bg-white/15 p-2 text-white hover:bg-white/25 md:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="p-7 sm:p-8 md:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-[#0E7490] uppercase">
                  Preventive Wellness Scheme
                </p>
                <h2
                  id="offer-popup-title"
                  className="mt-2 font-display text-2xl font-bold text-[#0B2545]"
                >
                  Full Body Checkup + Free Acupuncture Therapy
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Book our 72-parameter Master Full Body Checkup for{' '}
                  <strong className="font-mono text-[#0B2545]">₹2,999</strong> (MRP ₹5,200) and
                  receive one complimentary acupuncture / acupressure session worth ₹800.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setOfferPopupOpen(false);
                      onBookFeaturedOffer();
                    }}
                    className="cursor-pointer rounded-lg bg-[#0F52BA] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3D8F]"
                  >
                    Book This Offer
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOfferPopupOpen(false);
                      onNavigate('lab-tests');
                    }}
                    className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0B2545] hover:border-[#0F52BA]"
                  >
                    See All Rates
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-gradient-to-br from-[#0F52BA] to-[#0B2545] p-7 text-white md:col-span-5">
                <p className="font-display text-lg font-bold">{HOSPITAL_INFO.brandName}</p>
                <div className="my-6">
                  <p className="text-xs font-medium text-blue-100">Offer Price</p>
                  <p className="mt-1 font-mono text-3xl font-bold tabular-nums">₹2,999</p>
                  <p className="mt-1 text-xs font-semibold text-emerald-300">
                    FREE Acupuncture Included
                  </p>
                </div>
                <p className="text-xs text-blue-100/80">Same-day report · Home pickup available</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
