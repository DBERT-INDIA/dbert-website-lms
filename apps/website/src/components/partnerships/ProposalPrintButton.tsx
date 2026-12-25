'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export default function ProposalPrintButton() {
  return (
    <button
      type="button"
      className="btn btn-primary btn-sm"
      onClick={() => window.print()}
    >
      <Printer size={16} aria-hidden="true" />
      <span>Download / Print Proposal PDF</span>
    </button>
  );
}
