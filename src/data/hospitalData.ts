import {
  AppointmentRecord,
  Department,
  DirectoryService,
  Doctor,
  HealthOfferScheme,
  LabReportItem,
  LabTestPackage,
  PrescriptionItem,
} from '../types/hospital';

export const HOSPITAL_INFO = {
  brandName: 'CritiCare',
  fullName: 'CritiCare Hospital Bhandup',
  address: '1st Floor, A-Wing, Sahajivan Heights, Jangal Mangal Road, Kokan Nagar, Bhandup West, Mumbai 400078',
  landmark: 'Near Kokan Nagar Bus Stop, Bhandup West',
  primaryEmergencyPhone: '+91 98200 43466',
  primaryEmergencyHref: 'tel:+919820043466',
  secondaryEmergencyPhone: '+91 98679 37739',
  secondaryEmergencyHref: 'tel:+919867937739',
  nationalAmbulance: '108',
  email: 'care@criticarebhandup.in',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bhandup+Criti+Care+Hospital+Sahajivan+Heights+Jangal+Mangal+Road+Kokan+Nagar+Bhandup+West+Mumbai+400078',
  heroImage: '/src/assets/images/hero_medical_holo_1798006546625.jpg',
  iccuImage: '/src/assets/images/department_iccu_1798006544710.jpg',
};

