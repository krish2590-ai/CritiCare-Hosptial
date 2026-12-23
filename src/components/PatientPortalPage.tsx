import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  LogOut,
  Pill,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  DEMO_LAB_REPORTS,
  DEMO_PRESCRIPTIONS,
  formatReadableDate,
  HOSPITAL_INFO,
} from '../data/hospitalData';
import { AppointmentRecord, LabReportItem } from '../types/hospital';
import { downloadLabReportPdf } from '../utils/generateLabReportPdf';

interface PatientPortalPageProps {
  appointments: AppointmentRecord[];
  onCancelAppointment: (appointmentId: string) => void;
  onOpenBooking: () => void;
}

type PortalTab = 'appointments' | 'reports' | 'prescriptions';

export function PatientPortalPage({
  appointments,
  onCancelAppointment,
  onOpenBooking,
}: PatientPortalPageProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [patientIdInput, setPatientIdInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeUserLabel, setActiveUserLabel] = useState('Aarav Joshi · UHID CCB-20419');
  const [activeTab, setActiveTab] = useState<PortalTab>('appointments');
  const [downloadedReportId, setDownloadedReportId] = useState<string | null>(null);

  const handleDownloadReport = (report: LabReportItem) => {
    downloadLabReportPdf(report, activeUserLabel);
    setDownloadedReportId(report.id);
    window.setTimeout(() => {
      setDownloadedReportId((current) => (current === report.id ? null : current));
    }, 2500);
  };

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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {!isLoggedIn ? (
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="p-7 sm:p-10 md:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#0E7490] uppercase">
                CritiCare Digital Health
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545]">
                Sign In to Your Records
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Access booked doctor consultations, blood test orders, advance payment receipts,
                lab reports, and prescriptions.
              </p>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="page-portal-uhid" className="block text-xs font-medium text-slate-700">
                    UHID or Registered Mobile
                  </label>
                  <input
                    id="page-portal-uhid"
                    type="text"
                    value={patientIdInput}
                    onChange={(e) => setPatientIdInput(e.target.value)}
                    placeholder="e.g., CCB-20419 or 98200 43466"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="page-portal-pin" className="block text-xs font-medium text-slate-700">
                    Portal PIN / OTP
                  </label>
                  <input
                    id="page-portal-pin"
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
                All bookings made in this browser appear immediately inside the portal.
              </p>
            </div>

            <div className="flex flex-col justify-between bg-gradient-to-br from-[#0F52BA] to-[#0B2545] p-8 text-white md:col-span-5">
              <div>
                <p className="font-display text-2xl font-bold">{HOSPITAL_INFO.brandName}</p>
                <p className="mt-1 text-sm text-blue-100">Connected Patient Records</p>
              </div>
              <div className="my-8 space-y-3">
                <p className="font-mono text-4xl font-bold tabular-nums text-white">24×7</p>
                <p className="text-sm leading-relaxed text-blue-100">
                  Instant access to appointments, payment desk receipts, complimentary offers, lab
                  reports, and discharge summaries.
                </p>
              </div>
              <div className="text-xs text-blue-100/85">
                Desk help: {HOSPITAL_INFO.primaryEmergencyPhone}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold text-[#0E7490]">Active Patient Account</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#0B2545]">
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
                        onClick={onOpenBooking}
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
                  <p className="text-xs text-slate-500">
                    For privacy, detailed pathology values are not displayed on screen. Download
                    your official PDF copy once a report is marked Ready.
                  </p>
                  {DEMO_LAB_REPORTS.map((report) => {
                    const isReady = report.status === 'Ready';
                    const isDownloaded = downloadedReportId === report.id;
                    return (
                      <div
                        key={report.id}
                        className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center"
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                              isReady
                                ? 'bg-blue-100/80 text-[#0F52BA]'
                                : 'bg-amber-100/80 text-amber-700'
                            }`}
                          >
                            {isReady ? (
                              <FileText className="h-5 w-5" />
                            ) : (
                              <Clock className="h-5 w-5" />
                            )}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <span className="font-mono font-semibold text-slate-600 tabular-nums">
                                {report.id.toUpperCase()}
                              </span>
                              <span aria-hidden="true" className="text-slate-300">
                                ·
                              </span>
                              <span>{report.date}</span>
                              <span
                                className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                                  isReady
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                                    : 'border-amber-200 bg-amber-50 text-amber-700'
                                }`}
                              >
                                {isReady ? (
                                  <CheckCircle2 className="h-3 w-3" />
                                ) : (
                                  <Clock className="h-3 w-3" />
                                )}
                                <span>{isReady ? 'Ready' : 'Under Process'}</span>
                              </span>
                            </div>
                            <h3 className="mt-1.5 font-display text-base font-bold text-[#0B2545]">
                              {report.testName}
                            </h3>
                            <p className="mt-0.5 text-xs text-slate-600">
                              Ordered by {report.orderedBy} ·{' '}
                              {isReady
                                ? 'PDF report ready to download'
                                : 'Sample is currently being processed by the lab'}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!isReady}
                          onClick={() => handleDownloadReport(report)}
                          className={`inline-flex items-center justify-center gap-2 self-start rounded-lg px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors sm:self-center ${
                            !isReady
                              ? 'cursor-not-allowed border border-amber-200 bg-amber-50 text-amber-700'
                              : isDownloaded
                                ? 'cursor-pointer bg-emerald-700 text-white'
                                : 'cursor-pointer bg-[#0F52BA] text-white hover:bg-[#0B3D8F]'
                          }`}
                        >
                          {!isReady ? (
                            <>
                              <Clock className="h-4 w-4" />
                              <span>Under Process</span>
                            </>
                          ) : isDownloaded ? (
                            <>
                              <Check className="h-4 w-4" />
                              <span>Downloaded</span>
                            </>
                          ) : (
                            <>
                              <Download className="h-4 w-4" />
                              <span>Download PDF</span>
                            </>
                          )}
                        </button>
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
