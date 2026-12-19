import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import JsonLd from '@/components/common/JsonLd';
import SmartPlanApprovalTnClient from './SmartPlanApprovalTnClient';

interface PageProps {
  params: Promise<{ country: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country } = await params;
  const isGlobal = country === 'global';
  const path = isGlobal ? '/products/smart-plan-approval-tn' : `/${country}/products/smart-plan-approval-tn`;

  return createPageMetadata({
    title: 'Tamil Nadu Building Plan Approval & DXF Check | Zlendo Realty',
    description:
      'Stop spending hours on manual CAD checks. Prepare Tamil Nadu residential building plans, check DXF drawings and review findings before submission with Zlendo Realty.',
    path,
    ogImage: {
      url: 'https://zlendorealty.com/assets/smart-plan-approval-tn/dxf-scrutiny-report.webp',
      width: 1200,
      height: 675,
      alt: 'Zlendo Realty Smart Plan Approval Interface for Tamil Nadu building plans and DXF checks',
      type: 'image/webp',
    },
  });
}

const FAQS = [
  {
    q: 'Do I have to stop using AutoCAD?',
    a: 'No. You can upload an existing DXF and review the available checks. You can also create a new plan directly in Zlendo Realty.'
  },
  {
    q: 'What types of plans can I prepare?',
    a: 'This workflow is designed for Tamil Nadu residential plans. Applicable requirements vary by location, use and site details.'
  },
  {
    q: 'Will Zlendo Realty automatically approve my building plan?',
    a: 'No. Zlendo Realty provides a pre-submission review and helps identify potential issues. The competent authority reviews the formal application and determines approval.'
  },
  {
    q: 'Which building rules are checked?',
    a: 'Zlendo Realty uses its configured Tamil Nadu Combined Development and Building Rules checks. Confirm latest amendments and local requirements with a registered professional.'
  },
  {
    q: 'Can I export my revised drawing?',
    a: 'Yes. After refining and rechecking your plan, export a revised DXF for the portal workflow. Confirm the official portal’s current drawing requirements before submission.'
  },
  {
    q: 'Where do I submit my building plan?',
    a: 'Continue your formal application through the official Tamil Nadu Single Window Portal (https://onlineppa.tn.gov.in/SWP-web/login).'
  }
];

export default async function SmartPlanApprovalTnPage({ params }: PageProps) {
  const { country } = await params;

  const faqSchema = {
    '@context': 'https://schema.org/',
    '@type': 'FAQPage',
    name: 'Tamil Nadu Building Plan Approval & DXF Check - Frequently Asked Questions',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <JsonLd schema={faqSchema} />
      <SmartPlanApprovalTnClient country={country} faqs={FAQS} />
    </>
  );
}