export const HERO_ROTATING_PHRASES = [
  'When Seconds Matter',
  'Built for Mumbaikars',
  'Guided by Specialists',
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardiology',
    name: 'Cardiology & ICCU',
    shortName: 'Cardiology',
    headline: 'Rapid Cardiac Response & ICCU Precision',
    description:
      'Continuous telemetry monitoring, bedside echocardiography, and dedicated cardiac intensivists built for acute coronary emergencies and long-term heart care.',
    capabilities: [
      '24×7 Acute Chest Pain Triage & Rapid 12-Lead ECG Protocol',
      'Dedicated Intensive Cardiac Care Unit (ICCU) with Central Telemetry',
      '2D Echocardiography, Color Doppler & Stress Testing',
      'Post-Angioplasty Recovery & Preventive Cardiac Clinics',
    ],
    metrics: [
      { label: 'Door-to-ECG Readiness', value: '< 5 Min' },
      { label: 'Dedicated ICCU Beds', value: '14 Beds' },
      { label: '24×7 Cardiologist On-Call', value: '365 Days' },
    ],
    floor: '1st Floor · Wing A',
    timings: 'OPD 09:00 AM – 08:30 PM · ICCU 24×7',
  },
  {
    id: 'emergency',
    name: 'Emergency & Trauma',
    shortName: 'Emergency',
    headline: '24×7 Critical Triage & Trauma Stabilization',
    description:
      'Immediate stabilization for road trauma, cardiac arrest, respiratory distress, and acute poisoning with direct ambulance bay access along Jangal Mangal Road.',
    capabilities: [
      'Priority Resuscitation Bays with Multiparameter Ventilator Support',
      'Rapid Trauma, Fracture & Hemorrhage Control Protocol',
      'Dedicated ACLS & BLS Ambulance Dispatch Across Central Suburbs',
      'Immediate Escalation to Surgical, Cardiac & Neuro Specialists',
    ],
    metrics: [
      { label: 'Initial Triage Response', value: '< 4 Min' },
      { label: 'Ambulance Readiness', value: '24×7 Live' },
      { label: 'Emergency Coverage', value: 'All Days' },
    ],
    floor: 'Ground Access · Wing A',
    timings: 'Open 24 Hours · 7 Days a Week',
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Joint',
    shortName: 'Orthopedics',
    headline: 'Joint Preservation & Minimally Invasive Spine Care',
    description:
      'Comprehensive bone, joint, and sports-injury management from digital fracture alignment and arthroscopy to total knee and hip replacement.',
    capabilities: [
      'Total Knee & Hip Replacement with Guided Mobility Rehab',
      'Arthroscopic Ligament Repair & Sports Injury Recovery',
      'Complex Trauma & Poly-Fracture Fixation Surgery',
      'Osteoporosis Screening & Spine Pain Management Clinics',
    ],
    metrics: [
      { label: 'Post-Op Mobility Protocol', value: '24 Hours' },
      { label: 'Day-Care Arthroscopy Rate', value: '91.5%' },
      { label: 'Dedicated Ortho Specialists', value: '6 Surgeons' },
    ],
    floor: '1st Floor · Suite 104',
    timings: 'Mon–Sat · 10:00 AM – 08:00 PM',
  },
  {
    id: 'neurology',
    name: 'Neurology & Stroke',
    shortName: 'Neurology',
    headline: 'Golden-Hour Stroke & Neuro-Critical Care',
    description:
      'Focused diagnosis and rapid intervention for ischemic stroke, epilepsy, vertigo, neuropathy, and neuro-critical ICU management.',
    capabilities: [
      'Stroke Alert Protocol with Immediate CT/Neuro Assessment',
      'Epilepsy, Migraine & Chronic Headache Evaluation Clinics',
      'Nerve Conduction Studies & Neuro-Rehabilitation Planning',
      '24×7 Neuro-Intensive Monitoring for Head Injury Cases',
    ],
    metrics: [
      { label: 'Stroke Assessment Window', value: '< 20 Min' },
      { label: 'Continuous Neuro ICU Care', value: '24×7' },
      { label: 'Specialist Follow-Up SLA', value: 'Same Day' },
    ],
    floor: '1st Floor · Suite 108',
    timings: 'Mon–Sat · 10:30 AM – 07:30 PM',
  },
  {
    id: 'gynecology',
    name: 'Obstetrics & Gynecology',
    shortName: 'Gynecology',
    headline: 'Maternity, Women’s Health & Laparoscopic Care',
    description:
      'Personalized antenatal care, high-risk pregnancy monitoring, painless delivery support, and minimally invasive gynecological procedures.',
    capabilities: [
      'High-Risk Pregnancy Monitoring & Antenatal Wellness',
      'Minimally Invasive Laparoscopic & Hysteroscopic Surgery',
      'PCOS, Hormonal Health & Preventive Cervical Screening',
      'Postnatal Recovery & Neonatal Resuscitation Support',
    ],
    metrics: [
      { label: 'Obstetric Readiness', value: '24×7 On-Call' },
      { label: 'Minimally Invasive Rate', value: '88.0%' },
      { label: 'Private Recovery Suites', value: '12 Rooms' },
    ],
    floor: '1st Floor · Women’s Wing',
    timings: 'Mon–Sat · 09:30 AM – 08:00 PM',
  },
  {
    id: 'nephrology',
    name: 'Nephrology & Dialysis',
    shortName: 'Nephrology',
    headline: 'Kidney Care, Hemodialysis & Internal Medicine',
    description:
      'Integrated management for acute kidney injury, chronic kidney disease, hypertension, diabetes complications, and monitored hemodialysis sessions.',
    capabilities: [
      'Scheduled & Emergency Hemodialysis with Water-Quality Monitoring',
      'Chronic Kidney Disease (CKD) Progression & Nutrition Counseling',
      'Acute Fever, Diabetes, Thyroid & Multi-Organ Care',
      'Pre-Operative Medical Fitness & Critical Care Consults',
    ],
    metrics: [
      { label: 'Dialysis Monitoring Ratio', value: '1 : 2' },
      { label: 'Lab Turnaround (Urgent)', value: '< 45 Min' },
      { label: 'Weekly Dialysis Slots', value: 'Open Daily' },
    ],
    floor: '1st Floor · Critical Wing',
    timings: 'Mon–Sun · 08:00 AM – 09:00 PM',
  },
];

