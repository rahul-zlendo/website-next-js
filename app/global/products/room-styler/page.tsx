import React from 'react';
import Link from 'next/link';
import { getClient } from '@/lib/sanity/client';
import SectionRenderer from '@/components/global/SectionRenderer';
import AiWorkflowsSection from '@/components/global/sections/AiWorkflowsSection';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';
import { SIGNUP_URL } from '@/lib/config/env';
import RoomStylerGuide from '@/components/products/RoomStylerGuide';

export const metadata: Metadata = createPageMetadata({
  title: 'AI Interior Design – Restyle Any Room Instantly',
  description: 'AI interior design and AI home design in one tool. Restyle any room instantly – try styles, furniture layouts and color palettes with Zlendo Realty.',
  path: '/products/room-styler',
  ogImage: {
    url: 'https://zlendorealty.com/assets/Home-Page/ai-inspiration.webp',
    width: 1200,
    height: 675,
    alt: 'Zlendo Realty Smart Room Styler – AI Interior Design Restyling',
    type: 'image/webp',
  },
});

// Same-room multi-style visual demonstration
const RoomStyleComparisonSection = () => {
  const styles = [
    {
      name: "Scandinavian Modern",
      image: "/assets/room-styler/scandinavian.webp",
      palette: "Light oak, muted grey, soft white",
      features: "Minimalist modular sofa, natural wood coffee table, organic wool rug"
    },
    {
      name: "Contemporary Luxury",
      image: "/assets/Home-Page/living-room/scandinavian-style.webp",
      palette: "Warm ivory, charcoal, brass accents",
      features: "Velvet armchair, fluted wood wall panels, ambient brass floor lamp"
    },
    {
      name: "Curated Minimalist",
      image: "/assets/Home-Page/ai-room-inspirtion.webp",
      palette: "Monochrome, matte black, linen textures",
      features: "Low-profile sectional, recessed linear lighting, floating shelving"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="container-custom px-4 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal mb-3 block">Same Room · Three Styles</span>
          <h2 className="text-3xl md:text-5xl font-black text-zlendo-grey-dark mb-4">
            See the Same Space in Distinct Aesthetics
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Room boundaries, structural windows, and wall openings remain fixed while AI instantly restyles furniture, materials, and lighting simulation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {styles.map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-lg transition-shadow">
              <div>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-900">
                  <img
                    src={item.image}
                    alt={`${item.name} Living Room Styling`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md">
                    Style {idx + 1}
                  </div>
                </div>
                <h3 className="text-xl font-black text-zlendo-grey-dark mb-2">{item.name}</h3>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">
                  <span className="text-zlendo-teal">Palette:</span> {item.palette}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {item.features}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
                <span>Fixed footprint</span>
                <span className="text-emerald-600">Dynamic AI restyle</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Supporting design tools section
const ConnectedWorkflowsSection = () => {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="container-custom px-4 max-w-5xl mx-auto text-center">
        <span className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2 block">Complete Design Suite</span>
        <h3 className="text-2xl md:text-3xl font-black text-zlendo-grey-dark mb-4">
          Looking for Floor Plans or 3D Conversions?
        </h3>
        <p className="text-slate-600 max-w-2xl mx-auto mb-8 font-medium">
          Room Styler works seamlessly alongside our core spatial design tools. Draft complete floor plans with precision auto-dimensioning or convert blueprints in seconds.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products/floor-planner"
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            Explore AI Floor Planner &rarr;
          </Link>
          <Link
            href="/products/2d-to-3d"
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            Explore 2D to 3D Converter &rarr;
          </Link>
          <Link
            href="/products/smart-wizard"
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            Compare Layouts with Smart Wizard &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};

async function getGlobalPage(slug: string) {
  const query = `*[_type == "globalPage" && slug.current == $slug][0]`;
  return await getClient().fetch(query, { slug });
}

const GlobalRoomStylerPage = async () => {
  const slug = "products/room-styler";
  const pageData = await getGlobalPage(slug);

  // If Sanity is empty, show the premium content as fallback
  if (!pageData) {
    const fallbackSections = [
      {
        _type: 'globalProductHero',
        badge: 'Smart Room Styler · AI Interior Design',
        heading: [
          {
            _key: 'h1',
            _type: 'block',
            children: [
              {
                _key: 'c1',
                _type: 'span',
                text: "AI Interior Design. "
              },
              {
                _key: 'c2',
                _type: 'span',
                marks: ['strong'],
                text: "Restyle any room instantly."
              }
            ],
            markDefs: [],
            style: 'normal'
          }
        ],
        subheading: "Smart Room Styler is AI home design for every room: it automatically suggests furniture layouts, colors, lighting, and décor. Visualize beautiful interiors using realistic 3D design and explore endless interior ideas.",
        image: "/assets/room-styler/scandinavian.webp",
        ctaText: "Start Styling Free",
        ctaLink: SIGNUP_URL,
        ctaSubtext: "14 days, full access. No credit card.",
        secondaryCtaText: "Request Your Demo",
        secondaryCtaLink: "/business#demo-form",
        secondaryCtaSubtext: "Schedule a 1-on-1 platform tour."
      },
      {
        _type: 'globalHowItWorks',
        heading: "Intelligent Room Styling in Four Steps",
        subheading: "From 3D room model to photorealistic style visualization in seconds.",
        steps: [
          {
            number: "1",
            title: "Select Room Model or Photo",
            description: "Choose an editable 3D room model created in our Floor Planner, or upload a reference room photo. 3D room models allow complete furniture and wall editing; uploaded photos generate flat 2D style transformation renders.",
            image: "/assets/2d-to-3d/upload-floorplan.webp"
          },
          {
            number: "2",
            title: "Choose Style & Mood",
            description: "Select from curated interior styles including Scandinavian, Modern Minimalist, Industrial, or Contemporary Luxury.",
            image: "/assets/room-styler/scandinavian.webp"
          },
          {
            number: "3",
            title: "AI Composition & Lighting",
            description: "Our AI engine arranges furniture, textures, and lighting in ~15–30 seconds to match the selected style aesthetic.",
            image: "/assets/Home-Page/ai-room-inspirtion.webp"
          },
          {
            number: "4",
            title: "Finalize & Export",
            description: "In 3D models, swap and position individual catalog items. In photo mode, review and export photorealistic high-res renders or 4K views on Pro plans.",
            image: "/assets/Home-Page/living-room/scandinavian-style.webp"
          }
        ]
      },
      {
        _type: 'globalFeatureDetail',
        heading: "Instant style transfer. *Fast real-time preview.*",
        bullets: [
          "Apply Modern, Scandinavian, Minimalist, or Industrial themes with one click.",
          "Automatically updates flooring materials, wall paints, and textile finishes.",
          "Browse 1,000+ curated 3D furniture models from our 10,000+ total interior asset catalog.",
          "Visual lighting simulation lets you preview mood changes across morning, golden hour, and evening ambiences."
        ],
        statValue: "1,000+",
        statValueClassName: "text-2xl sm:text-3xl md:text-3xl font-extrabold whitespace-nowrap",
        statLabel: "3D furniture pieces available within our 10k+ total decor asset library",
        image: "/assets/Home-Page/living-room/scandinavian-style.webp",
        imageAtRight: false
      },
      {
        _type: 'globalFeatures',
        title: "Interior Design Toolkit",
        subtitle: "Everything you need to perfect a space visually and spatially.",
        features: [
          {
            title: "Style Transfer",
            description: "Apply completely different design themes with a single click, seeing changes in ~15–30 seconds.",
            icon: "Sparkles"
          },
          {
            title: "Furniture Catalog",
            description: "Browse 1,000+ true-to-scale 3D furniture models from our 10,000+ total interior asset catalog.",
            icon: "Layers"
          },
          {
            title: "Visual Lighting Simulation",
            description: "Preview how your styled space looks at sunrise, golden hour, or under artificial evening downlighting.",
            icon: "Zap"
          },
          {
            title: "Material & Texture Swapping",
            description: "Instantly change flooring, wall paints, fabrics, tiles, and woodwork textures.",
            icon: "ShieldCheck"
          }
        ]
      },
      {
        _type: 'globalFAQ',
        title: "Frequently Asked Questions",
        faqs: [
          {
            question: "What does Smart Room Styler do?",
            answer: "Smart Room Styler suggests furniture layouts, color palettes, visual lighting simulations, and decor themes to help homeowners and designers visualize interior transformations before purchasing or renovating."
          },
          {
            question: "What is the difference between uploading a photo vs. using a 3D room model?",
            answer: "When you style an existing 3D room model created in Zlendo Realty's Floor Planner, you receive a fully interactive, editable 3D environment where walls, furniture pieces, and lights can be individually moved or replaced. When you upload a 2D room photo, our AI generates photorealistic flat visual restyling concepts based on the camera view."
          },
          {
            question: "How large is the furniture and decor catalog?",
            answer: "Smart Room Styler features 1,000+ parametric 3D furniture models (sofas, beds, dining sets, cabinets) within our broader library of over 10,000 total interior assets, materials, lighting fixtures, and decorative objects."
          },
          {
            question: "How does lighting simulation work, and is it physically measured?",
            answer: "Our visual lighting simulation dynamically adjusts digital sun angles, color temperatures, and shadow casting (e.g. morning, golden hour, interior evening lights) for rapid aesthetic review. It is a visual simulation designed for spatial design and mood planning rather than an engineered photometric lux calculation."
          },
          {
            question: "What is included in the free trial, and what are the plan limits?",
            answer: "The 14-day free trial includes full room styling access, interactive WebGL 3D walkthrough previews, and 1 active project with no credit card required. Production 4K high-resolution rendering, CAD exports, and unlimited projects require an active Pro subscription ($19/mo or equivalent, viewable at /plans)."
          },
          {
            question: "Can I customize the furniture layout and materials after restyling?",
            answer: "Yes. In 3D room mode, all elements remain completely editable. You can resize items, swap textures from our material library, drag furniture, or add custom decor pieces."
          }
        ]
      },
      {
        _type: 'globalFinalCTA',
        heading: "Start styling your space *perfectly.*",
        subheading: "Visualize endless interior combinations before purchasing or renovating.",
        primaryCta: {
          text: "Start Free Trial",
          subtext: "14-day trial with full styling access. No card needed.",
          link: SIGNUP_URL
        },
        secondaryCta: {
          text: "Book a Demo",
          subtext: "See it in action.",
          link: "/business#demo-form"
        },
        frictionLine: "No credit card required  ·  14 days full access  ·  1,000+ 3D furniture pieces in 10k+ asset catalog"
      }
    ];

    const softwareApplicationSchema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Zlendo Realty Smart Room Styler",
      "applicationCategory": "DesignApplication",
      "applicationSubCategory": "AI Interior Design Software",
      "operatingSystem": "Web",
      "url": "https://zlendorealty.com/products/room-styler",
      "description": "AI-powered room styling software that helps homeowners, architects, and interior designers instantly redesign rooms with smart furniture placement, realistic materials, color themes, and immersive 3D visualizations.",
      "image": "https://zlendorealty.com/assets/Home-Page/ai-inspiration.webp",
      "softwareVersion": "1.0",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "description": "14-day free trial with full styling access and interactive 3D preview. Paid 4K export plans start at $19/mo (details on /plans)."
      },
      "creator": {
        "@type": "Organization",
        "name": "Zlendo Realty",
        "url": "https://zlendorealty.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Zlendo Realty",
        "url": "https://zlendorealty.com"
      },
      "featureList": [
        "AI-powered room styling",
        "Instant interior redesign",
        "Smart furniture arrangement",
        "Realistic material previews",
        "Color palette customization",
        "3D room visualization",
        "Interactive walkthroughs",
        "Modern and traditional style themes",
        "Drag-and-drop interior editing",
        "Photorealistic rendering"
      ]
    };

    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }} />
        <main className="min-h-screen">
          {/* Main Room Styling Showcase: Hero, Styling Steps, and Feature Details */}
          {fallbackSections.length > 0 && <SectionRenderer sections={[fallbackSections[0]]} />}
          {fallbackSections.length > 1 && <SectionRenderer sections={fallbackSections.slice(1, 4)} />}
          
          {/* Same-Room Multi-Style Demonstration */}
          <RoomStyleComparisonSection />

          <RoomStylerGuide market="global" />

          {/* Connected Spatial Workflows */}
          <ConnectedWorkflowsSection />

          {/* Enterprise and Ecosystem Overview */}
          <AiWorkflowsSection />

          {/* FAQs and Final CTA */}
          {fallbackSections.length > 4 && <SectionRenderer sections={fallbackSections.slice(4)} />}
        </main>
      </>
    );
  }

  const sections = pageData?.sections || [];

  const softwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Zlendo Realty Smart Room Styler",
    "applicationCategory": "DesignApplication",
    "applicationSubCategory": "AI Interior Design Software",
    "operatingSystem": "Web",
    "url": "https://zlendorealty.com/products/room-styler",
    "description": "AI-powered room styling software that helps homeowners, architects, and interior designers instantly redesign rooms with smart furniture placement, realistic materials, color themes, and immersive 3D visualizations.",
    "image": "https://zlendorealty.com/assets/Home-Page/ai-inspiration.webp",
    "softwareVersion": "1.0",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "description": "14-day free trial with full styling access and interactive 3D preview. Paid 4K export plans start at $19/mo (details on /plans)."
    },
    "creator": {
      "@type": "Organization",
      "name": "Zlendo Realty",
      "url": "https://zlendorealty.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Zlendo Realty",
      "url": "https://zlendorealty.com"
    },
    "featureList": [
      "AI-powered room styling",
      "Instant interior redesign",
      "Smart furniture arrangement",
      "Realistic material previews",
      "Color palette customization",
      "3D room visualization",
      "Interactive walkthroughs",
      "Modern and traditional style themes",
      "Drag-and-drop interior editing",
      "Photorealistic rendering"
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }} />
      <main className="min-h-screen">
        {sections.length > 0 && <SectionRenderer sections={[sections[0]]} />}
        {sections.length > 1 && <SectionRenderer sections={sections.slice(1, 4)} />}
        <RoomStyleComparisonSection />
        <RoomStylerGuide market="global" />
        <ConnectedWorkflowsSection />
        <AiWorkflowsSection />
        {sections.length > 4 && <SectionRenderer sections={sections.slice(4)} />}
      </main>
    </>
  );
};

export default GlobalRoomStylerPage;
