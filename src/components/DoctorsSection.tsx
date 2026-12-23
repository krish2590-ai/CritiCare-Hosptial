import { Calendar, Search, UserRound } from 'lucide-react';
import { useState } from 'react';
import { DEPARTMENTS, DOCTORS } from '../data/hospitalData';
import { DepartmentId, Doctor } from '../types/hospital';

interface DoctorsSectionProps {
  selectedDepartmentFilter: DepartmentId | 'all';
  onChangeDepartmentFilter: (filter: DepartmentId | 'all') => void;
  onBookDoctor: (doctor: Doctor) => void;
}

export function DoctorsSection({
  selectedDepartmentFilter,
  onChangeDepartmentFilter,
  onBookDoctor,
}: DoctorsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesDept =
      selectedDepartmentFilter === 'all' || doc.departmentId === selectedDepartmentFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.specialty.toLowerCase().includes(q) ||
      doc.qualifications.toLowerCase().includes(q);
    return matchesDept && matchesSearch;
  });

  return (
    <section id="doctors" className="bg-[#F4F7FA] py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-600">
            Showing <span className="font-mono font-semibold text-[#0B2545] tabular-nums">{filteredDoctors.length}</span>{' '}
            specialist{filteredDoctors.length === 1 ? '' : 's'} (sample preview roster)
          </p>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name or specialty..."
              aria-label="Search doctors by name or specialty"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-[#0F52BA] focus:outline-none"
            />
          </div>
        </div>

        {/* Interactive department filter row */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => onChangeDepartmentFilter('all')}
            className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              selectedDepartmentFilter === 'all'
                ? 'bg-[#0B2545] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-[#0B2545]'
            }`}
          >
            All Specialists ({DOCTORS.length})
          </button>
          {DEPARTMENTS.map((dept) => {
            const active = selectedDepartmentFilter === dept.id;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => onChangeDepartmentFilter(dept.id)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#0B2545] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-[#0B2545]'
                }`}
              >
                {dept.shortName}
              </button>
            );
          })}
        </div>

        {/* Doctor Cards Grid */}
        {filteredDoctors.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-12 text-center">
            <UserRound className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 font-display text-lg font-semibold text-[#0B2545]">
              No matching doctors found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search query or switching to All Specialists.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onChangeDepartmentFilter('all');
              }}
              className="mt-5 cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#0F52BA] hover:border-[#0F52BA]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doctor) => {
              const showPortrait = Boolean(doctor.portrait && !failedImages[doctor.id]);
              return (
                <article
                  key={doctor.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:border-[#0F52BA]/40 hover:shadow-md"
                >
                  {/* Portrait or clean navy/slate monogram plate */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    {showPortrait ? (
                      <img
                        src={doctor.portrait}
                        alt={`${doctor.name}, ${doctor.specialty}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [doctor.id]: true }))
                        }
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2545] to-[#164E63]">
                        <span className="font-display text-5xl font-bold tracking-tight text-white">
                          {doctor.initials}
                        </span>
                        <span className="mt-2 text-xs text-blue-100">
                          {doctor.specialty}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-[#0B2545]">
                          {doctor.name}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                          Age {doctor.age}
                        </span>
                      </div>

                      <p className="mt-1 text-sm font-semibold text-[#0E7490]">{doctor.specialty}</p>
                      <p className="mt-2 text-xs text-slate-500">
                        {doctor.qualifications} · {doctor.experienceYears} yrs exp
                      </p>

                      <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                        <p>
                          <span className="font-medium text-slate-500">Schedule:</span>{' '}
                          {doctor.opdSchedule}
                        </p>
                        <p>
                          <span className="font-medium text-slate-500">Languages:</span>{' '}
                          {doctor.languages}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-xs text-slate-500">Consultation Fee</p>
                        <p className="font-mono text-base font-bold text-[#0B2545] tabular-nums">
                          ₹{doctor.consultationFee.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onBookDoctor(doctor)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0F52BA] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#0B3D8F]"
                      >
                        <Calendar className="h-4 w-4" />
                        <span>Book Slot</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
