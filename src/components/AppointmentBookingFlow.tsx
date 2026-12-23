import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Gift,
  Home,
  Info,
  Receipt,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  TestTube2,
  UserRound,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  DEPARTMENTS,
  DOCTORS,
  formatReadableDate,
  FREE_HOME_COLLECTION_THRESHOLD,
  generateReferenceCode,
  getUpcomingDateOffset,
  HOME_COLLECTION_FEE,
  LAB_COLLECTION_SLOTS,
  LAB_TESTS_AND_PACKAGES,
} from '../data/hospitalData';
import {
  AdvancePlan,
  AppointmentRecord,
  BookingCategory,
  DepartmentId,
  PaymentOption,
  VisitType,
} from '../types/hospital';

interface AppointmentBookingFlowProps {
  existingAppointments: AppointmentRecord[];
  initialBookingCategory?: BookingCategory;
  initialDepartmentId?: DepartmentId;
  initialDoctorId?: string;
  initialLabPackageId?: string;
  onConfirmAppointment: (appointment: AppointmentRecord) => void;
  onOpenPortal: () => void;
  compact?: boolean;
}

const VISIT_TYPES: VisitType[] = [
  'In-Hospital Consultation',
  'Priority Same-Day OPD',
];

const PAYMENT_OPTIONS: Array<{
  value: PaymentOption;
  label: string;
  helper: string;
}> = [
  {
    value: 'Pay at Hospital Desk',
    label: 'Pay at Hospital Desk',
    helper: '₹0 now · Settle bill at reception',
  },
  {
    value: 'Pay Advance (UPI)',
    label: 'Pay Advance · UPI',
    helper: 'Instant demo receipt · Priority check-in',
  },
  {
    value: 'Pay Advance (Card / NetBanking)',
    label: 'Pay Advance · Card / Bank',
    helper: '50% deposit or full amount (demo)',
  },
];

