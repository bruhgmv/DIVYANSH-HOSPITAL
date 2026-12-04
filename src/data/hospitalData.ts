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

export interface FacilityCategoryGroup {
  id: string;
  title: string;
  items: string[];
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
  emergencyHours: 'Open 24 Hours (Emergency, Pharmacy & Lab)',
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
    title: '24/7 Emergency, Pharmacy & Lab',
    detail:
      'Emergency care, emergency pharmacy service, and 24-hour laboratory diagnostics available day and night.',
  },
  {
    title: 'Minimal-Access OT & Diagnostics',
    detail:
      'Fully equipped operation theater for laparoscopic and minimal-access surgeries, 2D Echo / TMT, and health checkups.',
  },
  {
    title: 'Cashless Hospitalization',
    detail: 'Cashless hospitalization support coordinated with partnered general insurance providers.',
  },
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'general-surgery',
    name: 'General & Laparoscopic Surgery',
    category: 'surgical',
    categoryLabel: 'Surgical & Pain Care',
    summary:
      'Minimal-access and laparoscopic operations in a fully equipped operation theater, including proctology and general surgical care.',
    focusAreas: [
      'Laparoscopic & minimal-access operations',
      'Hernia, hydrocele, piles & fissure surgery',
      'Abdominal hysterectomy & limb abscess care',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'orthopaedics',
    name: 'Orthopaedics, Joint & Pain Care',
    category: 'surgical',
    categoryLabel: 'Surgical & Pain Care',
    summary:
      'Orthopaedic evaluations, joint replacements, and targeted pain-relief procedures for back, knee, and shoulder conditions.',
    focusAreas: [
      'Joint replacements & orthopaedic surgery',
      'Epidural steroid injections for severe back pain',
      'Intra-articular knee injections & frozen shoulder care',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'urology',
    name: 'Urology (Kidney Stone & Prostate)',
    category: 'surgical',
    categoryLabel: 'Surgical & Pain Care',
    summary:
      'Minimal-access surgical treatment for kidney stones and laser prostate procedures.',
    focusAreas: [
      'Kidney stone operations',
      'Laser prostate surgery',
      'Minimal-access surgical care',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    category: 'women-child',
    categoryLabel: 'Women, Child & Fertility',
    summary:
      'Outpatient and acute medical care for infants, children, and adolescents led by Dr. D. Venugopal (MBBS, MD).',
    focusAreas: [
      'Pediatric outpatient consultations',
      'Childhood fever & illness care',
      'General child health guidance',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'gynecology',
    name: 'Gynecology',
    category: 'women-child',
    categoryLabel: 'Women, Child & Fertility',
    summary:
      'Women’s healthcare, gynecological consultations, and surgical procedures including abdominal hysterectomy.',
    focusAreas: [
      'Gynecology outpatient care',
      'Abdominal hysterectomy',
      'Routine clinical follow-ups',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'infertility',
    name: 'Infertility Evaluation',
    category: 'women-child',
    categoryLabel: 'Women, Child & Fertility',
    summary:
      'Structured male and female infertility evaluation supported by on-site 24-hour laboratory diagnostics.',
    focusAreas: [
      'Male infertility evaluation',
      'Female infertility evaluation',
      'Diagnostic & laboratory coordination',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'cardiology',
    name: 'Cardiology & 2D Echo / TMT',
    category: 'medicine',
    categoryLabel: 'Cardiology, Medicine & ENT',
    summary:
      'Cardiology consultations, cardiac diagnostic testing with 2D Echo and TMT, and full health checkups.',
    focusAreas: [
      'Cardiology services',
      '2D Echo & TMT cardiac evaluation',
      'Comprehensive health checkups & 24-hour lab',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM · Call to confirm slot',
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology & General Practice',
    category: 'medicine',
    categoryLabel: 'Cardiology, Medicine & ENT',
    summary:
      'Consultations for digestive health, everyday primary care, and preventive health checkups.',
    focusAreas: [
      'Gastroenterology consultations',
      'General practice & primary care',
      'All health checkups & 24-hour lab access',
    ],
    opdHours: 'OPD 09:00 AM to 09:00 PM',
  },
  {
    id: 'ent',
    name: 'ENT & 24/7 Emergency',
    category: 'medicine',
    categoryLabel: 'Cardiology, Medicine & ENT',
    summary:
      'Ear, nose, and throat consultations alongside 24-hour emergency care, emergency pharmacy, and 24-hour lab services.',
    focusAreas: [
      'Ear, nose & throat (ENT) care',
      '24-hour emergency & emergency pharmacy',
      '24-hour diagnostic laboratory',
    ],
    opdHours: 'Emergency & Lab Open 24 Hours · OPD 09:00 AM to 09:00 PM',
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
    bio: 'Primary consulting physician (MBBS, MD) at Diyvyansh Hospital in Dammaiguda for pediatric consultations and general medical practice.',
    image: '/assets/aistudio/Calm_Clinician_in_Modern_Clinic_f0d48c44.png',
    imageAlt:
      'Dr. D. Venugopal, MBBS, MD, Paediatrician and General Practice consultant at Diyvyansh Hospital',
  },
];

export const SYMPTOM_GUIDES: SymptomGuideItem[] = [
  {
    id: 'ortho-care',
    concern: 'Back, Knee, Shoulder & Joint Pain',
    examples: 'Severe back pain, knee pain, frozen shoulder, joint stiffness',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Orthopaedics, Joint & Pain Care',
    guidance:
      'Consult our orthopaedics team for joint replacements, epidural steroid injections for severe back pain, intra-articular knee injections, or frozen shoulder treatment.',
  },
  {
    id: 'surgery-proctology',
    concern: 'Laparoscopic & General Surgeries',
    examples: 'Hernia, hydrocele, piles, fissure, limb abscess, minimal-access surgery',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'General & Laparoscopic Surgery',
    guidance:
      'All operations are performed with minimal access in our fully equipped operation theater. Schedule an OPD surgical evaluation or call +91 98856 34512.',
  },
  {
    id: 'urology-care',
    concern: 'Kidney Stones & Prostate Care',
    examples: 'Kidney stone pain, urinary obstruction, laser prostate evaluation',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Urology (Kidney Stone & Prostate)',
    guidance:
      'Visit for kidney stone operations and laser prostate surgery using minimal-access techniques. Call +91 98856 34512 to confirm consultation hours.',
  },
  {
    id: 'cardiology-care',
    concern: 'Heart Evaluation & Health Checkups',
    examples: 'Cardiology checkup, 2D Echo / TMT, comprehensive health checkup',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Cardiology & 2D Echo / TMT',
    guidance:
      'Cardiology services, 2D Echo/TMT diagnostics, and all health checkups are supported by our on-site 24-hour laboratory.',
  },
  {
    id: 'pediatric-care',
    concern: 'Child Health & Fever',
    examples: 'Pediatric illness, child fever, general medical advice',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Pediatrics',
    guidance:
      'Book an OPD consultation with Dr. D. Venugopal (MBBS, MD) or call ahead to confirm consultation hours before visiting.',
  },
  {
    id: 'gynecology-infertility',
    concern: 'Women’s Health & Infertility Evaluation',
    examples: 'Gynecology consultation, abdominal hysterectomy, male/female infertility',
    urgency: 'OPD Consultation',
    recommendedDepartment: 'Infertility Evaluation',
    guidance:
      'Consult for gynecological care, abdominal hysterectomy, and male and female infertility evaluation. Call +91 98856 34512 to confirm OPD slots.',
  },
  {
    id: 'ent-emergency',
    concern: 'ENT or 24/7 Emergency, Lab & Pharmacy',
    examples: 'ENT symptoms, urgent medical care, 24-hour lab or pharmacy need',
    urgency: 'Emergency 24/7',
    recommendedDepartment: 'ENT & 24/7 Emergency',
    guidance:
      'Emergency care, emergency pharmacy service, and our 24-hour laboratory remain open round the clock. Call +91 98856 34512 for immediate assistance.',
  },
];

export const FACILITIES = [
  {
    id: 'emergency-support',
    title: '24/7 Emergency Support & Pharmacy',
    detail:
      'Emergency medical care and emergency pharmacy services operate 24 hours daily at our Dammaiguda Road hospital.',
    highlight: 'Open 24 Hours',
  },
  {
    id: 'lab-diagnostics',
    title: '24-Hour Lab & 2D Echo / TMT',
    detail:
      '24 hours laboratory service, cardiology 2D Echo / TMT evaluation, and all health checkups under one roof.',
    highlight: '24 Hours Lab',
  },
  {
    id: 'operation-theater',
    title: 'Fully Equipped Operation Theater',
    detail:
      'Minimal-access & laparoscopic operations, general surgeries, kidney stone operations, and laser prostate surgery.',
    highlight: 'Minimal-Access OT',
  },
  {
    id: 'opd-cashless',
    title: 'OPD Desk & Cashless Support',
    detail:
      'OPD consultations from 09:00 AM to 09:00 PM with cashless hospitalization support through partnered insurers.',
    highlight: '09:00 AM to 09:00 PM',
  },
];

export const VERIFIED_FACILITY_GROUPS: FacilityCategoryGroup[] = [
  {
    id: 'surgical-minimal',
    title: 'Minimal-Access & Surgical Procedures',
    items: [
      'Laparoscopic surgery (all operations with minimal access)',
      'Fully equipped operation theater service',
      'Kidney stone operations',
      'Laser prostate surgery',
      'Hernia, hydrocele, piles & fissure surgery',
      'Abdominal hysterectomy & limb abscess procedures',
    ],
  },
  {
    id: 'pain-specialty',
    title: 'Cardiology, Orthopaedics & Fertility',
    items: [
      'Cardiology services & 2D Echo / TMT',
      'Epidural steroid injections for severe back pain',
      'Intra-articular injections for knee pains',
      'Treatment for frozen shoulder',
      'Male and female infertility evaluation',
    ],
  },
  {
    id: 'round-the-clock',
    title: '24-Hour Diagnostics, Pharmacy & Checkups',
    items: [
      '24 hours laboratory service',
      'Emergency pharmacy service (24/7)',
      'All health checkups',
      '24/7 emergency stabilization',
    ],
  },
];

export const INSURANCE_PARTNERS = [
  { name: 'Bajaj Allianz General Insurance', type: 'Cashless Hospitalization Support' },
  { name: 'Aditya Birla Health Insurance', type: 'Cashless Hospitalization Support' },
  { name: 'Cholamandalam MS General Insurance (Chola MS)', type: 'Cashless Hospitalization Support' },
  { name: 'Go Digit General Insurance', type: 'Cashless Hospitalization Support' },
];