export const DIRECTORY_SERVICES: DirectoryService[] = [
  {
    id: 'srv-imaging',
    name: 'Diagnostic Imaging & Digital X-Ray',
    category: 'Diagnostics',
    availability: '24×7',
    summary: 'Bedside digital radiography, ultrasound, Doppler, and coordinated CT/MRI reporting.',
    departmentId: 'emergency',
  },
  {
    id: 'srv-pathology',
    name: 'Pathology & Critical Lab',
    category: 'Laboratory',
    availability: '24×7',
    summary: 'Rapid cardiac enzymes, hematology, biochemistry, and arterial blood gas panels.',
    departmentId: 'nephrology',
  },
  {
    id: 'srv-ot',
    name: 'Modular Operation Theatres',
    category: 'Surgery',
    availability: '24×7 On-Call',
    summary: 'HEPA-filtered surgical suites supporting orthopedic, laparoscopic, and emergency trauma procedures.',
    departmentId: 'orthopedics',
  },
  {
    id: 'srv-pharmacy',
    name: 'In-House Hospital Pharmacy',
    category: 'Support',
    availability: '24×7',
    summary: 'Stocked emergency, cardiac, critical care, and post-discharge medications under pharmacist review.',
    departmentId: 'emergency',
  },
  {
    id: 'srv-physio',
    name: 'Physiotherapy & Mobility Rehab',
    category: 'Rehabilitation',
    availability: '08:00 AM – 08:00 PM',
    summary: 'Post-joint replacement training, stroke neuro-rehab, and chest physiotherapy in ICU.',
    departmentId: 'orthopedics',
  },
  {
    id: 'srv-checkup',
    name: 'Preventive Health Packages',
    category: 'Wellness',
    availability: 'Mon–Sat',
    summary: 'Curated cardiac, executive, senior citizen, and diabetes screening profiles with doctor review.',
    departmentId: 'cardiology',
  },
  {
    id: 'srv-tpa',
    name: 'Cashless Insurance & TPA Desk',
    category: 'Patient Services',
    availability: '09:00 AM – 07:00 PM',
    summary: 'Pre-authorization support across major public and private health insurance providers.',
    departmentId: 'emergency',
  },
  {
    id: 'srv-dialysis',
    name: 'Emergency Dialysis Support',
    category: 'Critical Care',
    availability: '24×7 On-Call',
    summary: 'Dedicated renal care bays integrated with critical care monitoring and nephrology rounds.',
    departmentId: 'nephrology',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-kulkarni',
    name: 'Dr. Rajesh Kulkarni',
    initials: 'RK',
    age: 52,
    specialty: 'Interventional Cardiology & ICCU',
    departmentId: 'cardiology',
    qualifications: 'MBBS, MD (Medicine), DM (Cardiology)',
    experienceYears: 24,
    languages: 'English, Marathi, Hindi',
    opdSchedule: 'Mon–Sat · 09:30 AM – 01:00 PM & 05:30 PM – 08:00 PM',
    consultationFee: 1000,
    slotDurationMin: 20,
    morningSlots: ['09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:15 PM'],
    eveningSlots: ['05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM'],
    portrait: '/src/assets/images/doctor_cardio_1798006546526.jpg',
  },
  {
    id: 'doc-sharma',
    name: 'Dr. Priya Sharma',
    initials: 'PS',
    age: 44,
    specialty: 'Neurology & Stroke Care',
    departmentId: 'neurology',
    qualifications: 'MBBS, MD (Medicine), DM (Neurology)',
    experienceYears: 17,
    languages: 'English, Hindi, Gujarati',
    opdSchedule: 'Mon–Sat · 10:30 AM – 01:30 PM & 04:30 PM – 07:00 PM',
    consultationFee: 950,
    slotDurationMin: 20,
    morningSlots: ['10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:45 PM'],
    eveningSlots: ['04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM'],
    portrait: '/src/assets/images/doctor_neuro_1798006545512.jpg',
  },
  {
    id: 'doc-vsingh',
    name: 'Dr. Vikram Singh',
    initials: 'VS',
    age: 48,
    specialty: 'Orthopedics & Robotic Joint Surgery',
    departmentId: 'orthopedics',
    qualifications: 'MBBS, MS (Ortho), Fellowship in Arthroplasty',
    experienceYears: 20,
    languages: 'English, Hindi, Punjabi',
    opdSchedule: 'Mon–Sat · 10:00 AM – 01:00 PM & 05:00 PM – 08:00 PM',
    consultationFee: 900,
    slotDurationMin: 15,
    morningSlots: ['10:00 AM', '10:30 AM', '11:00 AM', '11:45 AM', '12:30 PM'],
    eveningSlots: ['05:00 PM', '05:30 PM', '06:00 PM', '06:45 PM', '07:30 PM'],
    portrait: '/src/assets/images/doctor_ortho_1798006546897.jpg',
  },
  {
    id: 'doc-asingh',
    name: 'Dr. Amara Singh',
    initials: 'AS',
    age: 41,
    specialty: 'Obstetrics & Gynecology',
    departmentId: 'gynecology',
    qualifications: 'MBBS, MS (OBG), FMAS (Laparoscopy)',
    experienceYears: 14,
    languages: 'English, Hindi, Marathi',
    opdSchedule: 'Mon–Sat · 09:30 AM – 12:30 PM & 05:00 PM – 07:30 PM',
    consultationFee: 850,
    slotDurationMin: 20,
    morningSlots: ['09:30 AM', '10:00 AM', '10:45 AM', '11:15 AM', '12:00 PM'],
    eveningSlots: ['05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM'],
    portrait: '/src/assets/images/doctor_gynec_1798006546781.jpg',
  },
  {
    id: 'doc-deshmukh',
    name: 'Dr. Sameer Deshmukh',
    initials: 'SD',
    age: 39,
    specialty: 'Emergency & Critical Care Medicine',
    departmentId: 'emergency',
    qualifications: 'MBBS, MD (Emergency Medicine), IDCCM',
    experienceYears: 12,
    languages: 'English, Marathi, Hindi',
    opdSchedule: 'Daily Shifts · Priority Trauma & Walk-In Triage',
    consultationFee: 800,
    slotDurationMin: 15,
    morningSlots: ['09:00 AM', '09:30 AM', '10:15 AM', '11:00 AM', '11:45 AM'],
    eveningSlots: ['04:00 PM', '04:45 PM', '05:30 PM', '06:15 PM', '07:15 PM'],
  },
  {
    id: 'doc-gokhale',
    name: 'Dr. Neha Gokhale',
    initials: 'NG',
    age: 45,
    specialty: 'Nephrology & Internal Medicine',
    departmentId: 'nephrology',
    qualifications: 'MBBS, MD (Internal Medicine), DNB (Nephrology)',
    experienceYears: 18,
    languages: 'English, Marathi, Hindi',
    opdSchedule: 'Mon–Sat · 09:00 AM – 12:30 PM & 05:30 PM – 08:00 PM',
    consultationFee: 900,
    slotDurationMin: 20,
    morningSlots: ['09:00 AM', '09:45 AM', '10:30 AM', '11:15 AM', '12:00 PM'],
    eveningSlots: ['05:30 PM', '06:00 PM', '06:45 PM', '07:30 PM'],
  },
];

