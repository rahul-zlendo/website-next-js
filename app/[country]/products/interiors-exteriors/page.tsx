import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import { draftMode } from 'next/headers';
import { getClient } from '@/lib/sanity/client';
import { interiorsExteriorsPageQuery } from '@/lib/sanity/queries';
import InteriorsExteriorsClient from './InteriorsExteriorsClient';
import JsonLd from '@/components/common/JsonLd';

const ModernPathwayImg = '/assets/interior-exterior/modern-pathway.webp';

interface PageProps {
    params: Promise<{ country: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { country } = await params;
    const { isEnabled: preview } = await draftMode();
    const cms = await getClient(preview).fetch(interiorsExteriorsPageQuery).catch(() => null);

    const isGlobal = country === 'global';
    const path = isGlobal ? '/products/interiors-exteriors' : '/in/products/interiors-exteriors';

    const title = cms?.seoTitle || 'Interior & Exterior Design Software for Indian Homes';
    return createPageMetadata({
        title,
        description:
            cms?.seoDescription ||
            'Design unified 3D interiors, exterior elevations, and state-inspired landscapes for Indian homes. Start a 14-day free trial with INR plans from ₹499/mo.',
        path,
        ogImage: {
            url: 'https://zlendorealty.com/images/products/interiors-exteriors.webp',
            width: 2000,
            height: 1327,
            alt: 'Zlendo Realty Interior & Exterior Design Software for Indian Homes',
            type: 'image/webp',
        },
    });
}

export default async function InteriorsExteriorsPage({ params }: PageProps) {
    const { country } = await params;
    const isGlobal = country === 'global';
    const { isEnabled: preview } = await draftMode();
    const cms = await getClient(preview).fetch(interiorsExteriorsPageQuery).catch(() => null);

    const indianStates = [
        'Tamil Nadu',
        'Kerala',
        'Karnataka',
        'Maharashtra',
        'Telangana',
        'Andhra Pradesh',
        'Delhi',
        'Rajasthan',
        'Punjab',
        'West Bengal'
    ];

    const regionalDetails: Record<string, any> = {
        'Tamil Nadu': {
            climateTitle: 'Tropical & Coastal Aesthetic',
            climateDesc: 'Ventilation-focused layout cues with shaded verandas and sloped tile overhang profiles.',
            cultureTitle: 'Traditional Courtyard Cues',
            cultureDesc: 'Optional Thinnai (porch) and Mutram (central open-sky courtyard) layout presets.',
            materials: 'Athangudi-inspired patterned floor tiles, teak woodwork louvers, breathable lime-finish plaster, and warm granite trim.',
            landscaping: 'Areca palm borders, Tulsi courtyard planter box, granite stepping stones, and shaded water basin.'
        },
        'Kerala': {
            climateTitle: 'Heavy-Monsoon Roof Cues',
            climateDesc: 'Steep pitched roof profiles, deep eaves, and natural laterite-toned wall textures.',
            cultureTitle: 'Nalukettu Inspired Zoning',
            cultureDesc: 'Optional perimeter veranda passages, wooden joinery accents, and central courtyard openness.',
            materials: 'Mangalore-style clay roof tiles, laterite stone block textures, dark rosewood trim, and terracotta floor finishes.',
            landscaping: 'Coconut palm accents, stepped stone garden edging, tropical ferns, and covered sit-out deck.'
        },
        'Karnataka': {
            climateTitle: 'Plateau Living Presets',
            climateDesc: 'Natural granite wall accents and balanced indoor-outdoor window layouts.',
            cultureTitle: 'Courtyard & Entry Finishes',
            cultureDesc: 'Optional carved wood entry frames and dedicated Pooja mantapa interior alcoves.',
            materials: 'Sadarahalli-style grey granite cladding, teak door frames, neutral matte wall paints, and vitrified stone tiles.',
            landscaping: 'Frangipani trees, lawn courtyard strips, stone seating benches, and brick-paved pathways.'
        },
        'Maharashtra': {
            climateTitle: 'Coastal & Urban Versatility',
            climateDesc: 'Layered stone cladding styles, balcony shading, and compact apartment space planning.',
            cultureTitle: 'Urban Apartment Synergy',
            cultureDesc: 'Optional multi-functional dining corners and modern-traditional fusion balcony sit-outs.',
            materials: 'Deccan basalt stone accents, powder-coated balcony railings, warm laminate cabinetry, and quartz countertops.',
            landscaping: 'Compact terrace planters, bamboo privacy screens, vertical garden walls, and concrete-wood patio pavers.'
        },
        'Telangana': {
            climateTitle: 'Deccan Sun-Shading Cues',
            climateDesc: 'Deep window overhangs and pergola-shaded outdoor terraces for visual heat relief.',
            cultureTitle: 'Spacious Living Layouts',
            cultureDesc: 'Optional double-height entry foyers and expansive dining halls suited for family gatherings.',
            materials: 'Tandur limestone textures, warm beige exterior stucco, brushed brass fixtures, and polished marble floors.',
            landscaping: 'Pergola-covered seating lawns, flowering bougainvillea trellises, and textured stone boundary walls.'
        },
        'Andhra Pradesh': {
            climateTitle: 'Coastal Courtyard Styling',
            climateDesc: 'Shaded verandah profiles, cross-ventilated room openings, and sheltered terrace bays.',
            cultureTitle: 'Optional Orientation Presets',
            cultureDesc: 'Optional directional entrance placements and separate Pooja alcove presets for custom layouts.',
            materials: 'Natural slate cladding, timber ceiling battens, off-white exterior finishes, and ceramic porch tiles.',
            landscaping: 'Lush palm clusters, brick garden borders, central courtyard seating, and perimeter hedge fencing.'
        },
        'Delhi': {
            climateTitle: 'Seasonal Metro Styling',
            climateDesc: 'Multi-pane window frames, recessed facade glazing, and deep balcony overhangs.',
            cultureTitle: 'Metro Contemporary Living',
            cultureDesc: 'Minimalist modular wardrobes, bright natural-light living areas, and terrace lounge zones.',
            materials: 'Fluted wood wall panels, Italian-look marble tiles, matte charcoal aluminum mullions, and neutral textured plaster.',
            landscaping: 'Rooftop pergola decks, boxwood hedges, geometric stone pathways, and outdoor warm bollard lighting.'
        },
        'Rajasthan': {
            climateTitle: 'Arid Heritage Motifs',
            climateDesc: 'Perforated Jali privacy screens, recessed window arches, and warm sandstone tones.',
            cultureTitle: 'Courtyard Haveli Cues',
            cultureDesc: 'Optional arched entry colonnades, inward-facing sit-outs, and carved stone accents.',
            materials: 'Jodhpur sandstone-look cladding, textured lime stucco, terracotta courtyard pavers, and carved timber doors.',
            landscaping: 'Drought-tolerant agave and bougainvillea, sandstone chhatri pavilions, and gravel walkways.'
        },
        'Punjab': {
            climateTitle: 'Expansive Villa Styling',
            climateDesc: 'Wide glazed openings for winter daylight and generous front porch layouts.',
            cultureTitle: 'Grand Scale Layouts',
            cultureDesc: 'Spacious family kitchens, large formal drawing rooms, and front-lawn driveway setups.',
            materials: 'Exposed brick accents, rich walnut cabinetry, textured stone pillars, and expansive glass sliding doors.',
            landscaping: 'Expansive manicured front lawns, ornamental hedge driveways, gazebo seating, and brick pavers.'
        },
        'West Bengal': {
            climateTitle: 'Elevated Verandah Cues',
            climateDesc: 'Raised plinth proportions, shuttered window louvers, and breathable pastel exteriors.',
            cultureTitle: 'Heritage & Art Corners',
            cultureDesc: 'Optional covered balconies (baranda), library corners, and terracotta-inspired facade accents.',
            materials: 'Terracotta brick tiles, louvered timber shutters, cream lime plaster, and mosaic or marble-look floors.',
            landscaping: 'Tropical courtyard gardens, terracotta urn planters, shaded garden swings, and brick garden paths.'
        }
    };

    const defaultInteriorCards = [
        {
            title: 'Walls & Finishes',
            features: [
                'Regional textures (Stone, Marble, Timber)',
                'Exterior paint & weather-inspired color palettes',
                'Wall cladding previews (Wood, Fluted, Stone)',
                'Indian-inspired wall decals & artwork frames'
            ],
            colorClass: 'teal'
        },
        {
            title: 'Essential Furniture',
            features: [
                'Custom-fit Wardrobes & TV Units',
                'Optional Traditional & Modern Pooja Units',
                'Compact Dining & Crockery Units',
                'Multipurpose Seating (Diwan & Modular Sofas)'
            ],
            colorClass: 'orange'
        },
        {
            title: 'Decorative Touches',
            features: [
                'Curated Indian Art & Accent Frames',
                'Ambient Lighting (Chandeliers, Sconces & Warm LEDs)',
                'Traditional & Contemporary Accent Walls',
                'Rugs, Curtains & Soft Furnishings'
            ],
            colorClass: 'purple'
        }
    ];

    const defaultLandscapeCards = [
        { title: 'Courtyard Zen', desc: 'Indoor-outdoor courtyard seating with regional plant presets.', img: '/assets/interior-exterior/courtyard-zen.webp' },
        { title: 'Traditional Elements', desc: 'Optional Tulsi planters and carved stone accents.', img: '/assets/interior-exterior/traditional-elements.webp' },
        { title: 'Modern Pathways', desc: 'Stone paving, compound gates, and lawn borders.', img: ModernPathwayImg },
        { title: 'Leisure Spaces', desc: 'Garden swings, pergolas, and custom outdoor seating.', img: '/assets/interior-exterior/leisure-spaces.webp' }
    ];

    const defaultCulturePoints = [
        {
            title: 'Optional Pooja Alcoves',
            desc: 'Configure dedicated Pooja rooms or traditional mandir woodwork as optional layout inputs tailored to your family preferences.',
            colorTheme: 'teal'
        },
        {
            title: 'Optional Cultural Motifs',
            desc: 'Include carved timber accents, courtyard arches, or decorative jali screens selectively based on your architectural taste.',
            colorTheme: 'orange'
        },
        {
            title: 'Lifestyle Zoning',
            desc: 'Arrange swing sit-outs, Thinnai porches, or semi-open kitchens cleanly as flexible spatial presets inside your 3D floor plan.',
            colorTheme: 'purple'
        }
    ];

    const defaultFaqs = [
        {
            q: 'Can I design interior rooms, exterior elevations, and landscaping in the same project?',
            a: 'Yes. Interiors, building facades, and landscape surroundings share one synchronized 3D model. When you adjust a wall, gate, or window span in 3D, both interior room lighting views and exterior elevations update together.'
        },
        {
            q: 'What changes when I switch my state, and what if my state is not listed?',
            a: 'Selecting one of the 10 curated Indian states (such as Tamil Nadu, Kerala, Karnataka, Maharashtra, Telangana, Andhra Pradesh, Delhi, Rajasthan, Punjab, or West Bengal) switches the suggested material palette, roof/facade cues, and garden vegetation pack. These are curated visual presets rather than automated municipal bylaw engineering. Projects in other states or union territories can manually select from our full 10,000+ material and landscape catalog.'
        },
        {
            q: 'Are exterior material finishes and lighting shadows physically measured?',
            a: 'Our 3D engine renders PBR surface textures and directional time-of-day sun/shadow angles to help you evaluate look, contrast, and finishes visually before construction. It does not measure or certify physical paint weatherproofing, corrosion resistance, thermal comfort (BTU), or structural durability—verify product specifications with manufacturers separately.'
        },
        {
            q: 'Are cultural layouts or Vastu checks mandatory, and do they guarantee compliance?',
            a: 'No. Pooja alcoves, courtyards, and cultural motifs are optional design inputs. If you want Vastu directional checking, use Zlendo Realty’s separate AI Vastu Shastra tool; those checks provide visual layout guidance only and do not constitute legal, structural, or local building-bylaw approval.'
        },
        {
            q: 'What is included in the free trial, and what are the plan limits in India?',
            a: 'You get a 14-day free trial with full interior/exterior 3D editing, state presets, and 1 active preview project without a credit card. Production 4K render downloads, DXF/CAD exports, and multi-project access require an active paid plan in India starting at ₹499/month (see /in/plans).'
        },
        {
            q: 'Can I share visuals with family members or contractors?',
            a: 'Yes. You can export presentation snapshots or share 3D preview links with family members, architects, and site contractors to align on finishes and layouts before site work starts.'
        }
    ];

    const resolvedStates = cms?.regionalStates?.length ? cms.regionalStates.map((s: any) => s.state) : indianStates;
    const resolvedDetails = cms?.regionalStates?.length
        ? Object.fromEntries(cms.regionalStates.map((s: any) => [s.state, s]))
        : regionalDetails;

    const resolvedInteriorCards = cms?.interiorCards?.length ? cms.interiorCards : defaultInteriorCards;
    const resolvedLandscapeCards = cms?.landscapeCards?.length ? cms.landscapeCards : defaultLandscapeCards;
    const resolvedCulturePoints = cms?.culturePoints?.length ? cms.culturePoints : defaultCulturePoints;
    const resolvedFaqs = cms?.faqs?.length
        ? cms.faqs.map((f: any) => ({ q: f.question, a: f.answer }))
        : defaultFaqs;

    const faqSchema = {
        '@context': 'https://schema.org/',
        '@type': 'FAQPage',
        name: 'Zlendo Realty Interior & Exterior Design Software - Frequently Asked Questions',
        mainEntity: resolvedFaqs.map((faq: any) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a
            }
        }))
    };

    const cleanPath = isGlobal ? '/products/interiors-exteriors' : '/in/products/interiors-exteriors';
    const fullUrl = `https://zlendorealty.com${cleanPath}`;

    const softwareApplicationSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Zlendo Realty Interior & Exterior Design Software',
        applicationCategory: 'DesignApplication',
        applicationSubCategory: 'AI Interior and Exterior Design Software',
        operatingSystem: 'Web',
        url: fullUrl,
        description:
            'Unified 3D interior and exterior design software for Indian homes, architects, and builders to plan rooms, exterior elevations, curated state-inspired materials, and garden layouts.',
        image: 'https://zlendorealty.com/images/products/interiors-exteriors.webp',
        softwareVersion: '1.0',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: isGlobal ? 'USD' : 'INR',
            description: isGlobal
                ? '14-day free trial with full interior/exterior modeling and 1 active project preview (no credit card required). Paid plans with 4K renders and CAD exports start at $19/mo (see /plans).'
                : '14-day free trial with full interior/exterior modeling and 1 active project preview (no credit card required). Paid plans in India start at ₹499/mo (see /in/plans).'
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
            'Unified 3D interior and exterior modeling',
            'Exterior elevation and compound gate visualization',
            'Curated state-level material and vegetation presets',
            'PBR surface finish and texture customization',
            'Directional daylight and shadow mood preview',
            'Courtyard and landscape visualization',
            'Interactive 3D walkthrough previews',
            'Optional cultural and Pooja space layout presets'
        ]
    };

    return (
        <>
            <JsonLd schema={faqSchema} />
            <JsonLd schema={softwareApplicationSchema} />
            <InteriorsExteriorsClient
                cms={cms}
                country={country}
                resolvedStates={resolvedStates}
                resolvedDetails={resolvedDetails}
                resolvedInteriorCards={resolvedInteriorCards}
                resolvedLandscapeCards={resolvedLandscapeCards}
                resolvedCulturePoints={resolvedCulturePoints}
                resolvedFaqs={resolvedFaqs}
            />
        </>
    );
}
