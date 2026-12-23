import { Ambulance, CheckCircle2, PhoneCall, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { COVERAGE_AREAS, generateReferenceCode, HOSPITAL_INFO } from '../data/hospitalData';
import { EmergencyDispatchRecord } from '../types/hospital';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateDispatch: (record: EmergencyDispatchRecord) => void;
}

const EMERGENCY_TYPES = [
  'Cardiac / Chest Pain',
  'Accident / Trauma',
  'Stroke / Loss of Consciousness',
  'Breathing Distress',
  'Maternity / Obstetric Emergency',
  'Other Critical Emergency',
];

export function EmergencyModal({ isOpen, onClose, onCreateDispatch }: EmergencyModalProps) {
  const [callerName, setCallerName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupArea, setPickupArea] = useState(COVERAGE_AREAS[0].area);
  const [emergencyType, setEmergencyType] = useState(EMERGENCY_TYPES[0]);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<EmergencyDispatchRecord | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (callerName.trim().length < 2 || digits.length < 10) {
      setError('Enter your name and a valid 10-digit mobile number for ambulance coordination.');
      return;
    }
    setError('');
    const record: EmergencyDispatchRecord = {
      id: `amb-${Date.now()}`,
      referenceCode: generateReferenceCode('AMB'),
      callerName: callerName.trim(),
      phone: phone.trim(),
      pickupArea,
      emergencyType,
      createdAt: new Date().toISOString(),
    };
    onCreateDispatch(record);
    setConfirmed(record);
  };

  const handleClose = () => {
    setConfirmed(null);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/55 p-4 backdrop-blur-xs"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <p className="text-xs font-semibold text-rose-700">24×7 Rapid Emergency Command</p>
            <h2
              id="emergency-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#0B2545]"
            >
              Emergency Hotline &amp; Ambulance
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close emergency dialog"
            onClick={handleClose}
            className="cursor-pointer rounded-lg border border-slate-300 p-2 text-slate-600 hover:border-slate-500 hover:text-[#0B2545]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={HOSPITAL_INFO.primaryEmergencyHref}
              className="flex flex-col justify-between rounded-xl bg-rose-700 p-4 text-white transition-colors hover:bg-rose-800"
            >
              <span className="text-xs text-rose-100">Direct Casualty</span>
              <span className="mt-1 flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums">
                <PhoneCall className="h-4 w-4 shrink-0" />
                {HOSPITAL_INFO.primaryEmergencyPhone}
              </span>
            </a>
            <a
              href={HOSPITAL_INFO.secondaryEmergencyHref}
              className="flex flex-col justify-between rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-900 transition-colors hover:bg-rose-100"
            >
              <span className="text-xs text-rose-700">Backup Desk</span>
              <span className="mt-1 flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums">
                <PhoneCall className="h-4 w-4 shrink-0 text-rose-700" />
                {HOSPITAL_INFO.secondaryEmergencyPhone}
              </span>
            </a>
            <a
              href="tel:108"
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-4 text-[#0B2545] transition-colors hover:border-[#0F52BA]"
            >
              <span className="text-xs text-slate-500">National EMS</span>
              <span className="mt-1 flex items-center gap-1.5 font-mono text-sm font-bold text-[#0F52BA] tabular-nums">
                <Ambulance className="h-4 w-4 shrink-0" />
                Dial {HOSPITAL_INFO.nationalAmbulance}
              </span>
            </a>
          </div>

          {confirmed ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-emerald-700" />
                <div>
                  <p className="font-display text-lg font-bold text-[#0B2545]">
                    Sample Dispatch Logged · {confirmed.referenceCode}
                  </p>
                  <p className="text-xs text-slate-600">
                    For a real emergency, please also dial {HOSPITAL_INFO.primaryEmergencyPhone} immediately.
                  </p>
                </div>
              </div>
              <dl className="mt-4 space-y-2 border-t border-emerald-200 pt-4 text-sm text-slate-700">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Caller</dt>
                  <dd className="font-semibold text-[#0B2545]">
                    {confirmed.callerName} ({confirmed.phone})
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Pickup Area</dt>
                  <dd className="font-semibold text-[#0B2545]">{confirmed.pickupArea}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Emergency Type</dt>
                  <dd className="font-semibold text-rose-700">{confirmed.emergencyType}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 w-full cursor-pointer rounded-lg bg-[#0B2545] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#133561]"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4 border-t border-slate-200 pt-5">
              <p className="text-sm font-semibold text-[#0B2545]">
                Request Priority Ambulance Callback (Demo Preview)
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="em-name" className="block text-xs font-medium text-slate-700">
                    Caller Name *
                  </label>
                  <input
                    id="em-name"
                    type="text"
                    value={callerName}
                    onChange={(e) => setCallerName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="em-phone" className="block text-xs font-medium text-slate-700">
                    Callback Mobile Number *
                  </label>
                  <input
                    id="em-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder-slate-400 tabular-nums focus:border-rose-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="em-area" className="block text-xs font-medium text-slate-700">
                    Pickup Area
                  </label>
                  <select
                    id="em-area"
                    value={pickupArea}
                    onChange={(e) => setPickupArea(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-600 focus:outline-none"
                  >
                    {COVERAGE_AREAS.map((item) => (
                      <option key={item.area} value={item.area}>
                        {item.area} (~{item.eta})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="em-type" className="block text-xs font-medium text-slate-700">
                    Emergency Category
                  </label>
                  <select
                    id="em-type"
                    value={emergencyType}
                    onChange={(e) => setEmergencyType(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-600 focus:outline-none"
                  >
                    {EMERGENCY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {error && <p className="text-xs text-rose-700">{error}</p>}
              <button
                type="submit"
                className="w-full cursor-pointer rounded-lg bg-rose-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-800"
              >
                Send Ambulance Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
