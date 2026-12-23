import {
  ChevronDown,
  ChevronRight,
  Gift,
  HeartPulse,
  Menu,
  Sparkles,
  TestTube2,
  UserCheck,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DEPARTMENTS, HOSPITAL_INFO } from '../data/hospitalData';
import { DEPARTMENT_THEMES } from '../data/departmentTheme';
import { BookingCategory, DepartmentId } from '../types/hospital';
import { AppPage } from './HomePage';

interface DropdownLink {
  label: string;
  action: () => void;
  icon?: typeof HeartPulse;
  circleBg?: string;
  circleText?: string;
}

interface NavbarProps {
  activePage: AppPage;
  onNavigate: (page: AppPage) => void;
  onOpenDepartment: (departmentId: DepartmentId) => void;
  onOpenDoctorsByDepartment: (departmentId: DepartmentId | 'all') => void;
  onOpenBookingCategory: (category: BookingCategory, labPackageId?: string) => void;
  onOpenQuickEmergencyPopup: () => void;
}

type MenuKey = 'departments' | 'patients' | 'diagnostics' | null;

export function Navbar({
  activePage,
  onNavigate,
  onOpenDepartment,
  onOpenDoctorsByDepartment,
  onOpenBookingCategory,
  onOpenQuickEmergencyPopup,
}: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
  };

  // Fortis-style soft-colored specialty links with unique icon circles
  const specialtyLinks: DropdownLink[] = DEPARTMENTS.map((dept) => {
    const theme = DEPARTMENT_THEMES[dept.id];
    return {
      label: dept.name,
      icon: theme.icon,
      circleBg: theme.circleBg,
      circleText: theme.circleText,
      action: () => onOpenDepartment(dept.id),
    };
  });

  const patientLinks: DropdownLink[] = [
    { label: 'Find a Doctor', action: () => onOpenDoctorsByDepartment('all') },
    { label: 'Emergency Hotline & Ambulance', action: () => onNavigate('emergency') },
    { label: 'Book Appointment', action: () => onOpenBookingCategory('doctor') },
    { label: 'Hospital Location & Map', action: () => onNavigate('emergency') },
    { label: 'Online Advance Payment Desk', action: () => onOpenBookingCategory('doctor') },
    { label: 'OPD Timings & Schedules', action: () => onOpenDoctorsByDepartment('all') },
    { label: 'Online Reports Portal', action: () => onNavigate('portal') },
    { label: 'Blood Test & Imaging Rates', action: () => onNavigate('lab-tests') },
  ];

  const diagnosticLinks: DropdownLink[] = [
    {
      label: 'Full Body + Free Acupuncture',
      icon: Gift,
      circleBg: 'bg-emerald-100/80',
      circleText: 'text-emerald-700',
      action: () => onOpenBookingCategory('lab', 'pkg-full-body'),
    },
    {
      label: 'Advanced Cardiac Checkup',
      icon: HeartPulse,
      circleBg: 'bg-rose-100/80',
      circleText: 'text-rose-700',
      action: () => onOpenBookingCategory('lab', 'pkg-cardiac-wellness'),
    },
    {
      label: 'Senior Citizen Care Package',
      icon: UserCheck,
      circleBg: 'bg-teal-100/80',
      circleText: 'text-teal-700',
      action: () => onOpenBookingCategory('lab', 'pkg-senior-care'),
    },
    {
      label: 'Women’s Health & Hormone',
      icon: Sparkles,
      circleBg: 'bg-fuchsia-100/80',
      circleText: 'text-fuchsia-700',
      action: () => onOpenBookingCategory('lab', 'pkg-womens-health'),
    },
    {
      label: 'Individual Blood Test Rates',
      icon: TestTube2,
      circleBg: 'bg-sky-100/80',
      circleText: 'text-sky-700',
      action: () => onNavigate('lab-tests'),
    },
    {
      label: 'Home Sample Collection',
      icon: TestTube2,
      circleBg: 'bg-violet-100/80',
      circleText: 'text-violet-700',
      action: () => onOpenBookingCategory('lab'),
    },
  ];

  const toggleMenu = (key: MenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const renderSoftIconMenu = (items: DropdownLink[], wide = false) => (
    <div
      role="menu"
      className={`absolute left-0 top-full z-50 mt-0 rounded-b-2xl border border-t-2 border-slate-200 border-t-[#0F52BA] bg-white p-4 shadow-2xl ${
        wide ? 'w-[540px] max-w-[92vw]' : 'w-[480px] max-w-[92vw]'
      }`}
    >
      <div className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              onClick={() => {
                closeAll();
                item.action();
              }}
              className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-[#F4F7FA]"
            >
              <span className="flex min-w-0 items-center gap-3">
                {Icon && (
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-150 group-hover:scale-105 ${
                      item.circleBg ?? 'bg-slate-100'
                    } ${item.circleText ?? 'text-slate-700'}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                )}
                <span className="truncate text-sm font-medium text-slate-800 group-hover:text-[#0B2545]">
                  {item.label}
                </span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F52BA]" />
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white shadow-xs"
    >
      {/* Main Single-Row Header */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            closeAll();
            onNavigate('home');
          }}
          className="cursor-pointer font-display text-xl font-bold tracking-tight text-[#0B2545] whitespace-nowrap shrink-0 transition-colors hover:text-[#0F52BA]"
        >
          {HOSPITAL_INFO.brandName}
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex h-full items-center gap-6 text-sm font-medium"
        >
          <div
            className="relative flex h-full items-center"
            onMouseEnter={() => setOpenMenu('departments')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'departments'}
              onClick={() => toggleMenu('departments')}
              className={`inline-flex h-full cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                openMenu === 'departments' || activePage === 'departments'
                  ? 'border-[#0F52BA] font-semibold text-[#0F52BA]'
                  : 'border-transparent text-slate-700 hover:text-[#0B2545]'
              }`}
            >
              <span>Specialities</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openMenu === 'departments' && renderSoftIconMenu(specialtyLinks, true)}
          </div>

          <div
            className="relative flex h-full items-center"
            onMouseEnter={() => setOpenMenu('patients')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'patients'}
              onClick={() => toggleMenu('patients')}
              className={`inline-flex h-full cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                openMenu === 'patients' ||
                activePage === 'doctors' ||
                activePage === 'portal' ||
                activePage === 'emergency'
                  ? 'border-[#0F52BA] font-semibold text-[#0F52BA]'
                  : 'border-transparent text-slate-700 hover:text-[#0B2545]'
              }`}
            >
              <span>Patients &amp; Visitors</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openMenu === 'patients' && renderSoftIconMenu(patientLinks)}
          </div>

          <div
            className="relative flex h-full items-center"
            onMouseEnter={() => setOpenMenu('diagnostics')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'diagnostics'}
              onClick={() => toggleMenu('diagnostics')}
              className={`inline-flex h-full cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                openMenu === 'diagnostics' || activePage === 'lab-tests'
                  ? 'border-[#0F52BA] font-semibold text-[#0F52BA]'
                  : 'border-transparent text-slate-700 hover:text-[#0B2545]'
              }`}
            >
              <span>Tests &amp; Offers</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openMenu === 'diagnostics' && renderSoftIconMenu(diagnosticLinks, true)}
          </div>

          <button
            type="button"
            onClick={() => {
              closeAll();
              onNavigate('doctors');
            }}
            className={`inline-flex h-full cursor-pointer items-center whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activePage === 'doctors'
                ? 'border-[#0F52BA] font-semibold text-[#0F52BA]'
                : 'border-transparent text-slate-700 hover:text-[#0B2545]'
            }`}
          >
            Doctors
          </button>

          <button
            type="button"
            onClick={() => {
              closeAll();
              onNavigate('portal');
            }}
            className={`inline-flex h-full cursor-pointer items-center whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activePage === 'portal'
                ? 'border-[#0F52BA] font-semibold text-[#0F52BA]'
                : 'border-transparent text-slate-700 hover:text-[#0B2545]'
            }`}
          >
            Patient Portal
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeAll();
              onOpenBookingCategory('doctor');
            }}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#0F52BA] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors hover:bg-[#0B3D8F]"
          >
            Book Appointment
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300 text-slate-700 md:hidden hover:border-[#0F52BA] hover:text-[#0B2545]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile structured dropdown menu with soft specialty icon circles */}
      {mobileMenuOpen && (
        <div className="max-h-[78vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-xl md:hidden">
          <div className="space-y-4 text-sm">
            <div>
              <p className="mb-2 px-1 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Specialities
              </p>
              <div className="grid grid-cols-1 gap-1">
                {specialtyLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        closeAll();
                        item.action();
                      }}
                      className="flex items-center justify-between rounded-xl px-2 py-2 text-left text-sm font-medium text-slate-800 hover:bg-[#F4F7FA]"
                    >
                      <span className="flex items-center gap-3">
                        {Icon && (
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${item.circleBg} ${item.circleText}`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                        )}
                        {item.label}
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onNavigate('doctors');
                }}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-left text-xs font-semibold text-slate-800"
              >
                Doctors Directory
              </button>
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onNavigate('lab-tests');
                }}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-left text-xs font-semibold text-slate-800"
              >
                Blood Tests &amp; Offers
              </button>
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onNavigate('portal');
                }}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-left text-xs font-semibold text-slate-800"
              >
                Patient Portal
              </button>
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onNavigate('emergency');
                }}
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-left text-xs font-semibold text-rose-700"
              >
                Emergency &amp; Map
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onOpenBookingCategory('doctor');
                }}
                className="rounded-lg bg-[#0F52BA] px-3 py-3 text-xs font-semibold text-white"
              >
                Book Appointment
              </button>
              <button
                type="button"
                onClick={() => {
                  closeAll();
                  onOpenQuickEmergencyPopup();
                }}
                className="rounded-lg bg-rose-700 px-3 py-3 text-xs font-semibold text-white"
              >
                Emergency Pop-up
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
