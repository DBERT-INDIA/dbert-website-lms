import { PRICING_CONFIG, formatINR } from '@/config/pricing.config';

export type AudienceKind = 'founder' | 'learner';
export type LearnerTrackId = 'launchpad' | 'accelerate' | 'fellowship';

export interface R3Scene {
  id: number;
  name: string;
}

export interface R3TrackSpec {
  id: LearnerTrackId;
  label: string;
  fee: string;
  duration: string;
  subjectsCount: string;
  format: string;
  description: string;
  ctaLabel: string;
  terms: string;
}

export interface R3SubjectOption {
  slug: string;
  label: string;
}

export interface R3Project {
  id: number;
  name: string;
  plate: string;
  dim: string;
  ariaLabel: string;
  heading: string;
  body: string;
  slug: string;
}

export interface R3UploadStep {
  title: string;
  desc: string;
  button: string;
  stepText: string;
  cursorOffsetPct: number;
  highlightFirstFour: boolean;
}

export const R3_SCENES: R3Scene[] = [
  { id: 0, name: 'Founders & engineers' },
  { id: 1, name: 'AI & automation' },
  { id: 2, name: 'Learning at DBERT' },
];

export const R3_SUBJECTS: R3SubjectOption[] = [
  { slug: 'ai-agent-development', label: 'AI Agent Development' },
  { slug: 'cybersecurity', label: 'Cybersecurity' },
  { slug: 'data-analytics', label: 'Data Analytics' },
  { slug: 'devops-cloud', label: 'DevOps & Cloud' },
  { slug: 'digital-marketing', label: 'Digital Marketing' },
  { slug: 'full-stack-development', label: 'Full Stack Development' },
  { slug: 'generative-ai', label: 'Generative AI' },
  { slug: 'machine-learning', label: 'Machine Learning' },
  { slug: 'mobile-app-development', label: 'Mobile App Development' },
  { slug: 'python-automation', label: 'Python Automation' },
  { slug: 'ui-ux-design', label: 'UI/UX Design' },
];

export const R3_TRACKS: Record<LearnerTrackId, R3TrackSpec> = {
  fellowship: {
    id: 'fellowship',
    label: 'Applied Fellowship',
    fee: formatINR(PRICING_CONFIG.fellowshipFee),
    duration: '8',
    subjectsCount: '11',
    format: 'Remote',
    description:
      'Already comfortable with a project? Submit a change, discuss the review and revise your work with a mentor.',
    ctaLabel: 'View the Fellowship',
    terms:
      'This is paid training. A job or stipend is not guaranteed. Carries a 7-day initial refund window before live sprint access, private repository permissions, and senior mentor allocation unlock; non-refundable once unlocked or after 7 days.',
  },
  accelerate: {
    id: 'accelerate',
    label: 'Accelerate',
    fee: formatINR(PRICING_CONFIG.accelerateFee),
    duration: '8',
    subjectsCount: '11',
    format: 'Remote',
    description:
      'If you can build a basic project, learn how to test it, handle errors and improve the design with feedback.',
    ctaLabel: 'Explore Accelerate',
    terms:
      'This is paid training with placement support. Employment is not guaranteed. Carries a 7-day initial refund window before live sprint access, private repository permissions, and senior mentor allocation unlock; non-refundable once unlocked or after 7 days.',
  },
  launchpad: {
    id: 'launchpad',
    label: 'Launchpad',
    fee: formatINR(PRICING_CONFIG.launchpadFee),
    duration: '8',
    subjectsCount: '11',
    format: 'Remote',
    description:
      'Starting from scratch? Learn the tools one step at a time and put them to use in a guided first project.',
    ctaLabel: 'Explore Launchpad',
    terms:
      'This is paid training for beginners. Employment is not guaranteed. Carries a 7-day initial refund window before live sprint access, private repository permissions, and senior mentor allocation unlock; non-refundable once unlocked or after 7 days.',
  },
};

export function resolveLearnerHref(track: LearnerTrackId, subjectSlug: string): string {
  if (!subjectSlug) {
    return `/learners/${track}`;
  }
  if (track === 'fellowship') {
    return `/learners/courses/${subjectSlug}`;
  }
  return `/learners/${track}/${subjectSlug}`;
}