export const COVERAGE_AREAS = [
  { area: 'Bhandup West (Kokan Nagar)', eta: '6–10 min' },
  { area: 'Bhandup East & Nahur', eta: '10–14 min' },
  { area: 'Kanjurmarg & Vikhroli', eta: '12–18 min' },
  { area: 'Mulund West & Powai', eta: '14–20 min' },
];

export const HOME_COLLECTION_FEE = 150;
export const FREE_HOME_COLLECTION_THRESHOLD = 1500;

export const LAB_COLLECTION_SLOTS = {
  morning: ['07:00 AM', '07:30 AM', '08:00 AM', '08:30 AM', '09:15 AM', '10:00 AM'],
  afternoon: ['11:00 AM', '12:00 PM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'],
};

export const LAB_TESTS_AND_PACKAGES: LabTestPackage[] = [
  {
    id: 'pkg-full-body',
    name: 'Master Full Body Checkup (72 Tests)',
    category: 'Health Checkup',
    price: 2999,
    originalPrice: 5200,
    sampleType: 'Blood & Urine',
    reportTime: 'Same Day Evening',
    fastingRequired: true,
    includes: [
      'CBC, ESR & Blood Grouping',
      'HbA1c, Fasting Sugar & Lipid Profile',
      'Liver (LFT), Kidney (RFT) & Thyroid (T3/T4/TSH)',
      'Vitamin D3, Vitamin B12 & Iron Studies',
      'ECG & Urine Routine Analysis',
    ],
    freeOffer: 'FREE Acupuncture Therapy Session (worth ₹800)',
    preparationNote:
      'Fast for 10–12 hours overnight (plain water allowed). Avoid alcohol/heavy meals 24 hrs prior and bring your first-morning urine sample if requested.',
  },
  {
    id: 'pkg-cardiac-wellness',
    name: 'Advanced Cardiac Wellness Check',
    category: 'Health Checkup',
    price: 3999,
    originalPrice: 6500,
    sampleType: 'Blood & Echo',
    reportTime: 'Same Day',
    fastingRequired: true,
    includes: [
      'Lipid Profile, hs-CRP & Cardiac Risk Markers',
      'HbA1c, Kidney Function & Electrolytes',
      '12-Lead ECG & Blood Pressure Evaluation',
      '2D Echocardiography Screening',
    ],
    freeOffer: 'FREE Cardiologist Review Consultation',
    preparationNote:
      'Fast for 10 hours before your blood sample (plain water allowed). Wear a loose front-open shirt for ECG/2D Echo and carry past heart reports.',
  },
  {
    id: 'pkg-senior-care',
    name: 'Senior Citizen Care Package (65+ Tests)',
    category: 'Health Checkup',
    price: 2499,
    originalPrice: 4400,
    sampleType: 'Blood & Urine',
    reportTime: 'Same Day Evening',
    fastingRequired: true,
    includes: [
      'CBC, Diabetes, Thyroid & Lipid Panel',
      'Calcium, Phosphorus & Bone Density Screen',
      'Liver & Kidney Function Profile',
      'Vitamin B12 & Uric Acid',
    ],
    freeOffer: 'FREE Home Sample Collection & Physio Check',
    preparationNote:
      'Fast for 10 hours before sample collection (plain water allowed). Continue BP/heart medicines unless advised otherwise by your doctor.',
  },
  {
    id: 'pkg-womens-health',
    name: 'Women’s Complete Health & Hormone Panel',
    category: 'Health Checkup',
    price: 2799,
    originalPrice: 4800,
    sampleType: 'Blood & Urine',
    reportTime: '24 Hours',
    fastingRequired: true,
    includes: [
      'CBC, Iron, Ferritin & Calcium Profile',
      'Thyroid (TSH, Free T4) & Hormone Screen',
      'Vitamin D3, Vitamin B12 & HbA1c',
      'Liver & Kidney Health Check',
    ],
    freeOffer: 'FREE Nutrition & Diet Counseling Session',
    preparationNote:
      'Fast for 10 hours before your test (plain water allowed). Avoid taking thyroid medication or iron/vitamin supplements until after the blood draw.',
  },
  {
    id: 'tst-cbc',
    name: 'Complete Blood Count (CBC)',
    category: 'Blood Test',
    price: 350,
    sampleType: 'Blood (EDTA)',
    reportTime: '3 Hours',
    fastingRequired: false,
    includes: ['Hemoglobin, RBC, WBC, Platelets, Differential Count'],
    preparationNote: 'No fasting required. Stay well-hydrated with plain water before the blood draw.',
  },
  {
    id: 'tst-hba1c',
    name: 'HbA1c & Fasting Glucose Profile',
    category: 'Blood Test',
    price: 550,
    sampleType: 'Blood',
    reportTime: '4 Hours',
    fastingRequired: true,
    includes: ['3-Month Average Sugar (HbA1c), Fasting Plasma Glucose'],
    preparationNote:
      'Fast for 10 hours before the test (no food, tea, coffee, or milk; plain water is allowed). Morning slots (7:00–10:00 AM) are recommended.',
  },
  {
    id: 'tst-lipid',
    name: 'Lipid Profile (Cholesterol Panel)',
    category: 'Blood Test',
    price: 650,
    sampleType: 'Blood',
    reportTime: '5 Hours',
    fastingRequired: true,
    includes: ['Total Cholesterol, HDL, LDL, VLDL, Triglycerides, Ratio'],
    preparationNote:
      'Fast for 10–12 hours before sample collection (plain water allowed). Avoid oily food and alcohol for 24 hours prior.',
  },
  {
    id: 'tst-thyroid',
    name: 'Thyroid Profile (T3, T4, TSH)',
    category: 'Blood Test',
    price: 600,
    sampleType: 'Blood',
    reportTime: '6 Hours',
    fastingRequired: false,
    includes: ['Triiodothyronine (T3), Thyroxine (T4), TSH Ultra-Sensitive'],
    preparationNote:
      'No strict fasting required, though a morning sample before taking thyroid tablets gives the most consistent TSH reading.',
  },
  {
    id: 'tst-vitamins',
    name: 'Vitamin D3 & Vitamin B12 Combo',
    category: 'Blood Test',
    price: 1499,
    originalPrice: 2200,
    sampleType: 'Blood',
    reportTime: 'Same Day Evening',
    fastingRequired: false,
    includes: ['25-OH Vitamin D3, Serum Vitamin B12'],
    freeOffer: 'FREE Dietitian Tips Sheet',
    preparationNote:
      'No fasting required. Pause Vitamin D or B12 supplements for 48 hours prior if advised by your doctor.',
  },
  {
    id: 'tst-lft-rft',
    name: 'Liver & Kidney Function (LFT + RFT)',
    category: 'Blood Test',
    price: 1100,
    sampleType: 'Blood',
    reportTime: '6 Hours',
    fastingRequired: true,
    includes: ['Bilirubin, SGOT, SGPT, Creatinine, Urea, Uric Acid, Electrolytes'],
    preparationNote:
      'Fast for 10 hours before the blood test (plain water allowed). Avoid heavy exercise and alcohol for 24 hours prior.',
  },
  {
    id: 'tst-troponin',
    name: 'Cardiac Risk Troponin-I (Urgent)',
    category: 'Blood Test',
    price: 1250,
    sampleType: 'Blood',
    reportTime: '45 Min (STAT)',
    fastingRequired: false,
    includes: ['High-Sensitivity Troponin-I for rapid cardiac evaluation'],
    preparationNote:
      'No fasting required (urgent test). Inform the lab desk immediately if experiencing chest pain or breathlessness.',
  },
  {
    id: 'tst-fever',
    name: 'Dengue, Malaria & Fever Panel',
    category: 'Blood Test',
    price: 950,
    sampleType: 'Blood',
    reportTime: '4 Hours',
    fastingRequired: false,
    includes: ['CBC, Dengue NS1/IgM/IgG, Malaria Antigen, CRP'],
    preparationNote:
      'No fasting required. Mention the number of days since fever started and any fever medicines already taken.',
  },
  {
    id: 'img-xray',
    name: 'Digital Chest X-Ray (PA View)',
    category: 'Imaging',
    price: 500,
    sampleType: 'Imaging',
    reportTime: '1 Hour',
    fastingRequired: false,
    includes: ['High-resolution digital film + radiologist summary'],
    preparationNote:
      'No fasting required. Wear loose, buttonless clothing and remove metal chains/jewelry. Inform staff if pregnant or possibly pregnant.',
  },
  {
    id: 'img-echo',
    name: '2D Echocardiography & Color Doppler',
    category: 'Imaging',
    price: 1800,
    sampleType: 'Ultrasound',
    reportTime: 'Same Day',
    fastingRequired: false,
    includes: ['Valve function, ejection fraction & chamber assessment'],
    preparationNote:
      'No fasting required. Wear a comfortable loose front-open shirt and bring any previous ECG or cardiology reports.',
  },
];

