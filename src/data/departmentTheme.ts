import {
  Activity,
  Baby,
  Bone,
  Brain,
  Droplets,
  HeartPulse,
  Microscope,
  Pill,
  ScanLine,
  ShieldCheck,
  Siren,
  Sparkles,
  Stethoscope,
  Syringe,
} from 'lucide-react';
import { DepartmentId } from '../types/hospital';

export interface DeptTheme {
  icon: typeof HeartPulse;
  circleBg: string;
  circleText: string;
  softBg: string;
  softBorder: string;
  accentText: string;
  activeTab: string;
  buttonBg: string;
}

export const DEPARTMENT_THEMES: Record<DepartmentId, DeptTheme> = {
  cardiology: {
    icon: HeartPulse,
    circleBg: 'bg-rose-100/80',
    circleText: 'text-rose-700',
    softBg: 'bg-rose-50/70',
    softBorder: 'border-rose-200/80',
    accentText: 'text-rose-700',
    activeTab: 'border-rose-300 bg-rose-50 text-rose-900',
    buttonBg: 'bg-rose-700 hover:bg-rose-800',
  },
  emergency: {
    icon: Siren,
    circleBg: 'bg-red-100/80',
    circleText: 'text-red-700',
    softBg: 'bg-red-50/70',
    softBorder: 'border-red-200/80',
    accentText: 'text-red-700',
    activeTab: 'border-red-300 bg-red-50 text-red-900',
    buttonBg: 'bg-red-700 hover:bg-red-800',
  },
  orthopedics: {
    icon: Bone,
    circleBg: 'bg-sky-100/80',
    circleText: 'text-sky-700',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-200/80',
    accentText: 'text-sky-700',
    activeTab: 'border-sky-300 bg-sky-50 text-sky-900',
    buttonBg: 'bg-sky-700 hover:bg-sky-800',
  },
  neurology: {
    icon: Brain,
    circleBg: 'bg-violet-100/80',
    circleText: 'text-violet-700',
    softBg: 'bg-violet-50/70',
    softBorder: 'border-violet-200/80',
    accentText: 'text-violet-700',
    activeTab: 'border-violet-300 bg-violet-50 text-violet-900',
    buttonBg: 'bg-violet-700 hover:bg-violet-800',
  },
  gynecology: {
    icon: Baby,
    circleBg: 'bg-fuchsia-100/80',
    circleText: 'text-fuchsia-700',
    softBg: 'bg-fuchsia-50/70',
    softBorder: 'border-fuchsia-200/80',
    accentText: 'text-fuchsia-700',
    activeTab: 'border-fuchsia-300 bg-fuchsia-50 text-fuchsia-900',
    buttonBg: 'bg-fuchsia-700 hover:bg-fuchsia-800',
  },
  nephrology: {
    icon: Droplets,
    circleBg: 'bg-teal-100/80',
    circleText: 'text-teal-700',
    softBg: 'bg-teal-50/70',
    softBorder: 'border-teal-200/80',
    accentText: 'text-teal-700',
    activeTab: 'border-teal-300 bg-teal-50 text-teal-900',
    buttonBg: 'bg-teal-700 hover:bg-teal-800',
  },
};

export const SERVICE_ICON_THEMES: Record<
  string,
  { icon: typeof Activity; circleBg: string; circleText: string }
> = {
  'srv-imaging': { icon: ScanLine, circleBg: 'bg-indigo-100/80', circleText: 'text-indigo-700' },
  'srv-pathology': { icon: Microscope, circleBg: 'bg-teal-100/80', circleText: 'text-teal-700' },
  'srv-ot': { icon: Syringe, circleBg: 'bg-sky-100/80', circleText: 'text-sky-700' },
  'srv-pharmacy': { icon: Pill, circleBg: 'bg-emerald-100/80', circleText: 'text-emerald-700' },
  'srv-physio': { icon: Activity, circleBg: 'bg-amber-100/80', circleText: 'text-amber-700' },
  'srv-checkup': { icon: Sparkles, circleBg: 'bg-violet-100/80', circleText: 'text-violet-700' },
  'srv-tpa': { icon: ShieldCheck, circleBg: 'bg-blue-100/80', circleText: 'text-blue-700' },
  'srv-dialysis': { icon: Stethoscope, circleBg: 'bg-cyan-100/80', circleText: 'text-cyan-700' },
};
