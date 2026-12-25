import React from 'react';
import { pageMetadata } from '@/lib/seo';
import RoleDetailView from '@/components/careers/RoleDetailView';

export const metadata = pageMetadata('/about/careers/institutional-partnership-executive');

export default function InstitutionalPartnershipExecutivePage() {
  return <RoleDetailView jobRole="INSTITUTE_PARTNERSHIP" />;
}
