import React from 'react';
import { pageMetadata } from '@/lib/seo';
import RoleDetailView from '@/components/careers/RoleDetailView';

export const metadata = pageMetadata('/about/careers/telecalling-executive');

export default function TelecallingExecutivePage() {
  return <RoleDetailView jobRole="TELECALLING" />;
}
