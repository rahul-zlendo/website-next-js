import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import JsonLd from '@/components/common/JsonLd';
import TelanganaClient from './TelanganaClient';

interface PageProps {
  params: Promise<{ country: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country } = await params;
  const isGlobal = country === 'global';
  const path = isGlobal ? '/home-design/telangana' : `/${country}/home-design/telangana`;

  return createPageMetadata({
    title: 'Telangana Home Design Software | 2D & 3D Plans',
    description:
      'Plan a Telangana home in 2D and 3D with Zlendo Realty. Draw or upload a floor plan, explore layouts and preview interiors online.',
    ogTitle: 'Plan Your Telangana Home in 2D and 3D',
    ogDescription:
      'Explore home layouts for Telangana, preview your design in 3D and refine your ideas with Zlendo Realty.',
    path,
    ogImage: {
      url: 'https://zlendorealty.com/assets/home-design/telangana/Telangana_Home_Design_Exterior_Hero.jpg',
      width: 1200,
      height: 675,
      alt: 'Contemporary Telangana home with a shaded sit-out and landscaped courtyard',
      type: 'image/jpeg',
    },
  });
}

const FAQS = [
  {
    q: 'Can I use Zlendo Realty to plan a home in Telangana?',
    a: 'Yes. You can use the floor planner to draw or edit a home layout and preview it in 3D. Review the final design with a qualified local professional.'
  },
  {
    q: 'Can I plan a sit-out or courtyard?',
    a: 'You can include the spaces that matter to your household in your layout. Check the final plan against your site conditions with your architect.'
  },
  {
    q: 'Can I upload an existing floor plan?',
    a: 'The 2D-to-3D product page lists PDF, JPG and PNG as supported upload formats. Check the product screen for current format and plan availability.'
  },
  {
    q: 'Can I change the design after viewing it in 3D?',
    a: 'Zlendo Realty describes its floor-planning and 3D-conversion tools as supporting design review and refinement. Check the product interface for current editing options.'
  },
  {
    q: 'Does the Vastu tool certify my plan?',
    a: 'No. Treat Vastu-related results as planning guidance, not certification or a substitute for professional review.'
  },
  {
    q: 'Does Zlendo Realty provide approved construction drawings?',
    a: 'Use the product to plan and visualize your design. For structural drawings, permits and construction decisions, work with qualified local professionals.'
  },
  {
    q: 'Are cost estimates final construction quotations?',
    a: 'No. Cost estimates are indicative. Confirm current local material, labour and other project costs with local professionals.'
  }
];

export default async function TelanganaHomeDesignPage({ params }: PageProps) {
  const { country } = await params;

  const faqSchema = {
    '@context': 'https://schema.org/',
    '@type': 'FAQPage',
    name: 'Telangana Home Design Software - Frequently Asked Questions',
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
      <TelanganaClient country={country} faqs={FAQS} />
    </>
  );
}
