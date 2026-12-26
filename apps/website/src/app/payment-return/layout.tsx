import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Payment Return Confirmation',
  description: 'Confirm your DBERT payment return reference for human verification.',
  robots: { index: false, follow: false },
};

export default function PaymentReturnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
