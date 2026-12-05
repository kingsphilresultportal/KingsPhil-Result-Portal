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

export const SCHOOL_IMAGES = {
  crest:
    'https://lh3.googleusercontent.com/aida/ALJJyrCyIQWDYSn2FFxwoTsULR0-yyANs9had-SsLs4Of6UP9QEw0oXrsHXY2_jAc5TCOD29q-IQbPqzV0Fls3PZd4UYl9OzXx8MPWCg6WO_l5fN6NhBi1AzzB2N1k4vNV3Zx7PQ18fnveLp9dkoumffE27HoMrjSEVh8nY3lZYNV6J2RY4F4gAYKAFeR5rbSceJtknVVpLEo0R_Up2_vhN3avCiCiSsil-5p5Oulgq1DGhiPOwifWuG6AHTaA',
  campusHero:
    'https://lh3.googleusercontent.com/aida/ALJJyrC_o34R9yv9ywmrHnUqjHoOpeNNRmVwqWsg4dfgq7KwA5eUBhZKXvLPC6P0VIW0t6CfRIQKxqOYM1UO6YXVCkS3J5waUo5nQBH8A17oTi2M_zCWpANknROKga5QJsMyQkvNpP8YkhOn-6Pr7w_S8f3plAGfUqGv47reLStkwPPIEdBOPM4LW1pg0gRvto0s-Qfb8fjNpqfYfkRp22Qmcgjg7gjNOMUCbP5h4mrXv3lzJ8S5o6RcGqeJbcv9DPKi1P27',
  nursery:
    'https://lh3.googleusercontent.com/aida/ALJJyrBdIVndZi7soguQdIizlYRU1uimgw-c9OE2_MHX3wEch0FWQ-We_KtiUTiK64XY176Z6mv-XhGZsJSMgKHkIy3YDqzoHFFgTGOUL6rbI3OwTo58SjsMwzIceqtkw0FJlrSIRTm2lRruSvjkSnpOs5hOoxQMxoscTVMmsSMJehdhZDS1kL0Mn0nSqCktt5QxUKLVfcuBokmtgzePppum4eabqA_ZKkZ42qc-RsbenoW8busOEgk_qpKQtl7wcdQW62TWRDsm',
  primary:
    'https://lh3.googleusercontent.com/aida/ALJJyrB7xZp0-9haQXQsLj6tLGYSTvSTblriRXP9TFsuclBC_ExMmqh3kBQwOfPIE5x9DSXauxH4nEyR4z88cu0dKgVvEcVH8i-YwIVPRX219632sBTUJTRv_qxFRIExee8fDPRdhHM6m_0hswL6BVWdOorUdmewDGyXv_VntnK9sWEm3gt8mnL6Tk6eYk3A8DUQzegJqTZd4GXEGf4a8XT5MGBQjuhD_5XCMQGycIrbQ5xCHZtP1dMw7hWeT4w_9on5gQ',
  secondary:
    'https://lh3.googleusercontent.com/aida/ALJJyrDNKhUiHmm2vAcFU4gnZjvb7amy0FeGituDS1bu2B5LZu-MMMRqrssD63WwiQzDPQtco7rsjNm__Su2JrCdV6J20Z9gLPYCsRsttn27p_bDrUk8Y0ffBRQ4utalpU656sujffJ8k16keRwz6IL5lpA8qSQDzJUSyPy7NIgY2-W7E1yMDdisYMwbdNPAOhSagHU_PYiaySI2B07LEl-pz1X8QErcdbFvSn9qx8Bagr91zV8sSy2dGgETP6FRYFbvSSeQ3vQ',
  cbtLogin:
    'https://lh3.googleusercontent.com/aida/ALJJyrBXanIWgW4WImrRjfCkEUlbf2sY1x8pcmcV0geRi7rRzr_Uu_ZDb44t4O8UeNGQS8CExjOJygqEY9wbLU6ezlNOj62gmQfxOYcRfgtdDuH1RGfNr5_FKvjfO5gCL5So-T9ijMVmuOs4YtvVY6QT_i04Qm3kxNbOGzBOU4VxGi5SQdXTvCkAPCqJXCGeDg_rogE20odMbIekrw_mifyPcm57fEijQz8bba-wYdG6t4MGXrCUBviuChAuWA',
  cbtDashboard:
    'https://lh3.googleusercontent.com/aida/ALJJyrD3wiJLHe9Q-oq4Qwg8AI8JdA67uEd3WMRScZfFeKD80N4kEuJ67_KYKLNNz5GUaCBlCzLy9_PdJhTGFRmBWd93hoKmTXv9VK94HC12iNRM2vqE8J8pKkvkV889iRqgcGM-maPee9bsDxYaene4t7V2Rc9-BJork6eBIPF7X5lxDyFs32e5FUxlGaZoZpV0mHBss1kipAMa6mfdEtt4Nm5uEtB1B4YjlCT4ol4b11T9Bs_2vaVvdc5fR8w',
  campusLife:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1BaDKGSG5gATAQh3VgXtc9v9ohhZ63FjIJbk1ysvWh-gDPYI0LuwKeLniWr1Iy-FU6yxXeGfZU8wgHS-v6WEeSyNysuc_ZB-CBx2XajQgwPaOSrp-832_oq2Id3yfVWXr65CrFhiD2rpYw3R1CvtXY_5C9umoOec_VsTt_b4lFPYb2xdx7-tgLDD2uRQTbkVdMpJDqWgib9Hd5LZeMVrqO7kcddR-nbvk_q8Ukj6Pmur9slf8eb4TCOVR0HuzWG4',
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
    imageAlt: 'Kingsphil Primary Classroom',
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
    imageAlt: 'Kingsphil Secondary Scholars',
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
