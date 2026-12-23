import { X } from 'lucide-react';
import { AppointmentRecord, BookingCategory, DepartmentId } from '../types/hospital';
import { AppointmentBookingFlow } from './AppointmentBookingFlow';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingAppointments: AppointmentRecord[];
  initialBookingCategory: BookingCategory;
  initialDepartmentId: DepartmentId;
  initialDoctorId?: string;
  initialLabPackageId?: string;
  onConfirmAppointment: (appointment: AppointmentRecord) => void;
  onOpenPortal: () => void;
}

export function BookingModal({
  isOpen,
  onClose,
  existingAppointments,
  initialBookingCategory,
  initialDepartmentId,
  initialDoctorId,
  initialLabPackageId,
  onConfirmAppointment,
  onOpenPortal,
}: BookingModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/55 p-3 backdrop-blur-xs sm:p-5"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-[#F4F7FA] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold text-[#0E7490]">
              {initialBookingCategory === 'lab'
                ? 'Blood Test & Checkup Booking'
                : 'Online Appointment Booking'}
            </p>
            <h2 id="booking-modal-title" className="font-display text-xl font-bold text-[#0B2545]">
              Schedule Your Visit &amp; Payment
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white p-2 text-slate-600 hover:border-[#0F52BA] hover:text-[#0B2545]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <AppointmentBookingFlow
            existingAppointments={existingAppointments}
            initialBookingCategory={initialBookingCategory}
            initialDepartmentId={initialDepartmentId}
            initialDoctorId={initialDoctorId}
            initialLabPackageId={initialLabPackageId}
            onConfirmAppointment={onConfirmAppointment}
            onOpenPortal={() => {
              onClose();
              onOpenPortal();
            }}
            compact
          />
        </div>
      </div>
    </div>
  );
}
