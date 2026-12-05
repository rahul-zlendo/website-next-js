import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import RealisticRendersClient from './RealisticRendersClient';
import { client } from '@/lib/sanity/client';
import { realisticRendersPageQuery } from '@/lib/sanity/queries';
import JsonLd from '@/components/common/JsonLd';

interface PageProps {
  params: Promise<{ country: string }>;
}

/**
 * Generate dynamic metadata for the Realistic Renders page from Sanity content.
 */
export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  const { country: countryCode } = await params;
  const data = await client.fetch(realisticRendersPageQuery);
  const isGlobal = countryCode === 'global';
  const path = isGlobal ? '/products/realistic-renders' : `/${countryCode}/products/realistic-renders`;

  const title = data?.seoTitle || `Realistic Renders | 4K & 8K Cloud Visualization`;

  return createPageMetadata({
    title,
    description:
      data?.seoDescription ||
      'Generate 1080p, 4K, and 8K cloud architectural renders with PBR materials and daylight mood previews. Start a free trial with India plans from ₹499/mo.',
    path,
    ogImage: {
      url: 'https://zlendorealty.com/images/products/luxury-modern-interior.webp',
      width: 2400,
      height: 1600,
      alt: 'Zlendo Realty Realistic Renders – 4K & 8K Cloud Architectural Visualization',
      type: 'image/webp',
    },
  });
}

export default async function RealisticRendersPage({ params }: PageProps) {
  const { country: countryCode } = await params;
  const isGlobal = countryCode === 'global';
  const cleanPath = isGlobal ? '/products/realistic-renders' : `/${countryCode}/products/realistic-renders`;
  const fullUrl = `https://zlendorealty.com${cleanPath}`;

  const cms = await client.fetch(realisticRendersPageQuery);

  const resolvedFaqs = cms?.faqs?.map((f: any) => ({
    q: f.question,
    a: f.answer
  })) || [
      {
        q: 'What file formats and inputs are supported?',
        a: 'You can render directly from any Zlendo Realty 3D Floor Planner project, or upload 2D floor plans and sketches in JPG, PNG, or PDF format to convert into 3D first. Direct native imports for DWG, SketchUp, Revit, Archicad, and Rhino are planned and not yet supported.'
      },
      {
        q: 'How long do renders take at each resolution?',
        a: 'Cloud render times depend on target resolution, scene complexity, and queue load: Standard 1080p previews take ~15–30 seconds, 4K Ultra-HD renders take ~1–2 minutes, and 8K presentation renders take ~3–5 minutes.'
      },
      {
        q: 'What is included in the free trial, and what are the commercial rights?',
        a: isGlobal
          ? 'The free trial includes standard 1080p cloud previews and 1 active project (no credit card required, for personal evaluation). Paid plans ($19/mo+) unlock watermark-free 4K/8K downloads and full commercial usage rights (see /plans).'
          : 'The free trial includes standard 1080p cloud previews and 1 active project (no credit card required, for personal evaluation). Paid India plans starting at ₹499/mo unlock watermark-free 4K/8K downloads and full commercial usage rights for marketing and client presentations (see /in/plans).'
      },
      {
        q: 'Do renders include daylight and shadow previews, and are they physically measured?',
        a: 'Yes, you can preview morning, daytime, golden hour, and evening lighting moods with directional shadows. These are visual presentation previews rather than engineered photometric lux or thermal energy calculations.'
      },
      {
        q: 'Can I generate renders for every room and download them?',
        a: 'Yes. You can render individual rooms or full residential interiors/exteriors and download 1080p trial previews or watermark-free 4K/8K stills on paid plans.'
      }
    ];

  const faqSchema = {
    '@context': 'https://schema.org/',
    '@type': 'FAQPage',
    name: cms?.faqTitle || 'Photorealistic Rendering FAQs',
    mainEntity: resolvedFaqs.map((faq: any) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  };

  const softwareApplicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Zlendo Realty Realistic Renders',
    applicationCategory: 'DesignApplication',
    applicationSubCategory: 'Photorealistic Rendering Software',
    operatingSystem: 'Web',
    url: fullUrl,
    description:
      'Cloud-based AI architectural rendering software for 1080p, 4K, and 8K interior and exterior visualizations with PBR materials and daylight mood previews.',
    image: 'https://zlendorealty.com/images/products/luxury-modern-interior.webp',
    softwareVersion: '1.0',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: isGlobal ? 'USD' : 'INR',
      description: isGlobal
        ? 'free trial with standard 1080p cloud previews and 1 active project (no credit card required). Paid plans with 4K/8K watermark-free exports and commercial rights start at $19/mo (see /plans).'
        : 'free trial with standard 1080p cloud previews and 1 active project (no credit card required). Paid India plans with 4K/8K watermark-free exports and commercial rights start at ₹499/mo (see /in/plans).'
    },
    creator: {
      '@type': 'Organization',
      name: 'Zlendo Realty',
      url: 'https://zlendorealty.com'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Zlendo Realty',
      url: 'https://zlendorealty.com'
    },
    featureList: [
      'Cloud-based 1080p, 4K, and 8K architectural rendering',
      'Direct Zlendo 3D Floor Planner integration',
      'JPG, PNG, and PDF 2D-to-3D render workflow',
      'PBR material and texture customization',
      'Directional daylight and evening lighting mood preview',
      'Commercial usage rights on paid plans'
    ]
  };

  return (
    <>
      <JsonLd schema={softwareApplicationSchema} />
      <JsonLd schema={faqSchema} />
      <RealisticRendersClient cms={cms} country={countryCode} resolvedFaqs={resolvedFaqs} />
    </>
  );
}
