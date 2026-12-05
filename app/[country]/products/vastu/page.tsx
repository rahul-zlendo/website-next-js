import { draftMode } from 'next/headers';
import { getClient } from '@/lib/sanity/client';
import { vastuPageQuery } from '@/lib/sanity/queries';
import VastuClient from './VastuClient';
import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import JsonLd from '@/components/common/JsonLd';

interface PageProps {
    params: Promise<{ country: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { country } = await params;
    const { isEnabled: preview } = await draftMode();
    const cms = await getClient(preview).fetch(vastuPageQuery).catch(() => null);

    const isGlobal = country === 'global';
    const path = isGlobal ? '/products/vastu' : '/in/products/vastu';

    let seoTitle = cms?.seoTitle || 'Vastu Analysis Software for Floor Plans | Zlendo Realty';
    if (seoTitle.includes('Zlendo Realty') && (seoTitle.match(/Zlendo Realty/g) || []).length > 1) {
        seoTitle = seoTitle.replace(/\s*\|\s*Zlendo Realty\s*$/, '').trim();
    }

    const seoDescription =
        cms?.seoDescription ||
        'Analyze floor plans with optional Vastu Shastra directional guidance, room scorecards, and non-destructive layout suggestions. Start a free trial.';

    return createPageMetadata({
        title: seoTitle,
        description: seoDescription,
        path,
        ogImage: {
            url: 'https://zlendorealty.com/assets/vastu-product/hero-vastu.webp',
            width: 1200,
            height: 630,
            alt: 'Zlendo Realty Vastu Analysis Software for Floor Plans',
            type: 'image/webp',
        },
    });
}

export default async function VastuPage({ params }: PageProps) {
    const { country } = await params;
    const isGlobal = country === 'global';
    const { isEnabled: preview } = await draftMode();
    const cms = await getClient(preview).fetch(vastuPageQuery).catch(() => null);

    const defaultFaqs = [
        {
            q: 'What does Vastu Analysis Software check on a floor plan?',
            a: 'It evaluates room, entrance, kitchen, bedroom, and pooja placement against traditional Vastu Shastra directional zones based on the North orientation you provide. It does not check structural engineering, municipal bylaws, or physical energy metrics.'
        },
        {
            q: 'Is following Vastu suggestions mandatory?',
            a: 'No. Every Vastu zone flag and remedy suggestion is optional cultural guidance. You retain full control over your final floor plan, and fixed apartment walls can be left unchanged.'
        },
        {
            q: 'How is North compass alignment determined?',
            a: 'You set the North direction manually using your plot survey or site compass angle. Directional zone accuracy depends on the North orientation you enter.'
        },
        {
            q: 'What is included in the free trial, and what are the plan limits?',
            a: isGlobal
                ? 'The free trial includes Vastu directional layout checks and 1 active project with no credit card required. Paid plans ($19/mo+) unlock unlimited projects, 4K exports, and CAD downloads (see /plans).'
                : 'The free trial includes Vastu directional layout checks and 1 active project with no credit card required. Paid India plans starting at ₹499/mo unlock unlimited projects, 4K exports, and CAD downloads (see /in/plans).'
        },
        {
            q: 'Is it useful for existing apartments as well as new homes?',
            a: 'Yes. For existing apartments where structural walls are fixed, the tool highlights directional zones and suggests optional non-structural placement adjustments.'
        }
    ];

    const defaultSteps = [
        { title: 'Upload Floor Plan & Set North', desc: 'Upload a JPG, PNG, or PDF plan (or open a Zlendo 3D project) and set your North compass angle.', image: '/assets/vastu/upload-plan.webp' },
        { title: 'Zone & Room Scan', desc: 'The tool maps rooms, entrances, and kitchen/bedroom zones against traditional Vastu quadrants.', image: '/assets/floor-planner/3d-sketch.webp' },
        { title: 'Review Scorecard & Flags', desc: 'Inspect room-by-room directional alignment notes and see which zones are flagged for optional review.', image: '/assets/floor-planner/2d-sketch.webp' },
        { title: 'Explore Optional Adjustments', desc: 'Test non-structural layout or furniture placement adjustments inside your 3D plan.', image: '/assets/2d-to-3d/dashboard-interface.webp' }
    ];

    const defaultFeatures = [
        { title: 'Zone Mapping', desc: 'Visual directional zone overlay across your floor plan.' },
        { title: 'Optional Adjustments', desc: 'Non-destructive layout suggestions you can accept or ignore.' },
        { title: 'Compass Orientation Input', desc: 'Set North direction manually from your plot survey or site compass.' },
        { title: 'Room Scorecard', desc: 'Room-by-room directional summary for optional Vastu review.' }
    ];

    const resolvedFaqs = cms?.faqs?.length
        ? cms.faqs.map((f: any) => ({ q: f.question, a: f.answer }))
        : defaultFaqs;

    const resolvedSteps = cms?.steps?.length ? cms.steps : defaultSteps;
    const resolvedFeatures = cms?.features?.length ? cms.features : defaultFeatures;

    const faqSchema = {
        '@context': 'https://schema.org/',
        '@type': 'FAQPage',
        name: 'Zlendo Realty Vastu Analysis Software - Frequently Asked Questions',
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
        name: 'Zlendo Realty Vastu Analysis Software',
        applicationCategory: 'LifestyleApplication',
        applicationSubCategory: 'Vastu Analysis Software',
        operatingSystem: 'Web',
        url: `https://zlendorealty.com/${country}/products/vastu`,
        description:
            'Web-based Vastu analysis software for floor plans providing optional traditional Vastu Shastra directional zone overlays, room scorecards, and non-destructive layout guidance.',
        image: 'https://zlendorealty.com/assets/vastu-product/hero-vastu.webp',
        softwareVersion: '1.0',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: isGlobal ? 'USD' : 'INR',
            description: isGlobal
                ? 'free trial with Vastu directional layout checks and 1 active project (no credit card required). Paid plans start at $19/mo (see /plans).'
                : 'free trial with Vastu directional layout checks and 1 active project (no credit card required). Paid India plans start at ₹499/mo (see /in/plans).'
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
            'Floor plan Vastu directional zone overlay',
            'Manual North compass orientation input',
            'Room-by-room Vastu scorecard',
            'Optional non-destructive layout suggestions',
            'Apartment and independent home layout review'
        ]
    };

    return (
        <>
            <JsonLd schema={softwareApplicationSchema} />
            <JsonLd schema={faqSchema} />
            <VastuClient
                cms={cms}
                resolvedFaqs={resolvedFaqs}
                resolvedSteps={resolvedSteps}
                resolvedFeatures={resolvedFeatures}
            />
        </>
    );
}
