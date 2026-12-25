import React from 'react';
import type { Metadata } from 'next';
import VentureCaseStudyPage from '@/components/unslop/VentureCaseStudyPage';

export const metadata: Metadata = {
  title: 'Cognitive Solutions — Robotics & Computer Vision Case Study | DBERT',
  description: 'How DBERT configured on-prem GPU pipelines and custom PyTorch alignment models for Cognitive Solutions.',
  robots: { index: false, follow: false },
};

export default function SampleCognitiveSolutionsPage() {
  return (
    <VentureCaseStudyPage
      spec={{
        slug: 'cognitive-solutions',
        name: 'Cognitive Solutions',
        sector: 'Robotics & Computer Vision',
        tagline:
          'Automated robotic joint alignment models engineered on localized GPU hardware with strict factory floor deployment compliance.',
        externalUrl: 'https://www.cognitivesolutions.site/',
        externalLabel: 'cognitivesolutions.site',
        stats: [
          { label: 'Alignment precision', value: '98.4%', sub: 'custom PyTorch factory vision weights' },
          { label: 'Onboarding time', value: '-60%', sub: 'reduction across deployment workflows' },
          { label: 'Client compliance', value: '100%', sub: 'on-prem hardware security verification' },
          { label: 'Hardware downtime', value: '-40%', sub: 'automated recalibration loop' },
        ],
        previewRows: [
          { label: 'Vision Precision', value: '98.4% joint alignment accuracy', accent: true },
          { label: 'Inference Target', value: 'Localized on-premises GPU nodes' },
          { label: 'Onboarding Delta', value: '60% faster client rollout' },
          { label: 'Compliance Posture', value: '100% air-gapped client compliance' },
        ],
        stackLine: 'On-Prem GPU · PyTorch · OpenCV · Containerized Inference',
        challenge:
          'Struggled to train and evaluate computer vision models for automated robotic joint alignment under varying factory floor lighting, camera occlusion, and strict air-gapped hardware policies.',
        contribution:
          'DBERT configured localized GPU compute nodes on-premises, cleaned and augmented factory imaging datasets, and trained custom PyTorch model weights alongside compliant deployment workflows.',
        outcome:
          'Robotic vision pipelines achieved 98.4% alignment precision in production runs, reduced factory onboarding effort by 60%, maintained 100% client deployment compliance, and cut hardware downtime by 40%.',
        metricsSummary: '60% Reduction in Onboarding · 100% Client Deployment Compliance',
      }}
    />
  );
}