export const R3_UPLOAD_STEPS: R3UploadStep[] = [
  {
    title: 'Start at the first byte',
    desc: 'Here are the first eight bytes of a sample PDF. The arrow marks where the next read starts.',
    button: 'Read the first four bytes',
    stepText: '01 / 03',
    cursorOffsetPct: 0,
    highlightFirstFour: false,
  },
  {
    title: 'The reader has moved',
    desc: 'The first four bytes spell %PDF. If we save from this position, the file will be missing its opening bytes.',
    button: 'Reset the reader',
    stepText: '02 / 03',
    cursorOffsetPct: 400,
    highlightFirstFour: true,
  },
  {
    title: 'Back at position zero',
    desc: 'Now the next step can read the entire file. The regression test checks that the reader returns to zero after the type check.',
    button: 'Try again',
    stepText: '03 / 03',
    cursorOffsetPct: 0,
    highlightFirstFour: false,
  },
];

export const R3_SAMPLE_BYTES = ['25', '50', '44', '46', '2D', '31', '2E', '37'];

export const R3_PROJECTS: R3Project[] = [
  {
    id: 0,
    name: 'Gayatri AI',
    plate: 'Gayatri AI',
    dim: 'Offline tutoring',
    ariaLabel: 'Gayatri AI. An open book and a small computer represent offline tutoring.',
    heading: 'Can a classroom tutor work offline?',
    body: 'Many school computers have limited memory. With Gayatri AI, we worked on a tutor that can run locally, so a dropped connection doesn’t have to interrupt a lesson.',
    slug: 'gayatri-ai',
  },
  {
    id: 1,
    name: 'Alkame',
    plate: 'Alkame',
    dim: 'Exchange time zones',
    ariaLabel: 'Alkame. A clock tracks trading dates across time zones.',
    heading: 'Which day does a trade belong to?',
    body: 'A timestamp can fall on different dates in India and the US. For Alkame’s market research tools, the calendar needs to follow the exchange’s time zone.',
    slug: 'alkame',
  },
  {
    id: 2,
    name: 'Dhanvee',
    plate: 'Dhanvee',
    dim: 'Monthly repayments',
    ariaLabel: 'Dhanvee. Two stacks of coins illustrate a repayment estimate.',
    heading: 'What would a borrower pay each month?',
    body: 'For Dhanvee’s lending prototype, we helped build a repayment simulator so people can try different amounts and see what changes before they apply.',
    slug: 'dhanvee',
  },
];

export const R3_PRODUCTS = [
  {
    title: 'DBERT Chat',
    desc: 'Secure LLM chat over your internal knowledge base inside your VPC.',
    meta: 'VPC · self-host',
    href: '/ai-solutions/products/dbert-chat',
  },
  {
    title: 'Document AI',
    desc: 'OCR and structured parsing for contracts, invoices, and PDFs at pipeline scale.',
    meta: 'Schema-validated JSON',
    href: '/ai-solutions/products/document-ai',
  },
  {
    title: 'Certificate API',
    desc: 'Cryptographically verifiable credentials — issue, revoke, and validate via REST.',
    meta: 'REST + webhooks',
    href: '/ai-solutions/products/certificate-verification-api',
  },
  {
    title: 'Hiring Suite',
    desc: 'Resume parsing, structured scoring, and interview scheduling for engineering roles.',
    meta: 'ATS integrations',
    href: '/ai-solutions/products/hiring-automation-suite',
  },
  {
    title: 'Intern Manager',
    desc: 'Squads, sprints, PR reviews, attendance hours, and certificates end-to-end.',
    meta: 'runs our studio',
    href: '/ai-solutions/products/intern-management-system',
  },
  {
    title: 'Custom LLM Training',
    desc: 'Private LLM fine-tuning and hosting built on your data and infrastructure.',
    meta: 'VPC deployment',
    href: '/ai-solutions/llm-training',
  },
];

export const R3_HIRING_ROLES = [
  {
    title: 'EdTech Telecalling Counselor (WFH)',
    sub: 'Flexible 4 hrs/day · ₹8k–₹15k + incentives · 6+ mo exp',
    href: '/about/careers/telecalling-executive?src=home_hiring_strip',
    target: 'telecalling_executive',
  },
  {
    title: 'Institute Partnership Executive (223 Cities)',
    sub: 'WFH B2B Institute Leads & Proposals · ₹8k–₹15k + incentives',
    href: '/about/careers/institutional-partnership-executive?src=home_hiring_strip',
    target: 'institutional_partnership_executive',
  },
  {
    title: 'Institute Owners: Authorized Study Center',
    sub: 'License DBERT 11-domain curriculum & LMS in your city',
    href: '/partnerships?src=home_hiring_strip',
    target: 'partnerships_hub',
  },
];
