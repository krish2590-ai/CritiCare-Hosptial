import { MapPin, PhoneCall } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AppointmentBookingFlow } from './components/AppointmentBookingFlow';
import { DepartmentDirectory } from './components/DepartmentDirectory';
import { DoctorsSection } from './components/DoctorsSection';
import { EmergencyModal } from './components/EmergencyModal';
import { EmergencySection } from './components/EmergencySection';
import { Footer } from './components/Footer';
import { AppPage, HomePage } from './components/HomePage';
import { LabTestsAndOffersSection } from './components/LabTestsAndOffersSection';
import { Navbar } from './components/Navbar';
import { PageHeader } from './components/PageHeader';
import { PatientPortalPage } from './components/PatientPortalPage';
import { HOSPITAL_INFO } from './data/hospitalData';
import {
  AppointmentRecord,
  BookingCategory,
  DepartmentId,
  Doctor,
  EmergencyDispatchRecord,
} from './types/hospital';
import {
  loadAppointments,
  loadDispatches,
  saveAppointments,
  saveDispatches,
} from './utils/storage';

const VALID_PAGES: AppPage[] = [
  'home',
  'departments',
  'doctors',
  'lab-tests',
  'book',
  'emergency',
  'portal',
];

function getInitialPageFromHash(): AppPage {
  const hash = window.location.hash.replace(/^#\/?/, '') as AppPage;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>(() => getInitialPageFromHash());

  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() =>
    loadAppointments(),
  );
  const [dispatches, setDispatches] = useState<EmergencyDispatchRecord[]>(() =>
    loadDispatches(),
  );

  const [doctorDeptFilter, setDoctorDeptFilter] = useState<DepartmentId | 'all'>('all');
  const [bookingCategory, setBookingCategory] = useState<BookingCategory>('doctor');
  const [bookingDeptId, setBookingDeptId] = useState<DepartmentId>('cardiology');
  const [bookingDoctorId, setBookingDoctorId] = useState<string | undefined>(undefined);
  const [bookingLabPackageId, setBookingLabPackageId] = useState<string | undefined>(undefined);

  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);

  useEffect(() => {
    saveAppointments(appointments);
  }, [appointments]);

  useEffect(() => {
    saveDispatches(dispatches);
  }, [dispatches]);

  // Keep browser Back/Forward in sync with hash routes
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: AppPage) => {
    setActivePage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleConfirmAppointment = (record: AppointmentRecord) => {
    setAppointments((prev) => [record, ...prev]);
  };

  const handleCancelAppointment = (appointmentId: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === appointmentId ? { ...apt, status: 'Cancelled' } : apt)),
    );
  };

  const handleCreateDispatch = (record: EmergencyDispatchRecord) => {
    setDispatches((prev) => [record, ...prev]);
  };

  const handleOpenDepartment = (departmentId: DepartmentId) => {
    setBookingDeptId(departmentId);
    setBookingDoctorId(undefined);
    navigate('departments');
  };

  const handleSelectDepartmentForBooking = (departmentId: DepartmentId) => {
    setBookingCategory('doctor');
    setBookingDeptId(departmentId);
    setBookingDoctorId(undefined);
    setBookingLabPackageId(undefined);
    navigate('book');
  };

  const handleViewDoctorsByDepartment = (departmentId: DepartmentId | 'all') => {
    setDoctorDeptFilter(departmentId);
    navigate('doctors');
  };

  const handleBookDoctor = (doctor: Doctor) => {
    setBookingCategory('doctor');
    setBookingDeptId(doctor.departmentId);
    setBookingDoctorId(doctor.id);
    setBookingLabPackageId(undefined);
    navigate('book');
  };

  const handleOpenBookingCategory = (category: BookingCategory, labPackageId?: string) => {
    setBookingCategory(category);
    setBookingDoctorId(undefined);
    setBookingLabPackageId(labPackageId);
    navigate('book');
  };

  const confirmedAppointmentsCount = appointments.filter((a) => a.status === 'Confirmed').length;

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-slate-900">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        onOpenDepartment={handleOpenDepartment}
        onOpenDoctorsByDepartment={handleViewDoctorsByDepartment}
        onOpenBookingCategory={handleOpenBookingCategory}
        onOpenQuickEmergencyPopup={() => setEmergencyModalOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenQuickEmergencyPopup={() => setEmergencyModalOpen(true)}
            onBookFeaturedOffer={() => handleOpenBookingCategory('lab', 'pkg-full-body')}
            confirmedCount={confirmedAppointmentsCount}
          />
        )}

        {activePage === 'departments' && (
          <div>
            <PageHeader
              kicker="Centres of Excellence"
              title="Departments & Specialised Services"
              description="Explore our clinical departments, readiness metrics, and 24×7 diagnostic facilities."
              onBackHome={() => navigate('home')}
            />
            <DepartmentDirectory
              initialDepartmentId={bookingDeptId}
              onSelectDepartmentForBooking={handleSelectDepartmentForBooking}
              onViewDoctorsByDepartment={handleViewDoctorsByDepartment}
            />
          </div>
        )}

        {activePage === 'doctors' && (
          <div>
            <PageHeader
              kicker="Specialist Faculty"
              title="Doctors Directory & OPD Timings"
              description="Filter by specialty or search by name to review doctor ages, qualifications, and consultation fees."
              onBackHome={() => navigate('home')}
            />
            <DoctorsSection
              selectedDepartmentFilter={doctorDeptFilter}
              onChangeDepartmentFilter={setDoctorDeptFilter}
              onBookDoctor={handleBookDoctor}
            />
          </div>
        )}

        {activePage === 'lab-tests' && (
          <div>
            <PageHeader
              kicker="Diagnostics & Preventive Schemes"
              title="Blood Test Charges & Health Offers"
              description="Transparent pathology rates, home sample collection, and complimentary therapy packages."
              onBackHome={() => navigate('home')}
            />
            <LabTestsAndOffersSection
              onBookLabPackage={(pkgId) => handleOpenBookingCategory('lab', pkgId)}
            />
          </div>
        )}

        {activePage === 'book' && (
          <div className="bg-[#F4F7FA]">
            <PageHeader
              kicker="Online Booking & Payment Desk"
              title="Book Doctor Visits, Blood Tests & Offers"
              description="Pick your slot, enter contact details, and choose Pay at Hospital Desk or advance confirmation."
              onBackHome={() => navigate('home')}
              rightSlot={
                <div className="flex items-center gap-2.5">
                  <a
                    href={HOSPITAL_INFO.primaryEmergencyHref}
                    title={`Call ${HOSPITAL_INFO.primaryEmergencyPhone}`}
                    aria-label={`Call ${HOSPITAL_INFO.primaryEmergencyPhone}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0B2545] transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <PhoneCall className="h-4 w-4" />
                  </a>
                  <a
                    href={HOSPITAL_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open map in new window"
                    aria-label="Open hospital location in map"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0B2545] transition-colors hover:border-[#0F52BA] hover:bg-blue-50 hover:text-[#0F52BA]"
                  >
                    <MapPin className="h-4 w-4" />
                  </a>
                </div>
              }
            />
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
              <AppointmentBookingFlow
                existingAppointments={appointments}
                initialBookingCategory={bookingCategory}
                initialDepartmentId={bookingDeptId}
                initialDoctorId={bookingDoctorId}
                initialLabPackageId={bookingLabPackageId}
                onConfirmAppointment={handleConfirmAppointment}
                onOpenPortal={() => navigate('portal')}
              />
            </div>
          </div>
        )}

        {activePage === 'emergency' && (
          <div>
            <PageHeader
              kicker="24×7 Rapid Care"
              title="Emergency Hotline, Ambulance & Map"
              description="Immediate casualty contact numbers, central suburb ETAs, and Google Maps directions."
              onBackHome={() => navigate('home')}
            />
            <EmergencySection onOpenEmergencyModal={() => setEmergencyModalOpen(true)} />
          </div>
        )}

        {activePage === 'portal' && (
          <div className="bg-[#F4F7FA]">
            <PageHeader
              kicker="Digital Records"
              title="Patient Portal"
              description="View confirmed consultations, blood test bookings, payment desk receipts, lab reports, and prescriptions."
              onBackHome={() => navigate('home')}
            />
            <PatientPortalPage
              appointments={appointments}
              onCancelAppointment={handleCancelAppointment}
              onOpenBooking={() => handleOpenBookingCategory('doctor')}
            />
          </div>
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenQuickEmergencyPopup={() => setEmergencyModalOpen(true)}
      />

      {/* Compact Floating Emergency Pop-up Trigger */}
      <button
        type="button"
        aria-label="Open 24x7 Emergency Pop-up"
        onClick={() => setEmergencyModalOpen(true)}
        className="fixed bottom-4 right-4 z-30 inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-rose-700 px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-rose-800 sm:bottom-6 sm:right-6"
      >
        <PhoneCall className="h-4 w-4 shrink-0" />
        <span className="whitespace-nowrap">Emergency 24×7</span>
      </button>

      {/* Instant Emergency Pop-up accessible from any page */}
      <EmergencyModal
        isOpen={emergencyModalOpen}
        onClose={() => setEmergencyModalOpen(false)}
        onCreateDispatch={handleCreateDispatch}
      />
    </div>
  );
}
