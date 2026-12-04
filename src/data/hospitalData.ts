export interface Department {
  id: string;
  name: string;
  category: 'surgical' | 'women-child' | 'medicine';
  categoryLabel: string;
  summary: string;
  focusAreas: string[];
  opdHours: string;
  image?: string;
  imageAlt?: string;
}

export interface Doctor {
  id: string;
  name: string;
  qualifications?: string;
  specialty: string;
  departmentId: string;
  opdSchedule: string;
  initials: string;
  bio: string;
  image?: string;
  imageAlt?: string;
}

export interface SymptomGuideItem {
  id: string;
  concern: string;
  examples: string;
  urgency: 'Emergency 24/7' | 'OPD Consultation';
  recommendedDepartment: string;
  guidance: string;
}

export const HOSPITAL_INFO = {
  name: 'Diyvyansh Hospital',
  shortTagline: 'Dammaiguda, Hyderabad',
  googleMapsUrl: 'https://maps.app.goo.gl/nECQ9V54jERtXGaA7',
  googleMapsEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=78.5915%2C17.4895%2C78.6045%2C17.4995&layer=mapnik&marker=17.4944092%2C78.5981327',
  coordinates: '17.4944° N, 78.5981° E',
  addressLine1: 'Door No. 1, MVR Arcade, Venkateshwara Nagar Colony',
  addressLine2: 'Dammaiguda Road, Nagaram, Keesara Mandal',
  cityPin: 'Hyderabad, Telangana 500083',
  landmark: 'Near Tarapuri Colony, Balaji Nagar & Vivek Nagar',
  emergencyPhone: '+91 98856 34512',
  emergencyPhoneHref: 'tel:+919885634512',
  whatsappDigits: '919885634512',
  opdHours: '09:00 AM to 09:00 PM',
  emergencyHours: 'Open 24 Hours (Emergency & Pharmacy)',
};