export const HEALTH_OFFER_SCHEMES: HealthOfferScheme[] = [
  {
    id: 'offer-full-body',
    title: 'Master Full Body Checkup',
    badgeText: 'Best Value · 72 Parameters',
    price: 2999,
    originalPrice: 5200,
    complimentaryBenefit: 'FREE Acupuncture Therapy Session (worth ₹800)',
    description:
      'Complete annual blood, thyroid, liver, kidney, vitamin, and cardiac screen with a complimentary restorative acupuncture or acupressure therapy session.',
    linkedPackageId: 'pkg-full-body',
    highlights: ['72 Lab Tests + ECG', 'Same-Day Digital Report', 'Free Acupuncture Session'],
  },
  {
    id: 'offer-cardiac',
    title: 'Advanced Cardiac Wellness Check',
    badgeText: 'Heart Care Scheme',
    price: 3999,
    originalPrice: 6500,
    complimentaryBenefit: 'FREE Cardiologist Review Consultation',
    description:
      'Preventive coronary assessment combining hs-CRP, lipid markers, 12-lead ECG, and 2D Echo screening reviewed personally by our cardiac team.',
    linkedPackageId: 'pkg-cardiac-wellness',
    highlights: ['2D Echo + ECG Included', 'Lipid & hs-CRP Panel', 'Free Specialist Review'],
  },
  {
    id: 'offer-senior',
    title: 'Senior Citizen Care Package',
    badgeText: 'Age 60+ Priority Scheme',
    price: 2499,
    originalPrice: 4400,
    complimentaryBenefit: 'FREE Home Sample Collection & Physio Check',
    description:
      'Doorstep fasting blood collection across Bhandup West with bone health, sugar, organ function panels, and complimentary mobility screening.',
    linkedPackageId: 'pkg-senior-care',
    highlights: ['65+ Senior Parameters', 'Doorstep Collection', 'Free Physio Checkup'],
  },
  {
    id: 'offer-women',
    title: 'Women’s Health & Hormone Panel',
    badgeText: 'Preventive Wellness',
    price: 2799,
    originalPrice: 4800,
    complimentaryBenefit: 'FREE Nutrition & Diet Counseling Session',
    description:
      'Tailored iron, thyroid, calcium, Vitamin D3/B12, and hormone balance evaluation paired with a guided nutrition plan.',
    linkedPackageId: 'pkg-womens-health',
    highlights: ['Hormone + Thyroid Panel', 'Vitamin D3 & B12', 'Free Diet Consultation'],
  },
];

