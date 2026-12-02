'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Layout,
    Sun,
    Leaf,
    ArrowRight,
    ChevronDown,
    MapPin,
    Compass,
    Layers,
    Info,
    CheckCircle2,
    Sparkles
} from 'lucide-react';
import { SIGNUP_URL } from '@/lib/constants/urls';
import JsonLd from '@/components/common/JsonLd';

interface RegionPreset {
    id: string;
    label: string;
    climateZone: string;
    materials: string;
    vegetation: string;
    architecture: string;
    sampleNote: string;
}

const REGION_PRESETS: RegionPreset[] = [
    {
        id: 'temperate',
        label: 'North America · Temperate',
        climateZone: 'Four-Season Temperate',
        materials: 'Western red cedar siding, architectural stone veneer, matte charcoal window frames, engineered oak interior flooring.',
        vegetation: 'Japanese maple, ornamental feather reed grass, boxwood hedges, permeable granite paver walkways.',
        architecture: 'Steep pitched gables for snow/rain runoff, covered front porches, and deep multi-season backyard decks.',
        sampleNote: 'Preset loads temperate timber cladding and cold-hardy foliage packs.'
    },
    {
        id: 'mediterranean',
        label: 'Mediterranean · Coastal',
        climateZone: 'Warm Coastal & Dry Summer',
        materials: 'Breathable limewash stucco, terracotta barrel roof tiles, natural travertine patio slabs, brushed bronze hardware.',
        vegetation: 'Drought-tolerant olive trees, coastal rosemary, cypress accents, gravel courtyard borders.',
        architecture: 'Arched loggias, shaded colonnades, thick masonry look, and indoor-outdoor courtyard transitions.',
        sampleNote: 'Preset shifts wall shaders to textured stucco and loads dry-summer flora.'
    },
    {
        id: 'tropical',
        label: 'South Asia · Tropical',
        climateZone: 'Tropical & Monsoon Humidity',
        materials: 'Laterite and natural granite accents, heat-reflective roof tiles, teak wood louvers, handmade oxide or ceramic tile floors.',
        vegetation: 'Areca palms, frangipani trees, bamboo privacy screens, courtyard lotus and reflection basins.',
        architecture: 'Extended monsoon overhangs, cross-ventilation courtyard openings, shaded sit-out verandas.',
        sampleNote: 'Preset surfaces shaded timber louvers and tropical monsoon foliage.'
    },
    {
        id: 'arid',
        label: 'Arid · Desert Southwest',
        climateZone: 'High-Sun Arid',
        materials: 'Sandstone cladding, earth-toned rammed stucco, perforated privacy screens (jali/brise-soleil), porcelain matte tiles.',
        vegetation: 'Agave, desert willow, decomposed granite xeriscaping, shaded boulder gardens.',
        architecture: 'Minimal west-facing glazing, recessed window reveals, pergola-shaded outdoor lounges.',
        sampleNote: 'Preset prioritizes low-water xeriscape flora and recessed shading elements.'
    }
];

const UNIFIED_PROJECT_VIEWS = [
    {
        step: '01 · Interior Living & Openings',
        title: 'Living Room & Patio Transition',
        image: '/assets/interior-exterior/hero-interiors.webp',
        alt: 'Synchronized 3D living room interior connected to outdoor terrace',
        detail: 'Same full-height sliding door span, warm oak flooring, and recessed ceiling lights synced with exterior walls.'
    },
    {
        step: '02 · Exterior Facade & Cladding',
        title: 'Front & Side Elevation Model',
        image: '/assets/interior-exterior/exterior-1.webp',
        alt: 'Modern residential exterior facade with timber cladding and stone finishes',
        detail: 'Identical structural footprint rendered externally with timber soffits, stone veneer, and evening facade lighting.'
    },
    {
        step: '03 · Courtyard & Landscape',
        title: 'Garden, Pathway & Seating',
        image: '/assets/interior-exterior/courtyard-zen.webp',
        alt: 'Coordinated residential courtyard garden with stone walkway and greenery',
        detail: 'Climate-matched greenery, stone pavers, and shaded lounge geometry anchored directly to the residence boundary.'
    }
];

