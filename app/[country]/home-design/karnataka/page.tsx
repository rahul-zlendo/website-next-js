import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import JsonLd from '@/components/common/JsonLd';
import KarnatakaClient from './KarnatakaClient';

interface PageProps {
  params: Promise<{ country: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country } = await params;
  const isGlobal = country === 'global';
  const path = isGlobal ? '/home-design/karnataka' : `/${country}/home-design/karnataka`;

  return createPageMetadata({
    title: 'Karnataka Home Design Software | 2D & 3D | Zlendo Realty',
    description:
      'Plan a Karnataka home in 2D and 3D with Zlendo Realty. Draw or upload a floor plan, explore layouts and preview interiors online.',
    ogTitle: 'Plan Your Karnataka Home in 2D and 3D',
    ogDescription:
      'Explore Karnataka-inspired home layouts, preview your design in 3D and refine your ideas with Zlendo Realty.',
    path,
    ogImage: {
      url: 'https://zlendorealty.com/assets/home-design/karnataka/Karnataka_Home_Exterior_Hero.jpg',
      width: 1200,
      height: 675,
      alt: 'Karnataka-inspired home with a shaded veranda, tiled roof and courtyard garden.',
      type: 'image/jpeg',
    },
  });
}

const FAQS = [
  {
    q: 'Can I use Zlendo Realty to plan a home in Karnataka?',
    a: 'Yes. You can use the floor planner to draw or edit a home layout and preview it in 3D. Review the final design with a qualified local professional.'
  },
  {
    q: 'Can I plan a courtyard or veranda?',
    a: 'You can include the rooms and spaces that matter to your household in your layout. Check the final plan against your site conditions with your architect.'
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

export default async function KarnatakaHomeDesignPage({ params }: PageProps) {
  const { country } = await params;

  const faqSchema = {
    '@context': 'https://schema.org/',
    '@type': 'FAQPage',
    name: 'Karnataka Home Design Software - Frequently Asked Questions',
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
      <KarnatakaClient country={country} faqs={FAQS} />
    </>
  );
}
