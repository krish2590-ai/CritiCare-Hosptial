import { INITIAL_DEMO_APPOINTMENTS } from '../data/hospitalData';
import { AppointmentRecord, EmergencyDispatchRecord } from '../types/hospital';

const APPOINTMENTS_KEY = 'criticare_bhandup_appointments_v2';
const LEGACY_APPOINTMENTS_KEY = 'criticare_bhandup_appointments_v1';
const DISPATCHES_KEY = 'criticare_bhandup_dispatches_v1';

function normalizeRecord(raw: Partial<AppointmentRecord>): AppointmentRecord {
  const fee = typeof raw.fee === 'number' ? raw.fee : 0;
  const amountPaid = typeof raw.amountPaid === 'number' ? raw.amountPaid : 0;
  return {
    id: raw.id ?? `apt-${Date.now()}`,
    referenceCode: raw.referenceCode ?? 'CCB-000000',
    bookingCategory: raw.bookingCategory ?? 'doctor',
    departmentId: raw.departmentId ?? 'cardiology',
    departmentName: raw.departmentName ?? 'Cardiology & ICCU',
    doctorId: raw.doctorId,
    doctorName: raw.doctorName,
    doctorSpecialty: raw.doctorSpecialty,
    selectedTests: raw.selectedTests,
    collectionMode: raw.collectionMode,
    collectionAddress: raw.collectionAddress,
    appliedOffer: raw.appliedOffer,
    date: raw.date ?? '',
    timeSlot: raw.timeSlot ?? '',
    visitType: raw.visitType ?? 'In-Hospital Consultation',
    patientName: raw.patientName ?? 'Patient',
    patientAge: raw.patientAge ?? '0',
    patientPhone: raw.patientPhone ?? '',
    patientEmail: raw.patientEmail ?? '',
    notes: raw.notes ?? '',
    fee,
    discountSaved: raw.discountSaved ?? 0,
    paymentMethod: raw.paymentMethod ?? 'Pay at Hospital Desk',
    paymentStatus: raw.paymentStatus ?? 'Pending at Desk',
    amountPaid,
    balanceDue: typeof raw.balanceDue === 'number' ? raw.balanceDue : Math.max(fee - amountPaid, 0),
    transactionId: raw.transactionId,
    status: raw.status ?? 'Confirmed',
    createdAt: raw.createdAt ?? new Date().toISOString(),
  };
}

export function loadAppointments(): AppointmentRecord[] {
  try {
    const raw =
      window.localStorage.getItem(APPOINTMENTS_KEY) ??
      window.localStorage.getItem(LEGACY_APPOINTMENTS_KEY);
    if (!raw) return INITIAL_DEMO_APPOINTMENTS;
    const parsed = JSON.parse(raw) as Partial<AppointmentRecord>[];
    if (!Array.isArray(parsed)) return INITIAL_DEMO_APPOINTMENTS;
    return parsed.map(normalizeRecord);
  } catch {
    return INITIAL_DEMO_APPOINTMENTS;
  }
}

export function saveAppointments(records: AppointmentRecord[]): void {
  try {
    window.localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors in private browsing mode
  }
}

export function loadDispatches(): EmergencyDispatchRecord[] {
  try {
    const raw = window.localStorage.getItem(DISPATCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as EmergencyDispatchRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDispatches(records: EmergencyDispatchRecord[]): void {
  try {
    window.localStorage.setItem(DISPATCHES_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}
