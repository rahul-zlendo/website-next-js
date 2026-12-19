import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import JsonLd from '@/components/common/JsonLd';
import TamilNaduClient from './TamilNaduClient';

interface PageProps {
  params: Promise<{ country: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country } = await params;
  const isGlobal = country === 'global';
  const path = isGlobal ? '/home-design/tamil-nadu' : `/${country}/home-design/tamil-nadu`;

  return createPageMetadata({
    title: 'Tamil Nadu Home Design Software | Zlendo Realty',
    description:
      'Plan a Tamil Nadu home in 2D and 3D with Zlendo Realty. Draw or upload a floor plan, explore layouts and preview interiors online.',
    ogTitle: 'Plan Your Tamil Nadu Home in 2D and 3D',
    ogDescription:
      'Explore home layouts, preview your design in 3D and refine your ideas with Zlendo Realty home-design tools.',
    path,
    ogImage: {
      url: 'https://zlendorealty.com/assets/home-design/tamil-nadu/modern-chettinad-courtyard-home.jpg',
      width: 1200,
      height: 675,
      alt: 'Contemporary Tamil Nadu home with a shaded veranda, terracotta roof accents and tropical garden',
      type: 'image/jpeg',
    },
  });
}

const FAQS = [
  {
    q: 'Can I use Zlendo Realty to plan a home in Tamil Nadu?',
    a: 'Yes. You can use the floor planner to draw or edit a home layout and preview it in 3D. Review the final design with a qualified local professional.'
  },
  {
    q: 'Can I upload an existing floor plan?',
    a: 'The 2D-to-3D product page lists PDF, JPG and PNG as supported upload formats. Check the product screen for current format and plan availability.'
  },
  {
    q: 'Can I change the design after viewing it in 3D?',
    a: 'The product pages describe editable layouts and 3D models, so you can review and refine the design in the browser.'
  },
  {
    q: 'Can I include a pooja room, veranda or courtyard?',
    a: 'You can plan the rooms and spaces that matter to your household in your layout. The final layout should be checked against your site conditions and reviewed with your architect.'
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
    a: 'No. Cost estimates are indicative. Confirm current local material, labor and other project costs with local professionals.'
  }
];

export default async function TamilNaduHomeDesignPage({ params }: PageProps) {
  const { country } = await params;

  const faqSchema = {
    '@context': 'https://schema.org/',
    '@type': 'FAQPage',
    name: 'Tamil Nadu Home Design Software - Frequently Asked Questions',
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
      <TamilNaduClient country={country} faqs={FAQS} />
    </>
  );
}