export const INITIAL_DEMO_APPOINTMENTS: AppointmentRecord[] = [
  {
    id: 'seed-apt-1',
    referenceCode: 'CCB-482910',
    bookingCategory: 'doctor',
    departmentId: 'cardiology',
    departmentName: 'Cardiology & ICCU',
    doctorId: 'doc-kulkarni',
    doctorName: 'Dr. Rajesh Kulkarni',
    doctorSpecialty: 'Interventional Cardiology & ICCU',
    date: getUpcomingDateOffset(1),
    timeSlot: '10:30 AM',
    visitType: 'In-Hospital Consultation',
    patientName: 'Aarav Joshi',
    patientAge: '49',
    patientPhone: '+91 98201 55412',
    patientEmail: 'aarav.joshi@example.in',
    notes: 'Annual preventive ECG review and blood pressure follow-up.',
    fee: 1000,
    paymentMethod: 'Pay Advance (UPI)',
    paymentStatus: 'Advance Paid (Demo)',
    amountPaid: 500,
    balanceDue: 500,
    transactionId: 'TXN-719402',
    status: 'Confirmed',
    createdAt: '2026-12-22T09:15:00.000Z',
  },
];

export const DEMO_LAB_REPORTS: LabReportItem[] = [
  {
    id: 'lab-1',
    testName: 'Comprehensive Lipid & Cardiac Risk Panel',
    orderedBy: 'Dr. Rajesh Kulkarni',
    date: '18 Dec 2026',
    status: 'Ready',
    summary: 'Within target preventive range; continue routine low-sodium diet and follow-up review.',
    values: [
      { parameter: 'Total Cholesterol', result: '178 mg/dL', range: '< 200 mg/dL' },
      { parameter: 'LDL Cholesterol', result: '96 mg/dL', range: '< 100 mg/dL' },
      { parameter: 'HDL Cholesterol', result: '52 mg/dL', range: '> 40 mg/dL' },
      { parameter: 'Triglycerides', result: '132 mg/dL', range: '< 150 mg/dL' },
    ],
  },
  {
    id: 'lab-2',
    testName: 'Complete Blood Count (CBC) & HbA1c',
    orderedBy: 'Dr. Neha Gokhale',
    date: '12 Dec 2026',
    status: 'Ready',
    summary: 'Hemoglobin and platelet counts normal. HbA1c indicates stable glycemic control.',
    values: [
      { parameter: 'Hemoglobin', result: '14.1 g/dL', range: '13.5 – 17.5 g/dL' },
      { parameter: 'WBC Count', result: '6,800 /µL', range: '4,500 – 11,000 /µL' },
      { parameter: 'HbA1c', result: '5.5 %', range: '< 5.7 %' },
      { parameter: 'Serum Creatinine', result: '0.92 mg/dL', range: '0.7 – 1.3 mg/dL' },
    ],
  },
  {
    id: 'lab-3',
    testName: 'Thyroid Profile (T3, T4, TSH)',
    orderedBy: 'Dr. Amara Singh',
    date: '22 Dec 2026',
    status: 'In Progress',
    summary: 'Sample received at pathology lab. Verification is currently under process.',
    values: [],
  },
];

