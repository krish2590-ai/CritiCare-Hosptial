import { Mail, MapPin, PhoneCall } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { AppPage } from './HomePage';

interface FooterProps {
  onNavigate: (page: AppPage) => void;
  onOpenQuickEmergencyPopup: () => void;
}

export function Footer({ onNavigate, onOpenQuickEmergencyPopup }: FooterProps) {
  return (
    <footer className="bg-[#0B2545] text-blue-100/85">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-white">
              {HOSPITAL_INFO.brandName}
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-blue-100/80 sm:text-sm">
              Multispecialty &amp; 24×7 critical care showcase designed for CritiCare Hospital
              Bhandup West, Mumbai.
            </p>
            <p className="mt-3 flex items-start gap-2 text-xs text-blue-100/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
              <span>{HOSPITAL_INFO.address}</span>
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={HOSPITAL_INFO.primaryEmergencyHref}
                title={`Call ${HOSPITAL_INFO.primaryEmergencyPhone}`}
                aria-label={`Call ${HOSPITAL_INFO.primaryEmergencyPhone}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-rose-700 hover:border-rose-700"
              >
                <PhoneCall className="h-4 w-4" />
              </a>
              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open map in new window"
                aria-label="Open hospital location in map"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#0B2545]"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-white uppercase">Pages</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button type="button" onClick={() => onNavigate('departments')} className="cursor-pointer hover:text-white">
                  Departments
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('doctors')} className="cursor-pointer hover:text-white">
                  Doctors Directory
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('lab-tests')} className="cursor-pointer hover:text-white">
                  Blood Tests &amp; Offers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('book')} className="cursor-pointer hover:text-white">
                  Book Appointment
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('portal')} className="cursor-pointer hover:text-white">
                  Patient Portal
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-white uppercase">
              24×7 Contact Desk
            </p>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={HOSPITAL_INFO.primaryEmergencyHref}
                  className="inline-flex items-center gap-2 font-mono text-rose-200 tabular-nums hover:text-white"
                >
                  <PhoneCall className="h-4 w-4" />
                  {HOSPITAL_INFO.primaryEmergencyPhone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="inline-flex items-center gap-2 text-blue-100 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-sky-300" />
                  {HOSPITAL_INFO.email}
                </a>
              </li>
            </ul>
            <button
              type="button"
              onClick={onOpenQuickEmergencyPopup}
              className="mt-4 cursor-pointer rounded-lg border border-rose-300/50 bg-rose-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-600"
            >
              Quick Emergency Pop-up
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/15 pt-5 text-xs text-blue-200/80 sm:flex-row">
          <p>© {new Date().getFullYear()} {HOSPITAL_INFO.fullName}. Sample Website Preview.</p>
          <p>For active medical emergencies, dial 108 or {HOSPITAL_INFO.primaryEmergencyPhone}.</p>
        </div>
      </div>
    </footer>
  );
}
