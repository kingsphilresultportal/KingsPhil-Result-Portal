export type DivisionKey = 'nursery' | 'primary' | 'secondary';

export interface DivisionFeature {
  icon: string;
  label: string;
}

export interface AcademicDivision {
  id: DivisionKey;
  tabLabel: string;
  image: string;
  imageAlt: string;
  kickerDesktop: string;
  kickerMobile: string;
  titleDesktop: string;
  titleMobile: string;
  descriptionDesktop: string;
  descriptionMobile: string;
  features: DivisionFeature[];
}

export const PARENT_EMAIL_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfm40afIpoCi_9tu6xA8e8PpNgsVhzA8gqwBMkjxje-6QVtaQ/viewform';

/**
 * Local assets stored in /public/assets/images/ so they work offline,
 * on GitHub, and in production builds with no external Google hotlinks.
 */
export const SCHOOL_IMAGES = {
  crest: '/assets/images/kis-logo.jpeg',
  campusHero: '/assets/images/campus-hero.jpg',
  nursery: '/assets/images/nursery.jpg',
  primary: '/assets/images/cbt-login.png',
  secondary: '/assets/images/campus-hero.jpg',
  cbtLogin: '/assets/images/cbt-login.png',
  cbtDashboard: '/assets/images/cbt-dashboard.png',
  cbtAdmin: '/assets/images/cbt-admin.png',
  campusLife: '/assets/images/campus-life.jpg',
} as const;

export const ACADEMIC_DIVISIONS: AcademicDivision[] = [
  {
    id: 'nursery',
    tabLabel: 'Nursery',
    image: SCHOOL_IMAGES.nursery,
    imageAlt: 'Kingsphil Nursery Classroom',
    kickerDesktop: 'AGES 2 – 5 • EARLY YEARS FOUNDATION',
    kickerMobile: 'AGES 2 – 5 • EARLY YEARS',
    titleDesktop: 'Kingsphil Nursery & Kindergarten',
    titleMobile: 'Nursery & Kindergarten',
    descriptionDesktop:
      'Warm, sensory-rich classrooms where young learners build confidence through phonics, early numeracy, storytelling, and guided play.',
    descriptionMobile:
      'Phonics, early numeracy, storytelling, and guided play in warm classrooms.',
    features: [
      { icon: 'check_circle', label: 'Phonics & Early Numeracy' },
      { icon: 'check_circle', label: 'Dedicated Care Assistants' },
      { icon: 'check_circle', label: 'Music, Art & Movement' },
      { icon: 'check_circle', label: 'Safe Enclosed Playgrounds' },
    ],
  },
  {
    id: 'primary',
    tabLabel: 'Primary',
    image: SCHOOL_IMAGES.primary,
    imageAlt: 'Kingsphil Primary CBT & Computer Training',
    kickerDesktop: 'PRIMARY 1 – PRIMARY 6 • CBT & COMPUTER SKILLS',
    kickerMobile: 'PRIMARY 1 – 6 • CBT & ICT',
    titleDesktop: 'Kingsphil Primary Academy',
    titleMobile: 'Primary Academy',
    descriptionDesktop:
      'Strong literacy and numeracy foundations paired with hands-on CBT training and dedicated Thursday computer skill classes starting from Primary 1.',
    descriptionMobile:
      'Core academics paired with CBT training and Thursday computer skills from Primary 1.',
    features: [
      { icon: 'computer', label: 'Thursday Computer Training' },
      { icon: 'quiz', label: 'KingsCBT Practice Exams' },
      { icon: 'check_circle', label: 'Core Science & Math' },
      { icon: 'check_circle', label: 'Emailed Parent Reports' },
    ],
  },
  {
    id: 'secondary',
    tabLabel: 'Secondary',
    image: SCHOOL_IMAGES.secondary,
    imageAlt: 'Kingsphil Secondary Scholars & Campus',
    kickerDesktop: 'JSS 1 – SS 3 • WAEC & CBT EXCELLENCE',
    kickerMobile: 'JSS 1 – SS 3 • WAEC',
    titleDesktop: 'Kingsphil Secondary College',
    titleMobile: 'Secondary College',
    descriptionDesktop:
      'Focused preparation for WAEC examinations with weekly Thursday computer training, timed KingsCBT mock tests, and dedicated science laboratories.',
    descriptionMobile:
      'Dedicated WAEC preparation, Thursday computer training, and timed KingsCBT mocks.',
    features: [
      { icon: 'check_circle', label: 'WAEC Exam Preparation' },
      { icon: 'computer', label: 'Thursday ICT & Computing' },
      { icon: 'quiz', label: 'Timed KingsCBT Assessments' },
      { icon: 'check_circle', label: 'Physics, Chem & Bio Labs' },
    ],
  },
];

export const TRUST_COUNTERS = [
  {
    value: 153,
    suffix: '+',
    label: 'Active Students',
    colorClass: 'text-light-primary',
  },
  {
    value: 183,
    suffix: '',
    label: 'CBT Subjects',
    colorClass: 'text-light-secondary',
  },
  {
    value: 7951,
    suffix: '+',
    label: 'CBT Questions',
    colorClass: 'text-light-tertiary',
  },
] as const;

export const TOUR_DIVISIONS = [
  'Nursery',
  'Primary (1–6)',
  'Secondary (JSS 1–SS 3)',
] as const;
