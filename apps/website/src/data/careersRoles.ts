export type CareerJobRoleKey = 'TELECALLING' | 'INSTITUTE_PARTNERSHIP';

export const REGIONAL_LANGUAGES = [
  'Tamil',
  'Telugu',
  'Hindi',
  'Marathi',
  'Bengali',
] as const;

export const TELECALLING_CRM_STAGES = [
  'New',
  'Shortlisted',
  'Mock Call',
  'Offer',
  'Hired',
  'Rejected',
  'On Hold',
] as const;

export const PARTNERSHIP_INQUIRY_STAGES = [
  'New',
  'Proposal Sent',
  'Call Scheduled',
  'MoU Discussion',
  'Partnered',
  'Closed',
] as const;

export const CTA_SOURCE_LABELS: Record<string, string> = {
  home_hiring_strip: 'Homepage Hiring Strip',
  careers_hub: 'Careers & Hiring Hub',
  learners_jobs_banner: 'Learners Jobs Board',
  lms_jobs_crosslink: 'LMS Jobs Cross-Link',
  partnerships_page: 'Partnerships Hub',
  partners_business_opportunity: '223-City Partner Opportunity Page',
  header_nav: 'Header Navigation',
  footer_careers: 'Website Footer',
  direct: 'Direct / Organic Search',
};

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi NCR',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Chandigarh',
  'Jammu & Kashmir',
  'Puducherry',
] as const;

export interface CareerRoleSpec {
  roleKey: CareerJobRoleKey;
  jobCode: string;
  slug: string;
  href: string;
  badge: string;
  title: string;
  shortTitle: string;
  workMode: string;
  scheduleSummary: string;
  salaryBand: string;
  salaryMinInr: number;
  salaryMaxInr: number;
  incentivesNote: string;
  minExperienceMonths: number;
  experienceSummary: string;
  languagesSummary: string;
  hardwareRequirement: string;
  ctaLabel: string;
  pitchPromptLabel: string;
  pitchPromptPlaceholder: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
  whatYouSellOrPitchTitle: string;
  whatYouSellOrPitch: { title: string; detail: string }[];
}

