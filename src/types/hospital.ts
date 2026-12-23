export type DepartmentId =
  | 'cardiology'
  | 'emergency'
  | 'orthopedics'
  | 'neurology'
  | 'gynecology'
  | 'nephrology';

export interface DepartmentMetric {
  label: string;
  value: string;
}

export interface Department {
  id: DepartmentId;
  name: string;
  shortName: string;
  headline: string;
  description: string;
  capabilities: string[];
  metrics: DepartmentMetric[];
  floor: string;
  timings: string;
}

export interface DirectoryService {
  id: string;
  name: string;
  category: string;
  availability: string;
  summary: string;
  departmentId: DepartmentId;
}

export interface Doctor {
  id: string;
  name: string;
  initials: string;
  age: number;
  specialty: string;
  departmentId: DepartmentId;
  qualifications: string;
  experienceYears: number;
  languages: string;
  opdSchedule: string;
  consultationFee: number;
  slotDurationMin: number;
  morningSlots: string[];
  eveningSlots: string[];
  portrait?: string;
}

export type VisitType = 'In-Hospital Consultation' | 'Video Consultation' | 'Priority Same-Day OPD';

export type BookingCategory = 'doctor' | 'lab';

export type LabCategory = 'Blood Test' | 'Health Checkup' | 'Imaging';

export interface LabTestPackage {
  id: string;
  name: string;
  category: LabCategory;
  price: number;
  originalPrice?: number;
  sampleType: string;
  reportTime: string;
  fastingRequired: boolean;
  includes: string[];
  freeOffer?: string;
  preparationNote?: string;
}

export interface HealthOfferScheme {
  id: string;
  title: string;
  badgeText: string;
  price: number;
  originalPrice: number;
  complimentaryBenefit: string;
  description: string;
  linkedPackageId: string;
  highlights: string[];
}

export type PaymentOption =
  | 'Pay at Hospital Desk'
  | 'Pay Advance (UPI)'
  | 'Pay Advance (Card / NetBanking)';

export type AdvancePlan = 'full' | 'half';

export interface AppointmentRecord {
  id: string;
  referenceCode: string;
  bookingCategory: BookingCategory;
  departmentId: DepartmentId;
  departmentName: string;
  doctorId?: string;
  doctorName?: string;
  doctorSpecialty?: string;
  selectedTests?: string[];
  collectionMode?: 'Hospital Lab Visit' | 'Home Sample Collection';
  collectionAddress?: string;
  appliedOffer?: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  visitType: VisitType;
  patientName: string;
  patientAge: string;
  patientPhone: string;
  patientEmail: string;
  notes: string;
  fee: number;
  discountSaved?: number;
  paymentMethod: PaymentOption;
  paymentStatus: 'Pending at Desk' | 'Advance Paid (Demo)' | 'Paid Online (Demo)';
  amountPaid: number;
  balanceDue: number;
  transactionId?: string;
  status: 'Confirmed' | 'Cancelled';
  createdAt: string;
}

export interface EmergencyDispatchRecord {
  id: string;
  referenceCode: string;
  callerName: string;
  phone: string;
  pickupArea: string;
  emergencyType: string;
  createdAt: string;
}

export interface LabReportItem {
  id: string;
  testName: string;
  orderedBy: string;
  date: string;
  status: 'Ready' | 'In Progress';
  summary: string;
  values: { parameter: string; result: string; range: string }[];
}

export interface PrescriptionItem {
  id: string;
  doctorName: string;
  department: string;
  date: string;
  medications: { name: string; dosage: string; duration: string }[];
}
