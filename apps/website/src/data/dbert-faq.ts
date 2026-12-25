export interface TrackMatrixRow {
  feature: string;
  externalFree: string;
  lmsDeposit499: string;
  fellowship1999: string;
}

export interface DbertFaqItem {
  id: string;
  category: 'tracks' | 'payments' | 'refunds' | 'ojt' | 'verification';
  question: string;
  answer: string;
}

export const DBERT_TRACK_MATRIX: TrackMatrixRow[] = [
  {
    feature: 'Upfront Fee',
    externalFree: '₹0 (External third-party employers)',
    lmsDeposit499: '₹499 Conditional Refundable Security Deposit (§01)',
    fellowship1999: '₹1,999 All-Inclusive (or ₹1,500 after verified ₹499)',
  },
  {
    feature: 'Primary Focus',
    externalFree: 'Browse & apply to verified company openings',
    lmsDeposit499: 'Guided LMS courses, milestone labs & 120h project',
    fellowship1999: 'Production venture GitHub PRs & senior engineering sprints',
  },
  {
    feature: 'Live Venture Repo PRs & Weekly 1:1 Reviews',
    externalFree: 'Varies by third-party employer',
    lmsDeposit499: 'Not included (uses LMS sandbox & course labs)',
    fellowship1999: 'Included (DBERT-INDIA repos + weekly mentor PR reviews)',
  },
  {
    feature: 'Refund Terms',
    externalFree: 'N/A (₹0)',
    lmsDeposit499: '7–10 business days (max 30d) after 2-mo completion & exit',
    fellowship1999: '7-day initial refund window before sprint repo unlock',
  },
  {
    feature: 'Verification & College OJT',
    externalFree: 'Employer dependent',
    lmsDeposit499: 'Offer Letter, 120h OJT logs, QR Cert on dbert.in/verify & LOR',
    fellowship1999: '3-Doc Dossier, Turnitin <3% audit, QR Directory & Optional Onsite',
  },
];

export const DBERT_FAQ_ITEMS: DbertFaqItem[] = [
  {
    id: '499-vs-1999',
    category: 'tracks',
    question: 'What is the exact difference between the ₹499 Guided LMS Cohort (§01) and the ₹1,999 Applied Fellowship (§03)?',
    answer:
      'Per dbert.in/refund (§01), the ₹499 cohort is a Guided LMS Training & Project track backed by a 100% conditional cash-refundable security deposit (course modules, milestone assignments, QR completion certificate, and performance-based LOR — without private production repo access or weekly 1:1 code reviews). If you want direct live venture repository permissions (github.com/DBERT-INDIA), weekly 1:1 senior mentor PR reviews, and Turnitin <3% portfolio evaluation, choose the ₹1,999 Applied Fellowship (§03) on dbert.in/enroll/1999.',
  },
  {
    id: 'free-internships',
    category: 'tracks',
    question: 'Can I apply for internships or jobs on DBERT without paying any fee?',
    answer:
      'Yes. External employer internships and full-time openings on https://lms.dbert.in/internships and https://lms.dbert.in/jobs are 100% free to browse and apply. DBERT internal structured cohorts operate under §01 (₹499 conditional deposit) or §03 (₹1,999 Fellowship).',
  },
  {
    id: 'refund-timeline',
    category: 'refunds',
    question: 'How and when is the ₹499 security deposit refunded?',
    answer:
      'For the ₹499 Guided LMS Cohort, the deposit is refunded back to your UPI within 7–10 business days (maximum 30 days) once you complete the 2-month tenure (minimum 10 hours/week), assigned LMS milestone tasks, and exit formalities. Note: if a verified ₹499 deposit is credited once toward a ₹1,999 Fellowship upgrade (leaving ₹1,500 balance), it cannot also be refunded separately.',
  },
  {
    id: 'upi-bank-blocks',
    category: 'payments',
    question: 'What if my UPI app shows a daily bank limit or transfer block while paying?',
    answer:
      'Click "Download QR" inside the Offer Portal or Enroll checkout and scan via BHIM, Google Pay, PhonePe, or Paytm from an alternate bank handle, or send NEFT/IMPS to the verified UPI bank details, then paste your unique 12-digit UTR number once. Every UTR is human-verified and single-use locked against duplicates.',
  },
  {
    id: 'msme-verification',
    category: 'verification',
    question: 'How do I verify DBERT corporate legitimacy and registration?',
    answer:
      'DBERT operates under Digital Blinc Education Research And Technology, a Government of India MSME-registered Micro Enterprise (UDYAM-UP-29-0109046) based in Delhi NCR (Noida UP 201301 / Ghaziabad NCR) as a 100% remote digital studio. Verify independently at https://udyamregistration.gov.in/Udyam_Verify.aspx or inspect sample verified 3-document dossiers at https://dbert.in/verify/CERT-DBERT-2026-DA-001.',
  },
  {
    id: 'college-ojt',
    category: 'ojt',
    question: 'Does DBERT support 120-hour NEP-2020 college OJT and semester credit verification?',
    answer:
      'Yes. Both the ₹499 Guided LMS track and ₹1,999 Applied Fellowship provide college-ready Offer Letters, 2-month (120+ hour) activity & attendance logs (extendable up to 6 months), performance-based LORs, and QR-verifiable certificates at https://dbert.in/verify (full guide on https://dbert.in/ojt).',
  },
  {
    id: 'stipend-rules',
    category: 'tracks',
    question: 'How do milestone completion incentives / stipends work?',
    answer:
      'Any stipend or milestone incentive (up to ₹5,000 total upon completing the 2-month sprint, 80+ hours, approved PR/project, article, and 4-gate Admin Audit) is strictly performance- and milestone-based, never unconditional or guaranteed before completion.',
  },
];