function parseSlotToMinutes(slot: string): number {
  const match = slot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return -1;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function isSlotInPastForDate(dateIso: string, slot: string): boolean {
  if (dateIso !== getUpcomingDateOffset(0)) return false;
  const slotMinutes = parseSlotToMinutes(slot);
  if (slotMinutes < 0) return false;
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  return slotMinutes <= currentMinutes;
}

export function AppointmentBookingFlow({
  existingAppointments,
  initialBookingCategory = 'doctor',
  initialDepartmentId = 'cardiology',
  initialDoctorId,
  initialLabPackageId,
  onConfirmAppointment,
  onOpenPortal,
  compact = false,
}: AppointmentBookingFlowProps) {
  const [bookingCategory, setBookingCategory] = useState<BookingCategory>(initialBookingCategory);
  const [departmentId, setDepartmentId] = useState<DepartmentId>(initialDepartmentId);

  const doctorsInDept = useMemo(
    () => DOCTORS.filter((doc) => doc.departmentId === departmentId),
    [departmentId],
  );

  const [doctorId, setDoctorId] = useState<string>(() => {
    if (initialDoctorId) return initialDoctorId;
    return DOCTORS.find((doc) => doc.departmentId === initialDepartmentId)?.id ?? DOCTORS[0].id;
  });

  const [selectedLabIds, setSelectedLabIds] = useState<string[]>(() =>
    initialLabPackageId ? [initialLabPackageId] : ['pkg-full-body'],
  );
  const [collectionMode, setCollectionMode] = useState<
    'Hospital Lab Visit' | 'Home Sample Collection'
  >('Hospital Lab Visit');
  const [collectionAddress, setCollectionAddress] = useState('');

  const [selectedDate, setSelectedDate] = useState<string>(() => getUpcomingDateOffset(0));
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [visitType, setVisitType] = useState<VisitType>('In-Hospital Consultation');

  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentOption>('Pay at Hospital Desk');
  const [advancePlan, setAdvancePlan] = useState<AdvancePlan>('half');
  const [upiId, setUpiId] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedRecord, setConfirmedRecord] = useState<AppointmentRecord | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const slotSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialBookingCategory === 'lab' || initialLabPackageId) {
      setBookingCategory('lab');
      if (initialLabPackageId) {
        setSelectedLabIds([initialLabPackageId]);
      }
      setSelectedSlot('');
      setConfirmedRecord(null);
      return;
    }
    setBookingCategory('doctor');
    if (initialDoctorId) {
      const targetDoc = DOCTORS.find((d) => d.id === initialDoctorId);
      if (targetDoc) {
        setDepartmentId(targetDoc.departmentId);
        setDoctorId(targetDoc.id);
      }
      setSelectedSlot('');
      setConfirmedRecord(null);
      return;
    }
    if (initialDepartmentId) {
      setDepartmentId(initialDepartmentId);
      const firstDoc = DOCTORS.find((d) => d.departmentId === initialDepartmentId);
      if (firstDoc) setDoctorId(firstDoc.id);
      setSelectedSlot('');
      setConfirmedRecord(null);
    }
  }, [initialBookingCategory, initialDepartmentId, initialDoctorId, initialLabPackageId]);

  const activeDepartment = DEPARTMENTS.find((d) => d.id === departmentId) ?? DEPARTMENTS[0];
  const activeDoctor =
    DOCTORS.find((d) => d.id === doctorId && d.departmentId === departmentId) ??
    doctorsInDept[0] ??
    DOCTORS[0];

  const selectedLabItems = useMemo(
    () => LAB_TESTS_AND_PACKAGES.filter((item) => selectedLabIds.includes(item.id)),
    [selectedLabIds],
  );

  const labSubtotal = useMemo(
    () => selectedLabItems.reduce((sum, item) => sum + item.price, 0),
    [selectedLabItems],
  );

  const labSavings = useMemo(
    () =>
      selectedLabItems.reduce(
        (sum, item) => sum + (item.originalPrice ? item.originalPrice - item.price : 0),
        0,
      ),
    [selectedLabItems],
  );

  const homeFee =
    bookingCategory === 'lab' && collectionMode === 'Home Sample Collection'
      ? labSubtotal >= FREE_HOME_COLLECTION_THRESHOLD || labSubtotal === 0
        ? 0
        : HOME_COLLECTION_FEE
      : 0;

  const unlockedOffers = useMemo(
    () => selectedLabItems.map((i) => i.freeOffer).filter((v): v is string => Boolean(v)),
    [selectedLabItems],
  );

  const requiresFasting = useMemo(
    () => selectedLabItems.some((item) => item.fastingRequired),
    [selectedLabItems],
  );

  const totalPayable =
    bookingCategory === 'doctor' ? activeDoctor.consultationFee : labSubtotal + homeFee;

  const advancePayNow =
    paymentMethod === 'Pay at Hospital Desk'
      ? 0
      : advancePlan === 'full'
        ? totalPayable
        : Math.ceil(totalPayable * 0.5);

  const balanceDue = Math.max(totalPayable - advancePayNow, 0);

  const bookedSlotsSet = useMemo(() => {
    const set = new Set<string>();
    for (const apt of existingAppointments) {
      if (apt.status !== 'Confirmed' || apt.date !== selectedDate) continue;
      if (bookingCategory === 'doctor') {
        if (apt.bookingCategory === 'doctor' && apt.doctorId === activeDoctor.id) {
          set.add(apt.timeSlot);
        }
      } else if (apt.bookingCategory === 'lab') {
        set.add(apt.timeSlot);
      }
    }
    return set;
  }, [existingAppointments, bookingCategory, activeDoctor.id, selectedDate]);

  useEffect(() => {
    if (!selectedSlot) return;
    if (bookedSlotsSet.has(selectedSlot) || isSlotInPastForDate(selectedDate, selectedSlot)) {
      setSelectedSlot('');
    }
  }, [bookedSlotsSet, selectedDate, selectedSlot]);

  const quickDates = useMemo(() => {
    return Array.from({ length: 5 }, (_, idx) => {
      const iso = getUpcomingDateOffset(idx);
      const [y, m, d] = iso.split('-').map(Number);
      const dateObj = new Date(y, m - 1, d);
      const dayLabel =
        idx === 0
          ? 'Today'
          : idx === 1
            ? 'Tomorrow'
            : dateObj.toLocaleDateString('en-IN', { weekday: 'short' });
      const dateNum = dateObj.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      });
      return { iso, dayLabel, dateNum };
    });
  }, []);

  const toggleLabItem = (id: string) => {
    setSelectedLabIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setErrors((prev) => ({ ...prev, tests: '' }));
  };

  const handleCategorySwitch = (next: BookingCategory) => {
    setBookingCategory(next);
    setSelectedSlot('');
    setErrors({});
  };

  const handleDepartmentChange = (nextDept: DepartmentId) => {
    setDepartmentId(nextDept);
    const nextDoc = DOCTORS.find((d) => d.departmentId === nextDept);
    if (nextDoc) setDoctorId(nextDoc.id);
    setSelectedSlot('');
    setErrors((prev) => ({ ...prev, timeSlot: '' }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (bookingCategory === 'lab' && selectedLabItems.length === 0) {
      nextErrors.tests = 'Select at least one blood test or health checkup package.';
    }
    if (
      bookingCategory === 'lab' &&
      collectionMode === 'Home Sample Collection' &&
      collectionAddress.trim().length < 8
    ) {
      nextErrors.collectionAddress = 'Enter your complete home address in Bhandup / nearby area.';
    }
    if (!selectedDate) {
      nextErrors.date = 'Please pick an appointment date.';
    }
    if (!selectedSlot) {
      nextErrors.timeSlot = 'Please select an available time slot before proceeding.';
    } else if (bookedSlotsSet.has(selectedSlot)) {
      nextErrors.timeSlot = 'This slot is already booked. Please pick another available time.';
    } else if (isSlotInPastForDate(selectedDate, selectedSlot)) {
      nextErrors.timeSlot = 'This time slot has already passed today. Please pick a later slot or another date.';
    }
    if (patientName.trim().length < 2) {
      nextErrors.patientName = 'Enter the patient’s full name.';
    }
    const numericAge = Number(patientAge);
    if (!patientAge.trim() || Number.isNaN(numericAge) || numericAge < 0 || numericAge > 120) {
      nextErrors.patientAge = 'Enter a valid age (0–120).';
    }
    const phoneDigits = patientPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.patientPhone = 'Enter a valid 10-digit mobile number.';
    }
    if (patientEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patientEmail.trim())) {
      nextErrors.patientEmail = 'Enter a valid email address or leave blank.';
    }
    if (paymentMethod === 'Pay Advance (UPI)' && upiId.trim() && !upiId.includes('@')) {
      nextErrors.upiId = 'Enter a valid UPI ID (e.g. name@okicici) or leave blank for demo.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.timeSlot) {
        slotSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const isPaidOnline = paymentMethod !== 'Pay at Hospital Desk';
    const paymentStatus: AppointmentRecord['paymentStatus'] = !isPaidOnline
      ? 'Pending at Desk'
      : advancePlan === 'full'
        ? 'Paid Online (Demo)'
        : 'Advance Paid (Demo)';

    const record: AppointmentRecord =
      bookingCategory === 'doctor'
        ? {
            id: `apt-${Date.now()}`,
            referenceCode: generateReferenceCode('CCB'),
            bookingCategory: 'doctor',
            departmentId: activeDepartment.id,
            departmentName: activeDepartment.name,
            doctorId: activeDoctor.id,
            doctorName: activeDoctor.name,
            doctorSpecialty: activeDoctor.specialty,
            date: selectedDate,
            timeSlot: selectedSlot,
            visitType,
            patientName: patientName.trim(),
            patientAge: patientAge.trim(),
            patientPhone: patientPhone.trim(),
            patientEmail: patientEmail.trim(),
            notes: notes.trim(),
            fee: totalPayable,
            discountSaved: 0,
            paymentMethod,
            paymentStatus,
            amountPaid: advancePayNow,
            balanceDue,
            transactionId: isPaidOnline ? generateReferenceCode('TXN') : undefined,
            status: 'Confirmed',
            createdAt: new Date().toISOString(),
          }
        : {
            id: `lab-${Date.now()}`,
            referenceCode: generateReferenceCode('LAB'),
            bookingCategory: 'lab',
            departmentId: 'nephrology',
            departmentName: 'Pathology & Diagnostics',
            selectedTests: selectedLabItems.map((i) => i.name),
            collectionMode,
            collectionAddress:
              collectionMode === 'Home Sample Collection' ? collectionAddress.trim() : undefined,
            appliedOffer: unlockedOffers.join(' · ') || undefined,
            date: selectedDate,
            timeSlot: selectedSlot,
            visitType:
              collectionMode === 'Home Sample Collection'
                ? 'Priority Same-Day OPD'
                : 'In-Hospital Consultation',
            patientName: patientName.trim(),
            patientAge: patientAge.trim(),
            patientPhone: patientPhone.trim(),
            patientEmail: patientEmail.trim(),
            notes: notes.trim(),
            fee: totalPayable,
            discountSaved: labSavings,
            paymentMethod,
            paymentStatus,
            amountPaid: advancePayNow,
            balanceDue,
            transactionId: isPaidOnline ? generateReferenceCode('TXN') : undefined,
            status: 'Confirmed',
            createdAt: new Date().toISOString(),
          };

    onConfirmAppointment(record);
    setConfirmedRecord(record);
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  const resetForAnother = () => {
    setConfirmedRecord(null);
    setSelectedSlot('');
    setNotes('');
    setErrors({});
  };

  if (confirmedRecord) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-emerald-700">
                {confirmedRecord.bookingCategory === 'lab'
                  ? 'Lab / Checkup Booking Confirmed'
                  : 'Doctor Appointment Confirmed'}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0B2545]">
                {confirmedRecord.bookingCategory === 'lab'
                  ? confirmedRecord.selectedTests?.[0] ?? 'Diagnostic Booking'
                  : confirmedRecord.doctorName}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleCopyCode(confirmedRecord.referenceCode)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2 font-mono text-sm font-semibold text-[#0F52BA] tabular-nums transition-colors hover:border-[#0F52BA]"
          >
            <span>{confirmedRecord.referenceCode}</span>
            {copiedCode ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4 text-slate-400" />
            )}
          </button>
        </div>

        {confirmedRecord.appliedOffer && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <Gift className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              <strong>Unlocked Offer:</strong> {confirmedRecord.appliedOffer}
            </span>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#F8FAFC] p-4">
            <p className="text-xs text-slate-500">Booking Details</p>
            <p className="mt-1 text-sm font-semibold text-[#0B2545]">
              {confirmedRecord.bookingCategory === 'lab'
                ? `${confirmedRecord.selectedTests?.length ?? 1} Test(s) · ${confirmedRecord.collectionMode}`
                : confirmedRecord.departmentName}
            </p>
          </div>
          <div className="bg-[#F8FAFC] p-4">
            <p className="text-xs text-slate-500">Date &amp; Time</p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#0F52BA] tabular-nums">
              {formatReadableDate(confirmedRecord.date)} · {confirmedRecord.timeSlot}
            </p>
          </div>
          <div className="bg-[#F8FAFC] p-4">
            <p className="text-xs text-slate-500">Payment Status</p>
            <p className="mt-1 text-sm font-semibold text-[#0B2545]">
              {confirmedRecord.paymentStatus}
            </p>
            {confirmedRecord.transactionId && (
              <p className="mt-0.5 font-mono text-xs text-emerald-700 tabular-nums">
                {confirmedRecord.transactionId}
              </p>
            )}
          </div>
          <div className="bg-[#F8FAFC] p-4">
            <p className="text-xs text-slate-500">Amount Paid / Balance</p>
            <p className="mt-1 font-mono text-sm font-semibold text-[#0B2545] tabular-nums">
              ₹{confirmedRecord.amountPaid.toLocaleString('en-IN')} paid · ₹
              {confirmedRecord.balanceDue.toLocaleString('en-IN')} due
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm text-slate-600">
          Your booking and payment receipt summary are saved in this preview and immediately
          available inside the <strong className="font-semibold text-[#0B2545]">Patient Portal</strong>.
          {confirmedRecord.collectionMode === 'Home Sample Collection'
            ? ' Our phlebotomist will call 20 minutes prior to doorstep arrival.'
            : ' Please arrive 15 minutes early at Sahajivan Heights, Bhandup West.'}
        </p>

        {confirmedRecord.bookingCategory === 'lab' && requiresFasting && (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>
              <strong>Preparation Reminder:</strong> Please make sure you fast for at least{' '}
              <strong>10 hours</strong> before your blood test (plain water is allowed; avoid tea,
              coffee, milk, or sugary drinks).
            </span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onOpenPortal}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0F52BA] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B3D8F]"
          >
            <span>View in Patient Portal</span>
          </button>
          <button
            type="button"
            onClick={resetForAnother}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2545] transition-colors hover:border-[#0F52BA]"
          >
            <span>Book Another Slot</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`grid grid-cols-1 gap-8 ${compact ? '' : 'lg:grid-cols-12'}`}
    >
      {/* Left main booking steps */}
      <div className={`${compact ? 'space-y-6' : 'space-y-6 lg:col-span-8'}`}>
        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => handleCategorySwitch('doctor')}
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
              bookingCategory === 'doctor'
                ? 'bg-[#0B2545] text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B2545]'
            }`}
          >
            <Stethoscope className="h-4 w-4 shrink-0" />
            <span className="truncate">Doctor Consultation</span>
          </button>
          <button
            type="button"
            onClick={() => handleCategorySwitch('lab')}
            className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
              bookingCategory === 'lab'
                ? 'bg-[#0B2545] text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B2545]'
            }`}
          >
            <TestTube2 className="h-4 w-4 shrink-0" />
            <span className="truncate">Blood Test &amp; Checkup</span>
          </button>
        </div>

        {bookingCategory === 'doctor' ? (
          <>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2.5">
                <Stethoscope className="h-4 w-4 text-[#0E7490]" />
                <h3 className="font-display text-lg font-bold text-[#0B2545]">
                  01. Select Medical Department
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {DEPARTMENTS.map((dept) => {
                  const selected = dept.id === departmentId;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => handleDepartmentChange(dept.id)}
                      className={`cursor-pointer rounded-xl border px-3.5 py-3 text-left transition-all ${
                        selected
                          ? 'border-[#0F52BA] bg-blue-50 text-[#0B2545]'
                          : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <p className="text-sm font-semibold">{dept.shortName}</p>
                      <p className="mt-0.5 truncate text-xs text-slate-500">{dept.floor}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2.5">
                <UserRound className="h-4 w-4 text-[#0E7490]" />
                <h3 className="font-display text-lg font-bold text-[#0B2545]">
                  02. Choose Available Doctor
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {doctorsInDept.map((doc) => {
                  const selected = doc.id === activeDoctor.id;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => {
                        setDoctorId(doc.id);
                        setSelectedSlot('');
                      }}
                      className={`flex cursor-pointer items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-[#0F52BA] bg-blue-50'
                          : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                      }`}
                    >
                      {doc.portrait ? (
                        <img
                          src={doc.portrait}
                          alt={doc.name}
                          referrerPolicy="no-referrer"
                          className="h-14 w-14 shrink-0 rounded-lg object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#0B2545] font-display text-lg font-bold text-white">
                          {doc.initials}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-base font-bold text-[#0B2545]">
                          {doc.name}
                        </p>
                        <p className="truncate text-xs font-medium text-[#0E7490]">
                          Age {doc.age} · {doc.specialty}
                        </p>
                        <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                          ₹{doc.consultationFee.toLocaleString('en-IN')} · {doc.experienceYears} yrs
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <TestTube2 className="h-4 w-4 text-[#0E7490]" />
                  <h3 className="font-display text-lg font-bold text-[#0B2545]">
                    01. Select Blood Tests or Checkup Offers
                  </h3>
                </div>
                <span className="font-mono text-xs font-semibold text-[#0F52BA] tabular-nums">
                  {selectedLabIds.length} selected
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {LAB_TESTS_AND_PACKAGES.map((item) => {
                  const selected = selectedLabIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleLabItem(item.id)}
                      className={`flex cursor-pointer flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                        selected
                          ? 'border-[#0F52BA] bg-blue-50'
                          : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs text-slate-500">
                            {item.category} · {item.reportTime} ·{' '}
                            <span
                              className={
                                item.fastingRequired
                                  ? 'font-semibold text-amber-700'
                                  : 'font-medium text-emerald-700'
                              }
                            >
                              {item.fastingRequired ? '10 hr fasting' : 'No fasting'}
                            </span>
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#0B2545]">
                            {item.name}
                          </p>
                        </div>
                        <span className="font-mono text-sm font-bold text-[#0F52BA] tabular-nums whitespace-nowrap shrink-0">
                          ₹{item.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      {item.freeOffer && (
                        <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <Gift className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{item.freeOffer}</span>
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedLabItems.length > 0 && (
                <div
                  className={`mt-5 rounded-xl border p-4 ${
                    requiresFasting
                      ? 'border-amber-200 bg-amber-50/90'
                      : 'border-sky-200 bg-sky-50/80'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {requiresFasting ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    ) : (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]" />
                    )}
                    <div className="min-w-0 flex-1 space-y-2">
                      <p
                        className={`text-xs font-bold ${
                          requiresFasting ? 'text-amber-900' : 'text-[#0B2545]'
                        }`}
                      >
                        {requiresFasting
                          ? 'Important: Make sure you fast for 10 hours before your blood test'
                          : 'Test Preparation Instructions (No fasting required)'}
                      </p>
                      <p
                        className={`text-xs leading-relaxed ${
                          requiresFasting ? 'text-amber-800' : 'text-slate-700'
                        }`}
                      >
                        {requiresFasting
                          ? 'Only plain drinking water is allowed during the 10-hour fast. Avoid food, tea, coffee, milk, and sugary drinks.'
                          : 'You may eat and drink normally before these tests unless otherwise advised by your doctor.'}
                      </p>
                      <ul className="space-y-1.5 border-t border-black/10 pt-2 text-xs text-slate-700">
                        {selectedLabItems.map((item) => (
                          <li key={`prep-${item.id}`} className="leading-relaxed">
                            <span className="font-semibold text-[#0B2545]">{item.name}:</span>{' '}
                            {item.preparationNote ??
                              (item.fastingRequired
                                ? '10 hours overnight fasting required (plain water allowed).'
                                : 'No special fasting required.')}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {errors.tests && <p className="mt-2 text-xs text-rose-700">{errors.tests}</p>}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2.5">
                <Home className="h-4 w-4 text-[#0E7490]" />
                <h3 className="font-display text-lg font-bold text-[#0B2545]">
                  02. Choose Sample Collection Mode
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setCollectionMode('Hospital Lab Visit')}
                  className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                    collectionMode === 'Hospital Lab Visit'
                      ? 'border-[#0F52BA] bg-blue-50'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                  }`}
                >
                  <p className="text-sm font-bold text-[#0B2545]">Hospital Lab Visit</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Walk into Sahajivan Heights Lab · No extra charge
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setCollectionMode('Home Sample Collection')}
                  className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                    collectionMode === 'Home Sample Collection'
                      ? 'border-[#0F52BA] bg-blue-50'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                  }`}
                >
                  <p className="text-sm font-bold text-[#0B2545]">Home Sample Collection</p>
                  <p className="mt-1 text-xs font-medium text-emerald-700">
                    Free on ₹{FREE_HOME_COLLECTION_THRESHOLD.toLocaleString('en-IN')}+ orders
                    (otherwise ₹{HOME_COLLECTION_FEE})
                  </p>
                </button>
              </div>
              {collectionMode === 'Home Sample Collection' && (
                <div className="mt-4">
                  <label
                    htmlFor={`addr-${compact ? 'm' : 'p'}`}
                    className="block text-xs font-medium text-slate-700"
                  >
                    Home Pickup Address (Bhandup / Central Suburbs) *
                  </label>
                  <input
                    id={`addr-${compact ? 'm' : 'p'}`}
                    type="text"
                    value={collectionAddress}
                    onChange={(e) => {
                      setCollectionAddress(e.target.value);
                      setErrors((prev) => ({ ...prev, collectionAddress: '' }));
                    }}
                    placeholder="Flat no., Building name, Landmark, Pincode"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
                  />
                  {errors.collectionAddress && (
                    <p className="mt-1 text-xs text-rose-700">{errors.collectionAddress}</p>
                  )}
                </div>
              )}
            </div>
          </>
        )}

        {/* Step 3: Date & Slot */}
        <div
          ref={slotSectionRef}
          className={`rounded-2xl border bg-white p-5 shadow-sm transition-colors sm:p-6 ${
            errors.timeSlot ? 'border-rose-300 ring-1 ring-rose-200' : 'border-slate-200'
          }`}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-4 w-4 text-[#0E7490]" />
              <h3 className="font-display text-lg font-bold text-[#0B2545]">
                03. Pick Date &amp; Time Slot
              </h3>
            </div>
            <input
              type="date"
              min={getUpcomingDateOffset(0)}
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSelectedSlot('');
                setErrors((prev) => ({ ...prev, timeSlot: '' }));
              }}
              aria-label="Choose appointment date"
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-900 focus:border-[#0F52BA] focus:outline-none"
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {quickDates.map((d) => (
              <button
                key={d.iso}
                type="button"
                onClick={() => {
                  setSelectedDate(d.iso);
                  setSelectedSlot('');
                  setErrors((prev) => ({ ...prev, timeSlot: '' }));
                }}
                className={`cursor-pointer rounded-lg border px-2 py-2.5 text-center transition-colors ${
                  d.iso === selectedDate
                    ? 'border-[#0F52BA] bg-blue-50 text-[#0B2545]'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-slate-400'
                }`}
              >
                <p className="text-xs font-semibold text-[#0F52BA]">{d.dayLabel}</p>
                <p className="mt-0.5 font-mono text-xs text-slate-700 tabular-nums">{d.dateNum}</p>
              </button>
            ))}
          </div>

          {/* Slot Status Legend */}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm border border-slate-300 bg-white" />
              Available
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#0F52BA]" />
              Selected
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm border border-slate-300 bg-slate-200" />
              Booked / Passed (cannot be selected)
            </span>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {bookingCategory === 'lab'
                  ? 'Morning Fasting Sample Slots'
                  : 'Morning OPD Slots'}
              </p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {(bookingCategory === 'lab'
                  ? LAB_COLLECTION_SLOTS.morning
                  : activeDoctor.morningSlots
                ).map((slot) => {
                  const isBooked = bookedSlotsSet.has(slot);
                  const isPast = isSlotInPastForDate(selectedDate, slot);
                  const isUnavailable = isBooked || isPast;
                  const isSelected = selectedSlot === slot && !isUnavailable;
                  const statusLabel = isBooked ? 'Booked' : isPast ? 'Passed' : '';
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isUnavailable}
                      aria-disabled={isUnavailable}
                      title={
                        isBooked
                          ? 'Already booked — please choose another slot'
                          : isPast
                            ? 'This time has already passed today — choose a later slot or date'
                            : `Select ${slot}`
                      }
                      onClick={() => {
                        if (isUnavailable) return;
                        setSelectedSlot(slot);
                        setErrors((prev) => ({ ...prev, timeSlot: '' }));
                      }}
                      className={`flex flex-col items-center justify-center rounded-lg border px-2 py-2 font-mono text-xs tabular-nums transition-colors ${
                        isUnavailable
                          ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                          : isSelected
                            ? 'cursor-pointer border-[#0F52BA] bg-[#0F52BA] font-semibold text-white'
                            : 'cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-[#0F52BA] hover:text-[#0F52BA]'
                      }`}
                    >
                      <span className={isUnavailable ? 'line-through' : ''}>{slot}</span>
                      {statusLabel && (
                        <span className="mt-0.5 font-sans text-[10px] font-medium text-slate-400">
                          {statusLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {bookingCategory === 'lab'
                  ? 'Daytime / Evening Sample Slots'
                  : 'Evening OPD Slots'}
              </p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {(bookingCategory === 'lab'
                  ? LAB_COLLECTION_SLOTS.afternoon
                  : activeDoctor.eveningSlots
                ).map((slot) => {
                  const isBooked = bookedSlotsSet.has(slot);
                  const isPast = isSlotInPastForDate(selectedDate, slot);
                  const isUnavailable = isBooked || isPast;
                  const isSelected = selectedSlot === slot && !isUnavailable;
                  const statusLabel = isBooked ? 'Booked' : isPast ? 'Passed' : '';
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isUnavailable}
                      aria-disabled={isUnavailable}
                      title={
                        isBooked
                          ? 'Already booked — please choose another slot'
                          : isPast
                            ? 'This time has already passed today — choose a later slot or date'
                            : `Select ${slot}`
                      }
                      onClick={() => {
                        if (isUnavailable) return;
                        setSelectedSlot(slot);
                        setErrors((prev) => ({ ...prev, timeSlot: '' }));
                      }}
                      className={`flex flex-col items-center justify-center rounded-lg border px-2 py-2 font-mono text-xs tabular-nums transition-colors ${
                        isUnavailable
                          ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                          : isSelected
                            ? 'cursor-pointer border-[#0F52BA] bg-[#0F52BA] font-semibold text-white'
                            : 'cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-[#0F52BA] hover:text-[#0F52BA]'
                      }`}
                    >
                      <span className={isUnavailable ? 'line-through' : ''}>{slot}</span>
                      {statusLabel && (
                        <span className="mt-0.5 font-sans text-[10px] font-medium text-slate-400">
                          {statusLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          {errors.timeSlot && (
            <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {errors.timeSlot}
            </p>
          )}
        </div>

        {/* Step 4: Patient Details */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="font-display text-lg font-bold text-[#0B2545]">
            04. Patient &amp; Contact Details
          </h3>

          {bookingCategory === 'doctor' && (
            <div className="mt-4 flex flex-wrap gap-2">
              {VISIT_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setVisitType(type)}
                  className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                    visitType === type
                      ? 'border-[#0F52BA] bg-blue-50 text-[#0F52BA]'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-600 hover:text-[#0B2545]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          )}

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`name-${compact ? 'm' : 'p'}`}
                className="block text-xs font-medium text-slate-700"
              >
                Patient Full Name *
              </label>
              <input
                id={`name-${compact ? 'm' : 'p'}`}
                type="text"
                value={patientName}
                onChange={(e) => {
                  setPatientName(e.target.value);
                  setErrors((prev) => ({ ...prev, patientName: '' }));
                }}
                placeholder="e.g., Rohan Mehta"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
              />
              {errors.patientName && (
                <p className="mt-1 text-xs text-rose-700">{errors.patientName}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor={`age-${compact ? 'm' : 'p'}`}
                  className="block text-xs font-medium text-slate-700"
                >
                  Age *
                </label>
                <input
                  id={`age-${compact ? 'm' : 'p'}`}
                  type="number"
                  min={0}
                  max={120}
                  value={patientAge}
                  onChange={(e) => {
                    setPatientAge(e.target.value);
                    setErrors((prev) => ({ ...prev, patientAge: '' }));
                  }}
                  placeholder="38"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder-slate-400 tabular-nums focus:border-[#0F52BA] focus:outline-none"
                />
                {errors.patientAge && (
                  <p className="mt-1 text-xs text-rose-700">{errors.patientAge}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`phone-${compact ? 'm' : 'p'}`}
                  className="block text-xs font-medium text-slate-700"
                >
                  Mobile Number *
                </label>
                <input
                  id={`phone-${compact ? 'm' : 'p'}`}
                  type="tel"
                  value={patientPhone}
                  onChange={(e) => {
                    setPatientPhone(e.target.value);
                    setErrors((prev) => ({ ...prev, patientPhone: '' }));
                  }}
                  placeholder="98200 XXXXX"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder-slate-400 tabular-nums focus:border-[#0F52BA] focus:outline-none"
                />
                {errors.patientPhone && (
                  <p className="mt-1 text-xs text-rose-700">{errors.patientPhone}</p>
                )}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor={`email-${compact ? 'm' : 'p'}`}
                className="block text-xs font-medium text-slate-700"
              >
                Email Address (optional — for digital receipt &amp; reports)
              </label>
              <input
                id={`email-${compact ? 'm' : 'p'}`}
                type="email"
                value={patientEmail}
                onChange={(e) => {
                  setPatientEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, patientEmail: '' }));
                }}
                placeholder="patient@email.com"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
              />
              {errors.patientEmail && (
                <p className="mt-1 text-xs text-rose-700">{errors.patientEmail}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor={`notes-${compact ? 'm' : 'p'}`}
                className="block text-xs font-medium text-slate-700"
              >
                Symptoms or Special Instructions (optional)
              </label>
              <textarea
                id={`notes-${compact ? 'm' : 'p'}`}
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention fasting status, doctor prescription, or preferred acupuncture slot..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Step 5: Advance Appointment Payment Desk */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CreditCard className="h-4 w-4 text-[#0E7490]" />
              <h3 className="font-display text-lg font-bold text-[#0B2545]">
                05. Advance Payment Desk (Optional)
              </h3>
            </div>
            <span className="text-xs text-slate-500">Preview checkout</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PAYMENT_OPTIONS.map((opt) => {
              const selected = paymentMethod === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setPaymentMethod(opt.value);
                    setErrors((prev) => ({ ...prev, upiId: '' }));
                  }}
                  className={`cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
                    selected
                      ? 'border-[#0F52BA] bg-blue-50'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-400'
                  }`}
                >
                  <p className="text-sm font-bold text-[#0B2545]">{opt.label}</p>
                  <p className="mt-1 text-xs text-slate-500">{opt.helper}</p>
                </button>
              );
            })}
          </div>

          {paymentMethod !== 'Pay at Hospital Desk' && (
            <div className="mt-4 space-y-4 rounded-xl border border-blue-200 bg-[#F4F7FA] p-4">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setAdvancePlan('half')}
                  className={`cursor-pointer rounded-lg border px-4 py-3 text-left transition-colors ${
                    advancePlan === 'half'
                      ? 'border-[#0F52BA] bg-white text-[#0B2545] shadow-sm'
                      : 'border-slate-200 bg-white/60 text-slate-600'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#0F52BA]">50% Priority Deposit</p>
                  <p className="mt-0.5 font-mono text-base font-bold tabular-nums">
                    ₹{Math.ceil(totalPayable * 0.5).toLocaleString('en-IN')} now
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setAdvancePlan('full')}
                  className={`cursor-pointer rounded-lg border px-4 py-3 text-left transition-colors ${
                    advancePlan === 'full'
                      ? 'border-[#0F52BA] bg-white text-[#0B2545] shadow-sm'
                      : 'border-slate-200 bg-white/60 text-slate-600'
                  }`}
                >
                  <p className="text-xs font-semibold text-emerald-700">100% Full Advance</p>
                  <p className="mt-0.5 font-mono text-base font-bold tabular-nums">
                    ₹{totalPayable.toLocaleString('en-IN')} now
                  </p>
                </button>
              </div>

              {paymentMethod === 'Pay Advance (UPI)' && (
                <div>
                  <label
                    htmlFor={`upi-${compact ? 'm' : 'p'}`}
                    className="flex items-center gap-1.5 text-xs font-medium text-slate-700"
                  >
                    <Smartphone className="h-3.5 w-3.5 text-[#0F52BA]" />
                    Enter UPI ID (optional for demo receipt)
                  </label>
                  <input
                    id={`upi-${compact ? 'm' : 'p'}`}
                    type="text"
                    value={upiId}
                    onChange={(e) => {
                      setUpiId(e.target.value);
                      setErrors((prev) => ({ ...prev, upiId: '' }));
                    }}
                    placeholder="yourname@okhdfcbank"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#0F52BA] focus:outline-none"
                  />
                  {errors.upiId && <p className="mt-1 text-xs text-rose-700">{errors.upiId}</p>}
                </div>
              )}

              <p className="flex items-center gap-2 text-xs text-slate-600">
                <Receipt className="h-4 w-4 shrink-0 text-[#0E7490]" />
                <span>
                  Demo payment desk: generates a sample TXN receipt instantly without charging any
                  real card or UPI account.
                </span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Summary & Confirm Panel */}
      <div className={compact ? '' : 'lg:col-span-4'}>
        <div
          className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${
            compact ? '' : 'lg:sticky lg:top-24'
          }`}
        >
          <p className="text-xs font-semibold tracking-wider text-[#0E7490] uppercase">
            {bookingCategory === 'lab' ? 'Lab Order Summary' : 'Booking Summary'}
          </p>
          <h4 className="mt-2 font-display text-xl font-bold text-[#0B2545]">
            {bookingCategory === 'lab'
              ? `${selectedLabItems.length} Selected Test${selectedLabItems.length === 1 ? '' : 's'}`
              : activeDoctor.name}
          </h4>
          <p className="text-sm text-slate-500">
            {bookingCategory === 'lab'
              ? collectionMode
              : `Age ${activeDoctor.age} · ${activeDoctor.specialty}`}
          </p>

          {bookingCategory === 'lab' && selectedLabItems.length > 0 && (
            <ul className="mt-4 max-h-40 space-y-2 overflow-y-auto border-t border-slate-100 pt-3 text-xs">
              {selectedLabItems.map((item) => (
                <li key={item.id} className="flex justify-between gap-2 text-slate-700">
                  <span className="truncate">{item.name}</span>
                  <span className="font-mono font-medium text-[#0B2545] tabular-nums shrink-0">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {bookingCategory === 'lab' && unlockedOffers.length > 0 && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <p className="flex items-center gap-1.5 font-semibold text-emerald-800">
                <Gift className="h-3.5 w-3.5 shrink-0" />
                Complimentary Scheme Included
              </p>
              <p className="mt-1">{unlockedOffers.join(' · ')}</p>
            </div>
          )}

          <dl className="mt-5 divide-y divide-slate-100 text-sm">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-slate-500">Date &amp; Slot</dt>
              <dd className="text-right font-mono text-xs font-medium tabular-nums">
                <span className="text-[#0B2545]">{formatReadableDate(selectedDate)}</span>
                {selectedSlot ? (
                  <span className="text-[#0F52BA]"> · {selectedSlot}</span>
                ) : (
                  <span className="block font-sans text-[11px] font-medium text-amber-700">
                    Select an available slot
                  </span>
                )}
              </dd>
            </div>
            {bookingCategory === 'lab' && homeFee > 0 && (
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">Home Collection</dt>
                <dd className="text-right font-mono font-medium text-[#0B2545] tabular-nums">
                  ₹{homeFee}
                </dd>
              </div>
            )}
            {bookingCategory === 'lab' && labSavings > 0 && (
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="font-medium text-emerald-700">Offer Savings</dt>
                <dd className="text-right font-mono font-semibold text-emerald-700 tabular-nums">
                  −₹{labSavings.toLocaleString('en-IN')}
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="font-semibold text-[#0B2545]">Total Payable</dt>
              <dd className="text-right font-mono text-base font-bold text-[#0B2545] tabular-nums">
                ₹{totalPayable.toLocaleString('en-IN')}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="font-medium text-[#0F52BA]">Pay Now (Advance)</dt>
              <dd className="text-right font-mono text-base font-bold text-[#0F52BA] tabular-nums">
                ₹{advancePayNow.toLocaleString('en-IN')}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-slate-500">Balance at Desk</dt>
              <dd className="text-right font-mono text-sm font-medium text-slate-700 tabular-nums">
                ₹{balanceDue.toLocaleString('en-IN')}
              </dd>
            </div>
          </dl>

          {Object.values(errors).some(Boolean) && (
            <p className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {errors.timeSlot || 'Please complete the highlighted fields to continue.'}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 w-full cursor-pointer rounded-lg bg-[#0F52BA] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#0B3D8F]"
          >
            {advancePayNow > 0
              ? `Pay ₹${advancePayNow.toLocaleString('en-IN')} & Confirm`
              : 'Confirm Appointment'}
          </button>

          <p className="mt-4 flex items-start gap-2 text-xs text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]" />
            <span>
              Instant booking code generated. Advance desk payment is simulated in this preview.
            </span>
          </p>
        </div>
      </div>
    </form>
  );
}
