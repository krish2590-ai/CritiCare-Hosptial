import {
  Calendar,
  FileText,
  LogOut,
  Pill,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  DEMO_LAB_REPORTS,
  DEMO_PRESCRIPTIONS,
  formatReadableDate,
  HOSPITAL_INFO,
} from '../data/hospitalData';
import { AppointmentRecord } from '../types/hospital';

interface PatientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointments: AppointmentRecord[];
  onCancelAppointment: (appointmentId: string) => void;
  onOpenBooking: () => void;
}

type PortalTab = 'appointments' | 'reports' | 'prescriptions';

export function PatientPortalModal({
  isOpen,
  onClose,
  appointments,
  onCancelAppointment,
  onOpenBooking,
}: PatientPortalModalProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [patientIdInput, setPatientIdInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeUserLabel, setActiveUserLabel] = useState('Aarav Joshi · UHID CCB-20419');
  const [activeTab, setActiveTab] = useState<PortalTab>('appointments');
  const [expandedReportId, setExpandedReportId] = useState<string>(DEMO_LAB_REPORTS[0].id);

  if (!isOpen) return null;

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!patientIdInput.trim() || pinInput.trim().length < 4) {
      setLoginError('Enter a UHID or mobile number and a 4+ digit PIN/OTP.');
      return;
    }
    setLoginError('');
    setActiveUserLabel(`${patientIdInput.trim()} · Verified Demo`);
    setIsLoggedIn(true);
  };

  const handleDemoAccess = () => {
    setLoginError('');
    setActiveUserLabel('Aarav Joshi · UHID CCB-20419');
    setIsLoggedIn(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/55 p-4 backdrop-blur-xs"
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <button
          type="button"
          aria-label="Close patient portal"
          onClick={onClose}
          className={`absolute right-4 top-4 z-10 cursor-pointer rounded-lg p-2 transition-colors ${
            !isLoggedIn
              ? 'border border-white/25 bg-white/10 text-white hover:bg-white/20 md:border-white/25'
              : 'border border-slate-300 bg-white text-slate-600 hover:border-[#0F52BA] hover:text-[#0B2545]'
          }`}
        >
          <X className="h-5 w-5" />
        </button>

        {!isLoggedIn ? (
          /* Split Dual-Panel Login matching Reference Screenshot #2 */
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="bg-white p-7 sm:p-10 md:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#0E7490] uppercase">
                CritiCare Digital Health
              </p>
              <h2
                id="portal-modal-title"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545]"
              >
                Patient Portal Login
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Sign in with your UHID or registered mobile number to manage booked appointments,
                blood test orders, advance payment receipts, and lab reports.
              </p>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="portal-uhid" className="block text-xs font-medium text-slate-700">
                    UHID or Registered Mobile
                  </label>
                  <input
                    id="portal-uhid"
                    type="text"
                    value={patientIdInput}
                    onChange={(e) => setPatientIdInput(e.target.value)}
                    placeholder="e.g., CCB-20419 or 98200 43466"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="portal-pin" className="block text-xs font-medium text-slate-700">
                    Portal PIN / OTP
                  </label>
                  <input
                    id="portal-pin"
                    type="password"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter 4+ digit PIN"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
                  />
                </div>
                {loginError && <p className="text-xs text-rose-700">{loginError}</p>}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#0F52BA] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D8F]"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={handleDemoAccess}
                    className="cursor-pointer rounded-lg border border-[#0F52BA] bg-blue-50 px-5 py-2.5 text-sm font-semibold text-[#0F52BA] transition-colors hover:bg-blue-100"
                  >
                    Explore Demo Account
                  </button>
                </div>
              </form>
              <p className="mt-6 flex items-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-[#0E7490]" />
                Sample preview mode: appointments booked in this browser appear immediately inside.
              </p>
            </div>

            {/* Right authoritative Hospital Navy / Medical Blue brand panel */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#0F52BA] to-[#0B2545] p-8 text-white md:col-span-5">
              <div>
                <p className="font-display text-2xl font-bold">{HOSPITAL_INFO.brandName}</p>
                <p className="mt-1 text-sm text-blue-100">Connected Patient Records</p>
              </div>
              <div className="my-8 space-y-4">
                <p className="font-mono text-4xl font-bold tabular-nums text-white">24×7</p>
                <p className="text-sm leading-relaxed text-blue-100">
                  Instant access to OPD bookings, blood test orders, payment desk receipts, lab
                  reports, and doctor prescriptions from phone or desktop.
                </p>
              </div>
              <div className="text-xs text-blue-100/85">
                Need desk assistance? Call {HOSPITAL_INFO.primaryEmergencyPhone}
              </div>
            </div>
          </div>
        ) : (
          /* Logged-in Dashboard */
          <div className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 pr-12 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#0E7490]">Patient Portal Dashboard</p>
                <h2
                  id="portal-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#0B2545]"
                >
                  {activeUserLabel}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsLoggedIn(false)}
                className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-slate-500 hover:text-[#0B2545]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setActiveTab('appointments')}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'appointments'
                    ? 'bg-[#0F52BA] text-white'
                    : 'border border-slate-200 bg-[#F4F7FA] text-slate-700 hover:text-[#0B2545]'
                }`}
              >
                <Calendar className="h-4 w-4" />
                <span>My Appointments ({appointments.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('reports')}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'reports'
                    ? 'bg-[#0F52BA] text-white'
                    : 'border border-slate-200 bg-[#F4F7FA] text-slate-700 hover:text-[#0B2545]'
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Lab Reports ({DEMO_LAB_REPORTS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('prescriptions')}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTab === 'prescriptions'
                    ? 'bg-[#0F52BA] text-white'
                    : 'border border-slate-200 bg-[#F4F7FA] text-slate-700 hover:text-[#0B2545]'
                }`}
              >
                <Pill className="h-4 w-4" />
                <span>Prescriptions ({DEMO_PRESCRIPTIONS.length})</span>
              </button>
            </div>

            <div className="mt-6">
              {activeTab === 'appointments' && (
                <div className="space-y-4">
                  {appointments.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-8 text-center">
                      <p className="text-sm text-slate-600">No appointments booked yet.</p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenBooking();
                        }}
                        className="mt-4 cursor-pointer rounded-lg bg-[#0F52BA] px-5 py-2 text-sm font-semibold text-white"
                      >
                        Book First Appointment
                      </button>
                    </div>
                  ) : (
                    appointments.map((apt) => (
                      <div
                        key={apt.id}
                        className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono font-bold text-[#0F52BA] tabular-nums">
                              {apt.referenceCode}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span
                              className={`font-semibold ${
                                apt.status === 'Confirmed' ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {apt.status}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                            <span className="text-slate-500">{apt.visitType}</span>
                          </div>
                          <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B2545]">
                            {apt.bookingCategory === 'lab'
                              ? apt.selectedTests?.[0] ?? 'Blood Test & Checkup'
                              : `${apt.doctorName} — ${apt.departmentName}`}
                          </h3>
                          {apt.bookingCategory === 'lab' &&
                            apt.selectedTests &&
                            apt.selectedTests.length > 1 && (
                              <p className="mt-0.5 text-xs text-slate-500">
                                + {apt.selectedTests.length - 1} more test
                                {apt.selectedTests.length - 1 === 1 ? '' : 's'} ·{' '}
                                {apt.collectionMode}
                              </p>
                            )}
                          <p className="mt-1 text-sm text-slate-700">
                            {formatReadableDate(apt.date)} at{' '}
                            <span className="font-mono font-semibold text-[#0F52BA] tabular-nums">
                              {apt.timeSlot}
                            </span>{' '}
                            · Patient: {apt.patientName} (Age {apt.patientAge})
                          </p>
                          <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                            {apt.paymentStatus} · Paid ₹{apt.amountPaid.toLocaleString('en-IN')} ·
                            Balance ₹{apt.balanceDue.toLocaleString('en-IN')}
                            {apt.transactionId ? ` · ${apt.transactionId}` : ''}
                          </p>
                          {apt.appliedOffer && (
                            <p className="mt-1 text-xs font-semibold text-emerald-700">
                              Offer: {apt.appliedOffer}
                            </p>
                          )}
                        </div>
                        {apt.status === 'Confirmed' && (
                          <button
                            type="button"
                            onClick={() => onCancelAppointment(apt.id)}
                            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 sm:self-center"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Cancel</span>
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {activeTab === 'reports' && (
                <div className="space-y-4">
                  {DEMO_LAB_REPORTS.map((report) => {
                    const expanded = expandedReportId === report.id;
                    return (
                      <div
                        key={report.id}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                      >
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                          <div>
                            <p className="text-xs text-slate-500">
                              {report.date} · Ordered by {report.orderedBy} · {report.status}
                            </p>
                            <h3 className="mt-1 font-display text-base font-bold text-[#0B2545]">
                              {report.testName}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => setExpandedReportId(expanded ? '' : report.id)}
                            className="cursor-pointer self-start rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F52BA] hover:border-[#0F52BA] sm:self-center"
                          >
                            {expanded ? 'Hide Values' : 'Inspect Values'}
                          </button>
                        </div>
                        <p className="mt-2 text-sm text-slate-600">{report.summary}</p>

                        {expanded && (
                          <div className="mt-4 overflow-x-auto border-t border-slate-200 pt-4">
                            <table className="w-full text-left text-xs">
                              <thead>
                                <tr className="text-slate-500">
                                  <th className="pb-2 font-semibold">Parameter</th>
                                  <th className="pb-2 font-semibold">Result</th>
                                  <th className="pb-2 font-semibold">Reference Range</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {report.values.map((val) => (
                                  <tr key={val.parameter}>
                                    <td className="py-2 text-slate-700">{val.parameter}</td>
                                    <td className="py-2 font-mono font-bold text-[#0F52BA] tabular-nums">
                                      {val.result}
                                    </td>
                                    <td className="py-2 font-mono text-slate-500 tabular-nums">
                                      {val.range}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {activeTab === 'prescriptions' && (
                <div className="space-y-4">
                  {DEMO_PRESCRIPTIONS.map((rx) => (
                    <div
                      key={rx.id}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                    >
                      <p className="text-xs text-slate-500">
                        {rx.date} · {rx.department}
                      </p>
                      <h3 className="mt-1 font-display text-base font-bold text-[#0B2545]">
                        Prescribed by {rx.doctorName}
                      </h3>
                      <div className="mt-4 divide-y divide-slate-200 text-sm">
                        {rx.medications.map((med) => (
                          <div
                            key={med.name}
                            className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
                          >
                            <span className="font-semibold text-[#0B2545]">{med.name}</span>
                            <span className="text-xs text-slate-600">
                              {med.dosage} ·{' '}
                              <span className="font-mono font-semibold text-[#0F52BA] tabular-nums">
                                {med.duration}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
