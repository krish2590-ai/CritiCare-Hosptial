import { Activity, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DEPARTMENTS, DIRECTORY_SERVICES } from '../data/hospitalData';
import { DEPARTMENT_THEMES, SERVICE_ICON_THEMES } from '../data/departmentTheme';
import { DepartmentId } from '../types/hospital';

interface DepartmentDirectoryProps {
  initialDepartmentId?: DepartmentId;
  onSelectDepartmentForBooking: (departmentId: DepartmentId) => void;
  onViewDoctorsByDepartment: (departmentId: DepartmentId) => void;
}

export function DepartmentDirectory({
  initialDepartmentId = 'cardiology',
  onSelectDepartmentForBooking,
  onViewDoctorsByDepartment,
}: DepartmentDirectoryProps) {
  const [activeDeptId, setActiveDeptId] = useState<DepartmentId>(initialDepartmentId);

  useEffect(() => {
    setActiveDeptId(initialDepartmentId);
  }, [initialDepartmentId]);

  const activeDept = DEPARTMENTS.find((d) => d.id === activeDeptId) ?? DEPARTMENTS[0];
  const activeTheme = DEPARTMENT_THEMES[activeDept.id];
  const ActiveIcon = activeTheme.icon;

  return (
    <section id="departments" className="bg-white py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-slate-600">
          Select a speciality below to review clinical capabilities, readiness metrics, and book an
          appointment directly with its team.
        </p>

        {/* Fortis-inspired Soft-Color Specialty Grid Tabs */}
        <div
          role="tablist"
          aria-label="Hospital specialities"
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {DEPARTMENTS.map((dept) => {
            const theme = DEPARTMENT_THEMES[dept.id];
            const Icon = theme.icon;
            const isActive = dept.id === activeDeptId;
            return (
              <button
                key={dept.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDeptId(dept.id)}
                className={`group flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left transition-all duration-150 ${
                  isActive
                    ? `${theme.activeTab} shadow-sm`
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-[#F8FAFC] hover:border-slate-300'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${theme.circleBg} ${theme.circleText}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="truncate text-sm font-semibold">{dept.shortName}</span>
                </span>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? theme.accentText : 'text-slate-300 group-hover:text-slate-500'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Featured 2-Column Detail Panel tinted softly to match active specialty */}
        <div
          role="tabpanel"
          className={`mt-6 grid grid-cols-1 gap-8 rounded-2xl border p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:p-10 ${activeTheme.softBorder} bg-white`}
        >
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${activeTheme.circleBg} ${activeTheme.circleText}`}
                >
                  <ActiveIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className={`text-xs font-semibold ${activeTheme.accentText}`}>
                    {activeDept.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {activeDept.floor} · {activeDept.timings}
                  </p>
                </div>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-[#0B2545] sm:text-3xl">
                {activeDept.headline}
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                {activeDept.description}
              </p>

              <p className={`mt-6 text-xs font-semibold tracking-wider uppercase ${activeTheme.accentText}`}>
                Core Procedures &amp; Clinical Readiness
              </p>
              <ul className="mt-3 space-y-2.5">
                {activeDept.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${activeTheme.circleText}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onSelectDepartmentForBooking(activeDept.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shadow-sm transition-colors ${activeTheme.buttonBg}`}
              >
                <span>Book {activeDept.shortName} Visit</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewDoctorsByDepartment(activeDept.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B2545] whitespace-nowrap transition-colors hover:border-[#0F52BA] hover:text-[#0F52BA]"
              >
                <span>View {activeDept.shortName} Doctors</span>
              </button>
            </div>
          </div>

          {/* Right softly-tinted metrics panel */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div
              className={`divide-y divide-slate-200/80 rounded-xl border px-6 py-2 ${activeTheme.softBorder} ${activeTheme.softBg}`}
            >
              {activeDept.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between gap-4 py-5"
                >
                  <span className="text-sm font-medium text-slate-700">{metric.label}</span>
                  <span className={`font-mono text-xl font-bold tabular-nums sm:text-2xl ${activeTheme.accentText}`}>
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <Activity className={`h-4 w-4 ${activeTheme.circleText}`} />
              <span>Integrated with 24×7 pathology, imaging, and emergency escalation desk.</span>
            </div>
          </div>
        </div>

        {/* Services & Diagnostics Directory with soft distinct category medallions */}
        <div className="mt-12">
          <div>
            <h3 className="font-display text-xl font-bold text-[#0B2545]">
              Hospital Services &amp; Diagnostic Directory
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Round-the-clock support units and preventive care desks.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIRECTORY_SERVICES.map((service) => {
              const sTheme = SERVICE_ICON_THEMES[service.id] ?? {
                icon: Activity,
                circleBg: 'bg-slate-100',
                circleText: 'text-slate-700',
              };
              const Icon = sTheme.icon;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectDepartmentForBooking(service.departmentId)}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-slate-300 hover:bg-[#F8FAFC] hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${sTheme.circleBg} ${sTheme.circleText}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-600" />
                    </div>
                    <p className="mt-3 text-xs font-medium text-slate-500">
                      {service.category} · {service.availability}
                    </p>
                    <h4 className="mt-1 font-display text-base font-semibold text-[#0B2545]">
                      {service.name}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