export const CAREER_ROLES: Record<CareerJobRoleKey, CareerRoleSpec> = {
  TELECALLING: {
    roleKey: 'TELECALLING',
    jobCode: 'DBERT-JOB-TELE-01',
    slug: 'telecalling-executive',
    href: '/about/careers/telecalling-executive',
    badge: 'Part-Time WFH · Revenue Incentives',
    title: 'EdTech Curriculum Telecalling Counselor (WFH)',
    shortTitle: 'EdTech Telecalling Counselor',
    workMode: '100% Work From Home (Pan-India)',
    scheduleSummary: 'Flexible 4 hrs/day (~1 hr morning + ~3 hrs evening around follow-ups, 6 days/wk)',
    salaryBand: '₹8,000 – ₹15,000 / month + revenue incentives',
    salaryMinInr: 8000,
    salaryMaxInr: 15000,
    incentivesNote: 'Fixed monthly base (₹8,000–₹15,000 based on experience & language fluency) plus performance incentives earned on revenue generated.',
    minExperienceMonths: 6,
    experienceSummary: 'Minimum 6 months in EdTech academic counseling / course upselling',
    languagesSummary: 'Fluent English + at least 1 regional language (Tamil, Telugu, Hindi, Marathi, or Bengali)',
    hardwareRequirement: 'Personal laptop and stable broadband Wi-Fi required',
    ctaLabel: 'Apply for Telecalling Counselor',
    pitchPromptLabel: 'How do you handle a learner who says a technical course fee is too high? (Optional)',
    pitchPromptPlaceholder: 'Briefly share your 2-line counseling & upselling approach...',
    overview:
      'Counsel prospective engineering students, career switchers, and fresh graduates across India on DBERT technical curriculums, career roadmaps, and hands-on cohort tracks via outbound and follow-up calls from home.',
    responsibilities: [
      'Conduct outbound counseling and follow-up calls with inbound student and learner inquiries across English and your regional language.',
      'Understand each learner’s career stage (beginner, intermediate, or job-ready) and recommend the right DBERT track (Self-Paced Courses, Launchpad, Accelerate, or the 2-Month Incubation Fellowship).',
      'Explain curriculum outcomes, live code review workflows, and verified credential benefits clearly while handling fee and schedule objections ethically.',
      'Maintain clean daily call dispositions, callback reminders, and conversion notes in the counselor pipeline.',
      'Coordinate flexibly during peak morning check-in (~1 hr) and evening parent/student calling windows (~3 hrs).',
    ],
    requirements: [
      'Minimum 6 months of proven experience as an EdTech Academic Counselor, Inside Sales Counselor, or Course Upselling Executive.',
      'Strong spoken fluency in English PLUS at least 1 regional language from Tamil, Telugu, Hindi, Marathi, or Bengali.',
      'Personal working laptop and reliable broadband Wi-Fi connection at home.',
      'Comfort with flexible part-time split calling hours (4 hrs/day across morning & evening follow-ups, 6 days/week).',
      'Target-driven communication style with empathy, structured follow-up discipline, and honest consultative selling.',
    ],
    whatYouSellOrPitchTitle: 'Curriculums & Tracks You Will Counsel',
    whatYouSellOrPitch: [
      {
        title: 'DBERT Industry Incubation Fellowship (₹1,999)',
        detail: '2-month applied production sprint with 1-on-1 code reviews, 3-document credential packet, and placement directory indexing.',
      },
      {
        title: 'DBERT Launchpad (₹7,999) & Accelerate (₹4,999)',
        detail: 'Structured 0-to-1 foundational tracks and intermediate production-engineering sprints across 9 domains.',
      },
      {
        title: '9-Domain Self-Paced Technical Courses (₹499–₹799)',
        detail: 'Accessible entry courses in AI Agents, Full Stack, Data Analytics, Python Automation, DevOps, Cybersecurity, UI/UX, Mobile, and Digital Marketing.',
      },
    ],
  },
  INSTITUTE_PARTNERSHIP: {
    roleKey: 'INSTITUTE_PARTNERSHIP',
    jobCode: 'DBERT-JOB-PARTNER-01',
    slug: 'institutional-partnership-executive',
    href: '/about/careers/institutional-partnership-executive',
    badge: '223 Cities Plan · Part-Time WFH',
    title: 'Institutional Lead Gen & Partnership Executive (223 Cities Plan)',
    shortTitle: 'Institute Partnership Executive',
    workMode: '100% Work From Home (Remote City-Cluster Expansion)',
    scheduleSummary: 'Flexible 4 hrs/day (morning/daytime institute outreach & evening follow-ups, 6 days/wk)',
    salaryBand: '₹8,000 – ₹15,000 / month + revenue incentives',
    salaryMinInr: 8000,
    salaryMaxInr: 15000,
    incentivesNote: 'Fixed monthly base (₹8,000–₹15,000) plus performance incentives earned on revenue generated from Authorized Study Center & curriculum licensing closures.',
    minExperienceMonths: 6,
    experienceSummary: 'Minimum 6 months in B2B EdTech, institutional outreach, or franchise lead generation',
    languagesSummary: 'Fluent English + at least 1 regional language (Tamil, Telugu, Hindi, Marathi, or Bengali)',
    hardwareRequirement: 'Personal laptop and stable broadband Wi-Fi required',
    ctaLabel: 'Apply for Institute Partnerships',
    pitchPromptLabel: 'How would you reach a private institute director or principal and pitch an Authorized Study Center proposal? (Optional)',
    pitchPromptPlaceholder: 'Briefly share how you research local institutes, reach decision-makers, and pitch B2B partnerships...',
    overview:
      'Drive DBERT’s 223-City Expansion Plan remotely from home. Research private colleges, polytechnics, and local coaching institutes across assigned Tier-1, Tier-2, and Tier-3 city clusters, reach decision-makers, and forward DBERT’s Authorized Local Study Center & Curriculum Licensing proposals.',
    responsibilities: [
      'Build verified lead lists of local private degree/engineering colleges, polytechnics, and computer/coaching institutes across assigned clusters in our 223-city roadmap.',
      'Reach institute directors, trustees, principals, and placement heads via cold calls, WhatsApp, and email in English and your regional language.',
      'Present DBERT’s Training Franchise / Authorized Local Study Center licensing model and forward customized partnership proposal briefs.',
      'Schedule discovery calls between interested institute leadership and DBERT’s partnership desk, tracking every touchpoint cleanly.',
      'Work flexible 4-hour daily blocks aligned with institute business hours and evening follow-up callbacks.',
    ],
    requirements: [
      'Minimum 6 months of experience in B2B lead generation, EdTech institutional partnerships, college tie-ups, or training franchise outreach.',
      'Strong spoken & written English PLUS at least 1 regional language (Tamil, Telugu, Hindi, Marathi, or Bengali) to engage local institute owners comfortably.',
      'Personal working laptop and reliable broadband Wi-Fi connection for CRM research, calling, and email/WhatsApp proposal follow-ups.',
      'Self-directed 4 hrs/day availability (flexible schedule across daytime institute hours and follow-ups, 6 days/week).',
      'Confidence pitching business owners, principals, and academic directors with structured follow-through.',
    ],
    whatYouSellOrPitchTitle: 'What You Will Pitch (223-City Authorized Study Center Model)',
    whatYouSellOrPitch: [
      {
        title: 'Authorized Local Study Center Licensing',
        detail: 'Local private coaching centers and colleges license DBERT’s curriculum, co-branded study center framework, and LMS infrastructure in their city.',
      },
      {
        title: 'Turnkey 9-Domain Technical Curriculum & Labs',
        detail: 'Ready-to-deliver AI Agents, Full Stack, Data Analytics, Python Automation, Cloud/DevOps, and Cybersecurity tracks with automated assessments.',
      },
      {
        title: 'Cryptographic Credentialing & Placement Pipeline',
        detail: 'Partner institutes issue verifiable DBERT-backed certificates hosted on dbert.in/verify and unlock national project sprints for their students.',
      },
    ],
  },
};

export function normalizeIndianPhone(input: string): string {
  const digits = (input || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits.slice(-10);
}

export function isValidIndianPhone(input: string): boolean {
  const normalized = normalizeIndianPhone(input);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function buildJobPostingJsonLd(role: CareerRoleSpec) {
  const descHtml = [
    `<p>${role.overview}</p>`,
    `<p><strong>Schedule:</strong> ${role.scheduleSummary}</p>`,
    `<p><strong>Compensation:</strong> ${role.incentivesNote}</p>`,
    `<p><strong>Requirements:</strong> ${role.requirements.join(' ')}</p>`,
  ].join('');

  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: role.title,
    description: descHtml,
    identifier: {
      '@type': 'PropertyValue',
      name: 'DBERT Careers',
      value: role.jobCode,
    },
    datePosted: '2026-12-08T00:00:00+05:30',
    validThrough: '2027-06-30T23:59:59+05:30',
    employmentType: 'PART_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: 'DBERT (Digital Blinc Education Research And Technology)',
      sameAs: 'https://dbert.in',
      logo: 'https://dbert.in/images/dbert_seal.png',
    },
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'IN',
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        minValue: role.salaryMinInr,
        maxValue: role.salaryMaxInr,
        unitText: 'MONTH',
      },
    },
    directApply: true,
    url: `https://dbert.in${role.href}`,
  };
}
