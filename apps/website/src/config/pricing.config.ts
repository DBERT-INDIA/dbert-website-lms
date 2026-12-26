/**
 * pricing.config.ts - Centralized Financial & Payment Ledger Configuration
 * 
 * Single source of truth for all fee structures, caution deposits,
 * merchant UPI coordinates, and contact hotlines across the DBERT Next.js website.
 */

import catalog from '../../public/program-catalog.json';

export const PRICING_CONFIG = {
  // Canonical 3-Program Tuition Schedule (INR) — All Programs Unified to 2 Months (8 Weeks)
  launchpadFee: catalog.launchpad,
  accelerateFee: catalog.accelerate,
  fellowshipFee: catalog.fellowship,
  programDurationLabel: '2 Months (8 Weeks)',

  // Fellowship (₹1,999) & Security Deposit (₹499 -> internal verified credit math only)
  cautionDeposit: catalog.deposit,
  balancePayable: catalog.fellowship - catalog.deposit,
  totalProgramFee: catalog.fellowship,
  legacyVerificationRetired: true,

  programs: {
    launchpad: {
      name: 'DBERT Launchpad',
      level: 'Beginner · 0-to-1 Foundations',
      duration: '2 Months (8 Weeks)',
      fee: catalog.launchpad,
      href: '/learners/launchpad',
    },
    accelerate: {
      name: 'DBERT Accelerate',
      level: 'Intermediate · Applied Industrial Sprints',
      duration: '2 Months (8 Weeks)',
      fee: catalog.accelerate,
      href: '/learners/accelerate',
    },
    fellowship: {
      name: 'DBERT Fellowship',
      level: 'Production · Live Client Repo Internship',
      duration: '2 Months (8 Weeks)',
      fee: catalog.fellowship,
      href: '/learners/courses',
    },
  },

  // Payment coordinates
  merchantVpa: process.env.NEXT_PUBLIC_MERCHANT_VPA || 'Q652429146@ybl',
  merchantName: process.env.NEXT_PUBLIC_MERCHANT_NAME || 'DBERT Admissions',
  qrCodePath: '/images/qrcode.jpeg',
  qrCodeFallback: '/qrcode.jpeg',

  // Admissions & Support Concierge
  admissionsPhone: '+91 81929 11360',
  admissionsWhatsApp: '918192911360',
  supportEmail: 'support@dbert.in',
} as const;

/**
 * Format a number as Indian Rupee string (e.g. 1500 -> "₹1,500").
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export type CheckoutMode = 'direct_1999' | 'upgrade_1500' | 'deposit_499';

export function resolveCheckoutAmount(mode: CheckoutMode = 'direct_1999'): number {
  if (mode === 'upgrade_1500') return PRICING_CONFIG.balancePayable;
  if (mode === 'deposit_499') return PRICING_CONFIG.cautionDeposit;
  return PRICING_CONFIG.totalProgramFee;
}

/**
 * Generates standard UPI payment URL for 1-tap mobile checkout.
 */
export function buildUpiUri(params: {
  amount?: number;
  mode?: CheckoutMode;
  note?: string;
  vpa?: string;
  payeeName?: string;
}): string {
  const vpa = params.vpa || PRICING_CONFIG.merchantVpa;
  const name = params.payeeName || PRICING_CONFIG.merchantName;
  const mode = params.mode || 'direct_1999';
  const amount = params.amount ?? resolveCheckoutAmount(mode);
  const defaultNote =
    mode === 'upgrade_1500'
      ? 'DBERT-UPGRADE-1500'
      : mode === 'deposit_499'
        ? 'DBERT-DEPOSIT-499'
        : 'DBERT-FELLOWSHIP-1999';
  const note = params.note || defaultNote;

  const query = new URLSearchParams({
    pa: vpa,
    pn: name,
    am: amount.toString(),
    cu: 'INR',
    tn: note,
  });

  return `upi://pay?${query.toString()}`;
}