const FAQS = [
    {
        question: 'Can I edit interiors, exterior elevations, and landscaping in one project?',
        answer: 'Yes. All three modes share the same 3D architectural model. When you move a wall, resize a window, or shift a patio door inside the editor, both interior room views and the exterior elevation update automatically.'
    },
    {
        question: 'How do region-aware materials and vegetation packs work?',
        answer: 'Selecting a regional preset (Temperate, Mediterranean, Tropical, or Arid) curates matching wall textures, roof styles, and exterior plant packs for faster styling. These are curated visual suggestions rather than automated building-code engineering. For locations outside our four preset zones, you can browse and combine all materials and foliage manually.'
    },
    {
        question: 'Are the sunlight shadows and material previews physically measured?',
        answer: 'Zlendo Realty uses PBR surface shaders to preview visual sheen, roughness, and textures alongside approximate time-of-day sun angles (dawn to evening) for shadow and aesthetic visualization. These previews are design communication aids—not engineered thermal comfort (BTU), HVAC heat-gain, or certified photometric lux calculations.'
    },
    {
        question: 'Are cultural preferences or Vastu checks required, and do they guarantee compliance?',
        answer: 'No. Cultural elements such as courtyards, traditional porches, or Vastu directional orientation checks are completely optional design inputs. Separate Vastu spatial zoning checks are available in our dedicated AI Vastu tool as visual guidance only and do not represent certified structural, energy, or municipal bylaw compliance.'
    },
    {
        question: 'What is included in the 14-day free trial, and what are the plan limits?',
        answer: 'The 14-day free trial includes full interior and exterior 3D editing, regional material/foliage presets, daylight mood previews, and 1 active preview project with no credit card required. High-resolution 4K render downloads, DXF/CAD exports, and unlimited active projects require a paid subscription starting at $19/month (details on /plans).'
    }
];