export const DEMO_PRESCRIPTIONS: PrescriptionItem[] = [
  {
    id: 'rx-1',
    doctorName: 'Dr. Rajesh Kulkarni',
    department: 'Cardiology & ICCU',
    date: '18 Dec 2026',
    medications: [
      { name: 'Tab. Atorvastatin 10 mg', dosage: '1 tablet after dinner', duration: '30 Days' },
      { name: 'Tab. Telmisartan 40 mg', dosage: '1 tablet every morning', duration: '30 Days' },
      { name: 'Cap. Omega-3 Fatty Acids', dosage: '1 capsule with lunch', duration: '30 Days' },
    ],
  },
  {
    id: 'rx-2',
    doctorName: 'Dr. Vikram Singh',
    department: 'Orthopedics & Joint',
    date: '04 Nov 2026',
    medications: [
      { name: 'Tab. Cholecalciferol (Vitamin D3) 60,000 IU', dosage: '1 tablet weekly', duration: '8 Weeks' },
      { name: 'Topical Diclofenac Gel', dosage: 'Apply twice daily over right knee', duration: '14 Days' },
    ],
  },
];

export function getUpcomingDateOffset(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function generateReferenceCode(prefix: 'CCB' | 'LAB' | 'AMB' | 'TXN'): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${num}`;
}