export function buildWhatsAppBookingUrl(params: {
  referenceId: string;
  patientName: string;
  mobile: string;
  department: string;
  preferredDate: string;
  timeSlot: string;
  detailLabel?: string;
}) {
  const lines = [
    `Hello Diyvyansh Hospital Reception,`,
    `OPD Appointment Request (${params.referenceId})`,
    `Patient Name: ${params.patientName}`,
    `Mobile: ${params.mobile}`,
    `Department: ${params.department}`,
    params.detailLabel ? `Consultation / Visit: ${params.detailLabel}` : null,
    `Preferred Date: ${params.preferredDate}`,
    `OPD Window: ${params.timeSlot}`,
  ].filter(Boolean);

  return `https://wa.me/${HOSPITAL_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const ACCESS_HIGHLIGHTS = [
  {
    title: '24/7 Emergency Support',
    detail: 'Continuous emergency care available around the clock at our Dammaiguda facility.',
  },
  {
    title: 'Round-the-Clock Pharmacy',
    detail: '24-hour in-house pharmacy access supporting both emergency and outpatient visits.',
  },
  {
    title: 'Cashless Hospitalization',
    detail: 'Cashless hospitalization support coordinated with major general insurance providers.',
  },
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'orthopaedics',
    name: 'Orthopaedics & Joint Replacements',
    category: 'surgical',
    categoryLabel: 'Surgical & Trauma',
    summary:
      'Evaluation and treatment for bone, joint, and mobility conditions including joint replacement and orthopaedic surgery.',
    focusAreas: [
      'Orthopaedic Consultations',
      'Joint Replacement Care',
      'Bone & Joint Injury Management',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    category: 'women-child',
    categoryLabel: 'Women & Child',
    summary:
      'Outpatient and acute medical care for infants, children, and adolescents led by Dr. D. Venugopal (MBBS, MD).',
    focusAreas: [
      'Pediatric Outpatient Consultations',
      'Childhood Fever & Illness Care',
      'General Child Health Guidance',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'gynecology',
    name: 'Gynecology',
    category: 'women-child',
    categoryLabel: 'Women & Child',
    summary:
      'Women’s healthcare and gynecological consultations supporting routine checkups and specialized clinical care.',
    focusAreas: [
      'Gynecology Outpatient Care',
      'Women’s Reproductive Health',
      'Routine Clinical Follow-Ups',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'general-surgery',
    name: 'General Surgery & Proctology',
    category: 'surgical',
    categoryLabel: 'Surgical & Trauma',
    summary:
      'Surgical consultations and inpatient procedures covering general surgery and proctology care.',
    focusAreas: [
      'General Surgical Procedures',
      'Proctology Evaluation & Treatment',
      'Post-Operative Inpatient Care',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology & General Practice',
    category: 'medicine',
    categoryLabel: 'Medicine & ENT',
    summary:
      'Medical care for digestive health concerns and everyday general practice consultations.',
    focusAreas: [
      'Gastroenterology Consultations',
      'General Practice & Primary Care',
      'Digestive & Metabolic Evaluation',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM',
  },
  {
    id: 'ent',
    name: 'ENT & 24/7 Emergency',
    category: 'medicine',
    categoryLabel: 'Medicine & ENT',
    summary:
      'Ear, nose, and throat consultations alongside 24-hour emergency support for urgent medical needs.',
    focusAreas: [
      'Ear, Nose & Throat (ENT) Care',
      '24-Hour Emergency Stabilization',
      'Urgent Walk-In Triage',
    ],
    opdHours: 'Emergency Open 24 Hours · OPD 09:00 AM to 09:00 PM',
  },
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-venugopal',
    name: 'Dr. D. Venugopal',
    qualifications: 'MBBS, MD',
    specialty: 'Paediatrician & General Practice Consultancy',
    departmentId: 'pediatrics',
    opdSchedule: 'OPD 09:00 AM to 09:00 PM (Call +91 98856 34512 to confirm availability)',
    initials: 'DV',
    bio: 'Primary consulting physician (MBBS, MD) associated with Diyvyansh Hospital in Dammaiguda for pediatric consultations and general medical practice.',
    image: '/assets/aistudio/Calm_Clinician_in_Modern_Clinic_f0d48c44.png',
    imageAlt: 'Dr. D. Venugopal, MBBS, MD, Paediatrician and General Practice consultant at Diyvyansh Hospital',
  },
];

export const SYMPTOM_GUIDES: SymptomGuideItem[] = [
  {
    id: 'ortho-care',
    concern: 'Bone, Joint or Mobility Pain',
    examples: 'Joint stiffness, fractures, knee or hip pain',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Orthopaedics & Joint Replacements',
    guidance:
      'Visit our outpatient desk or call +91 98856 34512 to confirm orthopaedic specialist timings. For sudden injuries or severe trauma, our 24/7 emergency bay is open at all hours.',
  },
  {
    id: 'pediatric-care',
    concern: 'Child Health & Fever',
    examples: 'Pediatric illness, child fever, general pediatric advice',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Pediatrics',
    guidance:
      'Book an OPD consultation with Dr. D. Venugopal (MBBS, MD) or call ahead to confirm consultation hours before visiting.',
  },
  {
    id: 'gynecology-care',
    concern: 'Women’s Health & Gynecology',
    examples: 'Gynecological checkups and women’s care consultations',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Gynecology',
    guidance:
      'Request an OPD slot or contact +91 98856 34512 to confirm specialist consultation timings.',
  },
  {
    id: 'surgery-proctology',
    concern: 'Surgical or Proctology Evaluation',
    examples: 'General surgical advice, proctology concerns',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'General Surgery & Proctology',
    guidance:
      'Schedule an outpatient evaluation with our surgical team. Cashless insurance assistance is available for eligible inpatient admissions.',
  },
  {
    id: 'gastro-care',
    concern: 'Digestive & General Medical Concerns',
    examples: 'Stomach discomfort, digestive issues, routine primary care',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Gastroenterology & General Practice',
    guidance:
      'Visit during OPD hours (09:00 AM to 09:00 PM) or request an appointment slot online.',
  },
  {
    id: 'ent-emergency',
    concern: 'ENT Concerns or Urgent 24/7 Care',
    examples: 'Ear, nose, throat symptoms or after-hours medical emergencies',
    urgency: 'Emergency 24/7',
    recommendedDepartment: 'ENT & 24/7 Emergency',
    guidance:
      'Diyvyansh Hospital emergency and pharmacy services remain open 24 hours. Call +91 98856 34512 before arrival for urgent assistance.',
  },
];

export const FACILITIES = [
  {
    id: 'emergency-support',
    title: '24/7 Emergency Support',
    detail:
      'Emergency care services operate 24 hours a day, 7 days a week at our Dammaiguda Road facility.',
    highlight: 'Open 24 Hours',
  },
  {
    id: 'pharmacy',
    title: 'Round-the-Clock Pharmacy',
    detail:
      'In-house pharmacy open 24 hours daily so patients and families can access prescribed medicines on site.',
    highlight: '24/7 Pharmacy',
  },
  {
    id: 'opd-desk',
    title: 'Outpatient (OPD) Consultations',
    detail:
      'Outpatient consultations generally run from 09:00 AM to 09:00 PM. Call +91 98856 34512 to confirm specialist timings.',
    highlight: '09:00 AM to 09:00 PM',
  },
  {
    id: 'cashless-desk',
    title: 'Cashless Hospitalization Support',
    detail:
      'Inpatient cashless hospitalization support available in coordination with partnered general insurance providers.',
    highlight: 'Insurance Supported',
  },
];

export const INSURANCE_PARTNERS = [
  { name: 'Bajaj Allianz General Insurance', type: 'Cashless Hospitalization Support' },
  { name: 'Aditya Birla Health Insurance', type: 'Cashless Hospitalization Support' },
  { name: 'Cholamandalam MS General Insurance (Chola MS)', type: 'Cashless Hospitalization Support' },
  { name: 'Go Digit General Insurance', type: 'Cashless Hospitalization Support' },
];