export default function InteriorsExteriorsPage() {
    const [selectedRegionId, setSelectedRegionId] = useState<string>(REGION_PRESETS[0].id);
    const [activeFaq, setActiveFaq] = useState<number | null>(0);

    const activeRegion = REGION_PRESETS.find((r) => r.id === selectedRegionId) || REGION_PRESETS[0];

    const softwareApplicationSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Zlendo Realty Interior & Exterior Design Software',
        applicationCategory: 'DesignApplication',
        applicationSubCategory: 'AI Interior and Exterior Design Software',
        operatingSystem: 'Web',
        url: 'https://zlendorealty.com/products/interiors-exteriors',
        description:
            'Unified 3D interior and exterior design software for homeowners, architects, and builders to coordinate room layouts, exterior facades, regional material palettes, and landscape visualizations.',
        image: 'https://zlendorealty.com/images/products/interiors-exteriors.webp',
        softwareVersion: '1.0',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            description:
                '14-day free trial with full interior/exterior modeling and 1 active project preview (no credit card required). Paid plans with 4K renders and CAD exports start at $19/mo (see /plans).'
        },
        creator: { '@type': 'Organization', name: 'Zlendo Realty', url: 'https://zlendorealty.com' },
        publisher: { '@type': 'Organization', name: 'Zlendo Realty', url: 'https://zlendorealty.com' },
        featureList: [
            'Unified 3D interior and exterior modeling',
            'Exterior facade and elevation styling',
            'Curated regional material and vegetation presets',
            'PBR material texture library',
            'Directional daylight and shadow mood preview',
            'Landscape and hardscape visualization',
            'Interactive virtual walkthroughs',
            'Optional cultural and Vastu design inputs'
        ]
    };

    const faqSchema = {
        '@context': 'https://schema.org/',
        '@type': 'FAQPage',
        name: 'Interior & Exterior Design Software - Frequently Asked Questions',
        mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
            }
        }))
    };

    return (
        <div className="min-h-screen bg-white text-[#222222] font-nunito selection:bg-zlendo-teal/20 selection:text-zlendo-teal">
            <JsonLd schema={softwareApplicationSchema} />
            <JsonLd schema={faqSchema} />

            <main>
                {/* HERO SECTION */}
                <section className="relative min-h-[85vh] flex items-center pt-20 pb-16 overflow-hidden bg-[#FAFAFC]">
                    <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-zlendo-teal/5 rounded-full blur-[100px] pointer-events-none" />

                    <div className="container-custom px-4 relative z-20">
                        <div className="grid lg:grid-cols-2 gap-14 items-center">
                            <div className="max-w-xl space-y-6">
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-black/5 bg-white shadow-sm"
                                >
                                    <Sparkles className="w-4 h-4 text-[#00bf9a]" />
                                    <span className="text-xs font-bold tracking-widest text-[#00bf9a] uppercase">
                                        Master the Inside &amp; Out
                                    </span>
                                </motion.div>

                                <motion.h1
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-[40px] md:text-[54px] lg:text-[66px] tracking-tight font-black leading-[1.06] text-[#111111]"
                                >
                                    Interior &amp; Exterior <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-zlendo-teal to-blue-500">
                                        Design Software.
                                    </span>
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-lg md:text-xl text-[#555555] font-medium leading-relaxed"
                                >
                                    Master the inside and out in one connected 3D environment. Coordinate interior rooms, architectural elevations, curated regional materials, and outdoor landscapes without switching tools.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="space-y-3"
                                >
                                    <div className="flex flex-wrap items-center gap-4">
                                        <a
                                            href={SIGNUP_URL}
                                            className="inline-flex items-center justify-center px-8 py-4 bg-[#111111] text-white rounded-xl font-bold text-lg hover:bg-[#333333] transition-all gap-3 group shadow-[0_10px_30px_rgba(0,0,0,0.1)]"
                                        >
                                            Start 14-Day Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </a>
                                        <Link
                                            href="/plans"
                                            className="inline-flex items-center justify-center px-6 py-4 bg-white text-[#111111] border border-black/10 rounded-xl font-bold text-base hover:bg-slate-50 transition-colors"
                                        >
                                            View Plans &amp; Limits
                                        </Link>
                                    </div>
                                    <p className="text-xs font-bold text-slate-500">
                                        14-day free trial · 1 active project preview · No credit card required. Paid 4K/CAD plans from $19/mo.
                                    </p>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-black/[0.04] aspect-[4/3] bg-white p-2"
                            >
                                <img
                                    src="/images/products/interiors-exteriors.webp"
                                    className="w-full h-full object-cover rounded-[2rem]"
                                    alt="Unified 3D residential interior and exterior architectural visualization"
                                />
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* COMPLETE PROPERTY VISUALIZATION */}
                <section className="py-20 bg-white border-t border-black/5">
                    <div className="container-custom px-4 text-center max-w-3xl mx-auto mb-14">
                        <h2 className="text-3xl md:text-5xl font-black mb-4 text-[#111111]">Complete property visualization</h2>
                        <p className="text-lg text-[#666] font-medium">
                            Edit walls, window placements, finishes, and outdoor surroundings inside a single synchronized 3D workspace.
                        </p>
                    </div>
                    <div className="container-custom px-4 grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Sun,
                                title: 'Dynamic Facades',
                                desc: 'Style architectural elevations with exterior cladding, roof overhangs, window mullions, and directional daylight shadow previews.'
                            },
                            {
                                icon: Layout,
                                title: 'Cohesive Interiors',
                                desc: 'Connect exterior structural openings seamlessly to interior rooms so natural light paths and patio sightlines match.'
                            },
                            {
                                icon: Leaf,
                                title: 'Landscaping Mode',
                                desc: 'Place climate-matched vegetation packs, stone walkways, pools, and boundary walls around the exact building footprint.'
                            }
                        ].map((f, i) => (
                            <div key={i} className="bg-white border border-black/[0.05] p-9 rounded-[2rem] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] transition-all duration-300">
                                <div className="w-14 h-14 rounded-2xl bg-zlendo-teal/10 flex items-center justify-center mb-6">
                                    <f.icon className="w-7 h-7 text-zlendo-teal" />
                                </div>
                                <h3 className="text-2xl font-black mb-3 text-[#111]">{f.title}</h3>
                                <p className="text-[#666] font-medium leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* COORDINATED INTERIOR-TO-EXTERIOR WORKFLOW EXAMPLE (P09-07) */}
                <section className="py-20 bg-slate-50 border-t border-black/5">
                    <div className="container-custom px-4 max-w-6xl mx-auto">
                        <div className="text-center max-w-3xl mx-auto mb-14">
                            <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal mb-3 block">
                                Unified Project Example · Shared 3D Model
                            </span>
                            <h2 className="text-3xl md:text-5xl font-black text-[#111] mb-4">
                                One Residence. Coordinated Inside &amp; Out.
                            </h2>
                            <p className="text-lg text-slate-600 font-medium">
                                Review how a single residential model transitions smoothly from interior living spaces to exterior cladding and surrounding garden hardscaping while preserving editable walls and window bays.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {UNIFIED_PROJECT_VIEWS.map((view, idx) => (
                                <div key={idx} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
                                    <div>
                                        <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-slate-100">
                                            <img
                                                src={view.image}
                                                alt={view.alt}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                        <span className="text-[11px] font-black uppercase tracking-wider text-zlendo-teal block mb-1.5">
                                            {view.step}
                                        </span>
                                        <h3 className="text-xl font-black text-[#111] mb-2">{view.title}</h3>
                                        <p className="text-sm text-slate-600 font-medium leading-relaxed">
                                            {view.detail}
                                        </p>
                                    </div>
                                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400">
                                        <span>Shared 3D footprint</span>
                                        <span className="text-emerald-600">Editable layers</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* INTERACTIVE REGION-AWARE PRESETS (P09-03) */}
                <section className="py-20 px-4 bg-[#111827] text-white">
                    <div className="container-custom max-w-6xl mx-auto">
                        <div className="grid lg:grid-cols-12 gap-12 items-start">
                            <div className="lg:col-span-5 space-y-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zlendo-teal/15 text-zlendo-teal font-bold text-xs uppercase tracking-wider">
                                    <MapPin className="w-4 h-4" /> Curated Regional Presets
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black leading-tight">
                                    See What Changes When You Switch Region
                                </h2>
                                <p className="text-slate-300 font-medium leading-relaxed">
                                    Select a climate profile below to preview the exact material palettes, architectural cues, and vegetation packs curated for that zone.
                                </p>

                                <div className="space-y-2.5" role="tablist" aria-label="Regional design presets">
                                    {REGION_PRESETS.map((preset) => {
                                        const isSelected = preset.id === activeRegion.id;
                                        return (
                                            <button
                                                key={preset.id}
                                                type="button"
                                                role="tab"
                                                aria-selected={isSelected}
                                                onClick={() => setSelectedRegionId(preset.id)}
                                                className={`w-full text-left px-5 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-between border focus:outline-none focus-visible:ring-2 focus-visible:ring-zlendo-teal ${
                                                    isSelected
                                                        ? 'bg-zlendo-teal text-white border-zlendo-teal shadow-lg shadow-zlendo-teal/20'
                                                        : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                                                }`}
                                            >
                                                <span>{preset.label}</span>
                                                <span className={`text-[11px] uppercase tracking-wider ${isSelected ? 'text-white/90' : 'text-slate-400'}`}>
                                                    {preset.climateZone}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="lg:col-span-7 space-y-6">
                                <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 space-y-6">
                                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                                        <div>
                                            <span className="text-xs font-bold uppercase tracking-widest text-zlendo-teal">Active Preset</span>
                                            <h3 className="text-2xl font-black text-white mt-0.5">{activeRegion.label}</h3>
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-slate-200">
                                            {activeRegion.climateZone}
                                        </span>
                                    </div>

                                    <div className="grid sm:grid-cols-1 gap-4">
                                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                                            <div className="text-xs font-black uppercase tracking-wider text-zlendo-teal mb-1">1. Curated Material Palette</div>
                                            <p className="text-sm text-slate-300 font-medium leading-relaxed">{activeRegion.materials}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                                            <div className="text-xs font-black uppercase tracking-wider text-emerald-400 mb-1">2. Vegetation &amp; Hardscape Pack</div>
                                            <p className="text-sm text-slate-300 font-medium leading-relaxed">{activeRegion.vegetation}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                                            <div className="text-xs font-black uppercase tracking-wider text-sky-400 mb-1">3. Architectural Envelope Cues</div>
                                            <p className="text-sm text-slate-300 font-medium leading-relaxed">{activeRegion.architecture}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/20 text-xs text-amber-100 leading-relaxed">
                                        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="text-white">Curated Presets vs. Automated Code Adaptation:</strong> {activeRegion.sampleNote} Presets act as curated aesthetic starting points—not automated municipal zoning, structural, or climate-engineering calculations. Projects outside these 4 preset zones can manually select from our full material and plant library.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* MATERIAL LIBRARY, LIGHTING PREVIEW & CULTURAL INPUTS (P09-04 & P09-09) */}
                <section className="py-20 px-4 bg-white border-t border-black/5">
                    <div className="container-custom max-w-6xl mx-auto">
                        <div className="text-center mb-16 max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-black text-[#111] mb-4 tracking-tight">
                                Visual Lighting Previews &amp; <span className="text-zlendo-teal">PBR Material Finishes</span>
                            </h2>
                            <p className="text-lg text-[#666] font-medium leading-relaxed">
                                Preview surface finishes, directional exterior shadows, and optional cultural preferences before committing to drawings or material orders.
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-14 items-start">
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <h3 className="text-2xl font-black text-[#111]">PBR Surface Finish Simulation</h3>
                                    <p className="text-[#666] leading-relaxed font-medium">
                                        Apply 4K-ready preview textures across natural stone, terracotta, timber decking, engineered wood, and interior marbles. Physically Based Rendering (PBR) shaders digitally approximate gloss, matte roughness, and reflectivity for visual presentation. <em>Always verify physical samples, slip resistance, and manufacturer datasheets before procurement.</em>
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-2xl font-black text-[#111]">Directional Daylight &amp; Time-of-Day Preview</h3>
                                    <p className="text-[#666] leading-relaxed font-medium">
                                        Adjust time-of-day sliders and approximate solar azimuth angles (sunrise, midday, golden hour, and evening lighting) to visually inspect facade contrast, overhang shading, and interior daylight aesthetics. <em>Preview limitation: this visualizes light and shadow mood—it does not perform engineered BTU thermal-comfort, HVAC load, or certified lux calculations.</em>
                                    </p>
                                </div>

                                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                                    <div className="flex items-center gap-2 font-black text-[#111]">
                                        <Compass className="w-5 h-5 text-zlendo-teal" />
                                        <span>Optional Cultural &amp; Vastu Preferences</span>
                                    </div>
                                    <p className="text-sm text-slate-600 font-medium leading-relaxed">
                                        Traditional courtyards, covered entryways, and directional layout preferences are completely optional design inputs. If you follow Vastu Shastra principles, Zlendo Realty provides a separate <Link href="/products/vastu" className="text-zlendo-teal font-bold underline hover:text-[#111]">AI Vastu Shastra Tool</Link> to inspect room orientation visually. Directional checks serve as layout aids only and do not constitute certified structural or local building-code approval.
                                    </p>
                                </div>
                            </div>

                            <div className="bg-[#FAFAFC] p-8 md:p-10 rounded-[2.5rem] border border-black/5 shadow-lg space-y-8">
                                <h4 className="font-black text-2xl text-[#111] border-b border-black/5 pb-5">
                                    Preview Engine Capabilities &amp; Limits
                                </h4>
                                <ul className="space-y-6">
                                    <li className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-zlendo-teal/10 flex items-center justify-center shrink-0">
                                            <Sun className="w-5 h-5 text-zlendo-teal" />
                                        </div>
                                        <div>
                                            <div className="font-black text-[#111] text-lg">Directional Sun &amp; Shadow Angles</div>
                                            <div className="text-sm text-[#666] font-medium">
                                                Interactive morning-to-evening sun path preview for visual shadow and overhang planning.
                                            </div>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                                            <Layers className="w-5 h-5 text-blue-500" />
                                        </div>
                                        <div>
                                            <div className="font-black text-[#111] text-lg">PBR Material Shaders</div>
                                            <div className="text-sm text-[#666] font-medium">
                                                Digital roughness, specular shine, and bump mapping across 10,000+ interior and exterior assets.
                                            </div>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                                        </div>
                                        <div>
                                            <div className="font-black text-[#111] text-lg">Clear Plan Entitlements</div>
                                            <div className="text-sm text-[#666] font-medium">
                                                14-day free trial includes full editing &amp; 1 active preview project. Paid plans ($19/mo+) unlock 4K export &amp; CAD DXF downloads.
                                            </div>
                                        </div>
                                    </li>
                                </ul>

                                <div className="pt-4 border-t border-black/5 flex flex-wrap gap-3">
                                    <Link href="/products/floor-planner" className="text-xs font-bold px-3.5 py-2 rounded-lg bg-white border border-black/10 text-slate-700 hover:border-zlendo-teal">
                                        AI Floor Planner &rarr;
                                    </Link>
                                    <Link href="/products/room-styler" className="text-xs font-bold px-3.5 py-2 rounded-lg bg-white border border-black/10 text-slate-700 hover:border-zlendo-teal">
                                        Smart Room Styler &rarr;
                                    </Link>
                                    <Link href="/plans" className="text-xs font-bold px-3.5 py-2 rounded-lg bg-zlendo-teal/10 text-zlendo-teal hover:bg-zlendo-teal/20">
                                        Compare Pricing Tiers &rarr;
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQs (P09-08: Accessible & synchronized with FAQPage JSON-LD) */}
                <section className="py-20 border-t border-black/5 bg-[#FAFAFC]">
                    <div className="container-custom px-6 max-w-4xl mx-auto">
                        <h2 className="text-3xl lg:text-4xl font-black text-center mb-12 text-[#111]">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-4">
                            {FAQS.map((faq, i) => {
                                const isOpen = activeFaq === i;
                                return (
                                    <div
                                        key={i}
                                        className="border border-black/[0.06] rounded-2xl overflow-hidden bg-white transition-colors"
                                    >
                                        <button
                                            type="button"
                                            id={`ie-faq-btn-${i}`}
                                            aria-expanded={isOpen}
                                            aria-controls={`ie-faq-panel-${i}`}
                                            onClick={() => setActiveFaq(isOpen ? null : i)}
                                            className="w-full px-6 md:px-8 py-6 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-zlendo-teal"
                                        >
                                            <span className="text-lg md:text-xl font-bold text-[#111]">{faq.question}</span>
                                            <ChevronDown
                                                className={`w-5 h-5 text-[#666] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-zlendo-teal' : ''}`}
                                                aria-hidden="true"
                                            />
                                        </button>
                                        <div
                                            id={`ie-faq-panel-${i}`}
                                            role="region"
                                            aria-labelledby={`ie-faq-btn-${i}`}
                                            hidden={!isOpen}
                                        >
                                            <p className="px-6 md:px-8 pb-7 text-[#555] font-medium leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
