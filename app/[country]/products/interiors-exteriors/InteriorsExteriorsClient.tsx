'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Home,
    TreePine,
    MapPin,
    Users,
    ChevronRight,
    ChevronDown,
    CheckCircle2,
    Sparkles,
    Layers,
    History,
    Heart,
    Box,
    Info,
    Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SIGNUP_URL } from '@/lib/constants/urls';
import { urlFor } from '@/lib/sanity/image';

interface InteriorsExteriorsClientProps {
    cms: any;
    country?: string;
    resolvedStates: string[];
    resolvedDetails: Record<string, any>;
    resolvedInteriorCards: any[];
    resolvedLandscapeCards: any[];
    resolvedCulturePoints: any[];
    resolvedFaqs: any[];
}

export default function InteriorsExteriorsClient({
    cms,
    country = 'in',
    resolvedStates,
    resolvedDetails,
    resolvedInteriorCards,
    resolvedLandscapeCards,
    resolvedCulturePoints,
    resolvedFaqs
}: InteriorsExteriorsClientProps) {
    const [selectedState, setSelectedState] = useState(resolvedStates[0] || 'Tamil Nadu');
    const [activeFaq, setActiveFaq] = useState<number | null>(0);

    const isGlobal = country === 'global';
    const basePath = isGlobal ? '' : `/${country}`;
    const plansPath = `${basePath}/plans`;
    const vastuPath = `${basePath}/products/vastu`;

    const details = resolvedDetails[selectedState] || {
        climateTitle: 'Regional Climate Cues',
        climateDesc: 'Curated layout and roof profile suggestions tailored for this region.',
        cultureTitle: 'Cultural Presets',
        cultureDesc: 'Optional room and entry layout cues inspired by local residential architecture.',
        materials: 'Natural stone cladding, timber joinery accents, and exterior finish palettes.',
        landscaping: 'Regional courtyard foliage, stone walkways, and perimeter planter layouts.'
    };

    return (
        <div className="bg-white font-nunito selection:bg-zlendo-teal/10 selection:text-zlendo-teal">
            <main className="pt-8 md:pt-12">

                {/* 1. HERO SECTION */}
                <section className="container-custom px-4 mb-12 md:mb-16">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                className="space-y-7"
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/5 shadow-sm mb-4"
                                >
                                    <Sparkles className="w-4 h-4 text-zlendo-teal animate-pulse" />
                                    <span className="text-xs font-black uppercase tracking-widest text-zlendo-grey-dark">{cms?.heroBadge || 'Region-Aware 3D Design Platform'}</span>
                                </motion.div>

                                <h1 className="text-[28px] md:text-[42px] lg:text-[52px] font-black text-zlendo-grey-dark leading-[1.1]">
                                    {cms?.heroTitle || 'Interior & Exterior Design Software'}{' '}
                                    <span className="text-zlendo-teal">{cms?.heroTitleHighlight || 'for Indian Homes.'}</span>
                                    {cms?.heroTitleAfter ? (
                                        <>
                                            <br />
                                            {cms.heroTitleAfter}
                                        </>
                                    ) : null}
                                </h1>

                                <p className="text-xl text-zlendo-grey-medium font-medium leading-relaxed max-w-xl">
                                    {cms?.heroDesc || 'Indian Homes. Indian Lifestyles — designed in one unified 3D environment. Coordinate room interiors, exterior elevations, and curated state-level material presets tailored to your preferences.'}
                                </p>

                                <div className="space-y-3">
                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <a
                                            href={SIGNUP_URL}
                                            className="px-8 py-4 bg-zlendo-teal text-white rounded-xl font-black text-lg shadow-xl shadow-zlendo-teal/20 hover:scale-105 transition-all flex items-center justify-center gap-2 text-center"
                                        >
                                            {cms?.heroPrimaryCtaLabel || 'Start 14-Day Free Trial'} <ChevronRight className="w-5 h-5" />
                                        </a>
                                        <Link
                                            href={plansPath}
                                            className="px-8 py-4 bg-white text-zlendo-grey-dark border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all text-center"
                                        >
                                            {cms?.heroSecondaryCtaLabel || 'View Plans & Limits'}
                                        </Link>
                                    </div>
                                    <p className="text-xs font-bold text-slate-500">
                                        {isGlobal
                                            ? '14-day free trial · 1 active project preview · No credit card required. Paid plans from $19/mo.'
                                            : '14-day free trial · 1 active project preview · No credit card required. Paid India plans start at ₹499/mo.'}
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative"
                            >
                                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] md:aspect-square">
                                    <img
                                        src={urlFor(cms?.heroImage).url() || "/assets/interior-exterior/hero-interiors.webp"}
                                        alt={cms?.heroImage?.alt || "Modern Indian Residence Interior & Outdoor Transition"}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8">
                                        <div className="flex items-center gap-3 text-white mb-2">
                                            <MapPin className="w-5 h-5 text-zlendo-orange" />
                                            <span className="font-bold">{cms?.heroImage?.caption || 'Kerala-Inspired Courtyard Villa'}</span>
                                        </div>
                                        <p className="text-white/80 text-sm font-medium">{cms?.heroImage?.subcaption || 'Curated regional textures paired with pitched monsoon roof styling.'}</p>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 hidden md:block max-w-[260px]">
                                    <div className="flex gap-4 items-center mb-3">
                                        <div className="w-10 h-10 rounded-full bg-zlendo-teal/10 flex items-center justify-center text-zlendo-teal">
                                            <Heart className="w-5 h-5" />
                                        </div>
                                        <div className="font-black text-zlendo-grey-dark">Optional Cultural Inputs</div>
                                    </div>
                                    <p className="text-xs text-zlendo-grey-medium font-medium leading-relaxed">
                                        Add optional Pooja alcoves and traditional courtyard presets tailored to your layout preferences.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 2. INTERIOR DESIGN CAPABILITIES */}
                <section className="py-16 bg-slate-50 relative overflow-hidden">
                    <div className="container-custom px-4 relative z-10">
                        <div className="max-w-3xl mb-12">
                            <h2 className="text-3xl md:text-5xl font-black text-zlendo-grey-dark mb-6 ">
                                {cms?.interiorTitle || 'Built for the Way '}
                                <span className="text-zlendo-teal">{cms?.interiorTitleHighlight || 'Indians Live'}</span>
                            </h2>
                            <p className="text-xl text-zlendo-grey-medium font-medium leading-relaxed opacity-80">
                                {cms?.interiorDesc || 'Thousands of design elements that reflect real Indian usage patterns—not just showroom designs. From clever storage to traditional motifs.'}
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {resolvedInteriorCards.map((card, i) => (
                                <div key={i} className={`bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group ${i === 1 ? 'lg:translate-y-8' : i === 2 ? 'lg:translate-y-16' : ''}`}>
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${card.colorClass === 'orange' ? 'bg-zlendo-orange/10' : card.colorClass === 'purple' ? 'bg-purple-100' : 'bg-zlendo-teal/10'}`}>
                                        {i === 0 ? <Layers className={`w-7 h-7 text-zlendo-teal`} /> : i === 1 ? <Box className="w-7 h-7 text-zlendo-orange" /> : <Sparkles className="w-7 h-7 text-purple-600" />}
                                    </div>
                                    <h3 className="text-2xl font-black text-zlendo-grey-dark mb-6">{card.title}</h3>
                                    <ul className="space-y-4">
                                        {card.features.map((item: string, j: number) => (
                                            <li key={j} className="flex gap-3 text-zlendo-grey-medium font-medium text-sm">
                                                <CheckCircle2 className={`w-5 h-5 shrink-0 ${card.colorClass === 'orange' ? 'text-zlendo-orange' : card.colorClass === 'purple' ? 'text-purple-500' : 'text-zlendo-teal'}`} />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 3. EXTERIOR DESIGN */}
                <section className="py-20 px-4 container-custom">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="order-2 lg:order-1">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg border-2 border-white">
                                        <img src={urlFor(cms?.exteriorImages?.[0]).url() || "/assets/interior-exterior/exterior-1.webp"} alt="Exterior" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="rounded-3xl overflow-hidden aspect-square shadow-lg border-2 border-white">
                                        <img src={urlFor(cms?.exteriorImages?.[1]).url() || "/assets/interior-exterior/exterior-2.webp"} alt="Exterior Details" className="w-full h-full object-cover" />
                                    </div>
                                </div>
                                <div className="space-y-4 pt-12">
                                    <div className="rounded-3xl overflow-hidden aspect-square shadow-lg border-2 border-white">
                                        <img src={urlFor(cms?.exteriorImages?.[2]).url() || "/assets/interior-exterior/exterior-3.webp"} alt="Modern Gate" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="rounded-3xl overflow-hidden aspect-[4/3] shadow-lg border-2 border-white">
                                        <img src={urlFor(cms?.exteriorImages?.[3]).url() || "/assets/interior-exterior/exterior-4.webp"} alt="Compound Wall" className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="order-1 lg:order-2 space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zlendo-orange/10 text-zlendo-orange font-bold text-xs uppercase">
                                <Home className="w-4 h-4" />
                                <span>{cms?.exteriorBadge || 'Functional Aesthetics'}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-zlendo-grey-dark leading-tight">
                                {cms?.exteriorTitle || 'Exterior Elevation'} <br />
                                <span className="text-zlendo-orange">{cms?.exteriorTitleHighlight || 'That Impresses.'}</span>
                            </h2>
                            <p className="text-xl text-zlendo-grey-medium font-medium leading-relaxed">
                                {cms?.exteriorDesc || 'From compound walls that secure your sanctuary to modern gates and region-inspired elevation cladding. Preview finishes for durability and appearance before site execution.'}
                            </p>

                            <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                                {cms?.exteriorGrid?.map((item: any, i: number) => (
                                    <div key={i}>
                                        <h4 className="font-black text-zlendo-grey-dark">{item.title}</h4>
                                        <p className="text-xs text-zlendo-grey-medium font-bold opacity-60 uppercase tracking-wider">{item.desc}</p>
                                    </div>
                                )) || [
                                    { title: 'Gates & Entry', desc: 'Sliding, Swing, Traditional' },
                                    { title: 'Cladding', desc: 'Stone, Tile, Wood finish' },
                                    { title: 'Railings', desc: 'Glass, MS, Stainless Steel' },
                                    { title: 'Outdoor Lite', desc: 'Wall & Garden fixtures' },
                                    { title: 'Roofing', desc: 'Pergolas & Sunshades' },
                                    { title: 'Signage', desc: 'Designer Name Boards' }
                                ].map((item, i) => (
                                    <div key={i}>
                                        <h4 className="font-black text-zlendo-grey-dark">{item.title}</h4>
                                        <p className="text-xs text-zlendo-grey-medium font-bold opacity-60 uppercase tracking-wider">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3.5. COORDINATED INDIAN PROPERTY WORKFLOW EXAMPLE (P10-07) */}
                <section className="py-16 bg-slate-50 border-y border-slate-200/70">
                    <div className="container-custom px-4 max-w-6xl mx-auto">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal mb-2 block">
                                Unified 3BHK Residence · Same Footprint, Three Views
                            </span>
                            <h2 className="text-3xl md:text-4xl font-black text-zlendo-grey-dark mb-4">
                                One Home Project. Synchronized Inside &amp; Out.
                            </h2>
                            <p className="text-base md:text-lg text-zlendo-grey-medium font-medium">
                                See how one editable 3BHK residence model connects interior living spaces, compound elevations, and courtyard landscaping—wall or opening edits stay synced across every view.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                {
                                    step: '01 · Interior Living & Pooja Flow',
                                    title: 'Living Room & Terrace Opening',
                                    img: '/assets/interior-exterior/hero-interiors.webp',
                                    alt: 'Indian 3BHK living room interior opening out toward terrace',
                                    desc: 'Full-height sliding glass doors, warm timber trim, and recessed interior downlights synced to the exterior structure.'
                                },
                                {
                                    step: '02 · Exterior Elevation & Gate',
                                    title: 'Front Facade & Compound Entry',
                                    img: '/assets/interior-exterior/exterior-1.webp',
                                    alt: 'Coordinated modern residential facade and exterior cladding elevation',
                                    desc: 'Identical floor plan geometry rendered outdoors with stone cladding, shaded balcony eaves, and exterior fixtures.'
                                },
                                {
                                    step: '03 · Courtyard & Garden Path',
                                    title: 'Courtyard Seating & Landscaping',
                                    img: '/assets/interior-exterior/courtyard-zen.webp',
                                    alt: 'Coordinated residential courtyard garden with stone path and planters',
                                    desc: 'Climate-matched greenery, stone pavers, and outdoor seating positioned directly around the same residential boundary.'
                                }
                            ].map((view, idx) => (
                                <div key={idx} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
                                    <div>
                                        <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100">
                                            <img
                                                src={view.img}
                                                alt={view.alt}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                        <span className="text-[11px] font-black uppercase tracking-wider text-zlendo-teal block mb-1">
                                            {view.step}
                                        </span>
                                        <h3 className="text-lg font-black text-zlendo-grey-dark mb-1.5">{view.title}</h3>
                                        <p className="text-sm text-zlendo-grey-medium font-medium leading-relaxed">
                                            {view.desc}
                                        </p>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-400">
                                        <span>Shared 3D footprint</span>
                                        <span className="text-emerald-600">Editable layers</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4. LANDSCAPING DESIGN */}
                <section className="py-16 bg-emerald-50 relative overflow-hidden">
                    <div className="container-custom px-4 relative z-10">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 font-bold text-xs uppercase mb-6">
                                <TreePine className="w-4 h-4" />
                                <span>{cms?.landscapeBadge || 'Garden & Outdoor'}</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black text-zlendo-grey-dark mb-6">
                                {cms?.landscapeTitle || 'Living with '}
                                <span className="text-emerald-600">{cms?.landscapeTitleHighlight || 'Nature.'}</span>
                            </h2>
                            <p className="text-xl text-zlendo-grey-medium font-medium leading-relaxed">
                                {cms?.landscapeDesc || 'Landscaping designed for Indian rituals, daily living, and tropical climates. From Tulsi maadams to serene courtyard gardens.'}
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {resolvedLandscapeCards.map((feature, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -10 }}
                                    className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-emerald-100"
                                >
                                    <div className="h-48 overflow-hidden">
                                        <img src={urlFor(feature.image).url() || feature.img} alt={feature.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                                    </div>
                                    <div className="p-8">
                                        <h3 className="text-xl font-black text-zlendo-grey-dark mb-2">{feature.title}</h3>
                                        <p className="text-sm text-zlendo-grey-medium font-medium leading-relaxed opacity-70">{feature.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 5. STATE-BASED CUSTOMIZATION */}
                <section className="py-20 px-4">
                    <div className="container-custom">
                        <div className="bg-zlendo-grey-dark rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden">
                            {/* Decorative Background */}
                            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-zlendo-teal/10 to-transparent pointer-events-none" />

                            <div className="grid lg:grid-cols-12 gap-12 items-start relative z-10">
                                <div className="lg:col-span-5 space-y-6">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zlendo-teal/20 text-zlendo-teal font-bold text-xs uppercase">
                                        <MapPin className="w-4 h-4" />
                                        <span>{cms?.regionalBadge || 'Curated Regional Presets'}</span>
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-black leading-tight font-nunito">
                                        {cms?.regionalTitle || 'See What Changes'} <br />
                                        <span className="text-zlendo-teal">{cms?.regionalTitleHighlight || 'By State Preset.'}</span>
                                    </h2>
                                    <p className="text-lg text-slate-300 font-medium leading-relaxed">
                                        {cms?.regionalDesc || 'Select one of 10 curated Indian states below to inspect how suggested facade cues, regional finishes, and courtyard plant packs update for your design preview.'}
                                    </p>

                                    <div className="space-y-3">
                                        <label htmlFor="state-preset-select" className="text-xs font-black uppercase tracking-widest text-white/50 block">
                                            Select Your State Preset ({resolvedStates.length} Supported)
                                        </label>
                                        <div className="relative group">
                                            <select
                                                id="state-preset-select"
                                                value={selectedState}
                                                onChange={(e) => setSelectedState(e.target.value)}
                                                className="w-full bg-white/10 border border-white/15 rounded-2xl px-6 py-4 text-lg font-bold appearance-none hover:bg-white/15 transition-colors cursor-pointer outline-none focus:border-zlendo-teal"
                                            >
                                                {resolvedStates.map(state => (
                                                    <option key={state} value={state} className="bg-zlendo-grey-dark text-white">{state}</option>
                                                ))}
                                            </select>
                                            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-zlendo-teal">
                                                <ChevronRight className="w-6 h-6 rotate-90" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/20 text-xs text-amber-100 leading-relaxed">
                                        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                                        <div>
                                            <strong className="text-white">Curated Presets vs. Automated Adaptation:</strong> Switching a state updates suggested material palettes, roof profiles, and vegetation packs—it does not perform automated municipal bylaw or structural code verification. Projects outside these {resolvedStates.length} curated states can manually select from our full 10,000+ material and landscape library.
                                        </div>
                                    </div>
                                </div>

                                <div className="lg:col-span-7 space-y-4">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={selectedState}
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            transition={{ duration: 0.2 }}
                                            className="grid sm:grid-cols-2 gap-4"
                                        >
                                            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                                                <span className="text-[11px] font-black uppercase tracking-wider text-zlendo-teal block mb-1.5">
                                                    Architecture &amp; Roof Cues
                                                </span>
                                                <h4 className="font-black text-white text-lg mb-2">{details.climateTitle}</h4>
                                                <p className="text-sm text-slate-300 font-medium leading-relaxed">{details.climateDesc}</p>
                                            </div>
                                            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                                                <span className="text-[11px] font-black uppercase tracking-wider text-zlendo-orange block mb-1.5">
                                                    Optional Spatial Tradition
                                                </span>
                                                <h4 className="font-black text-white text-lg mb-2">{details.cultureTitle}</h4>
                                                <p className="text-sm text-slate-300 font-medium leading-relaxed">{details.cultureDesc}</p>
                                            </div>
                                            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                                                <span className="text-[11px] font-black uppercase tracking-wider text-sky-400 block mb-1.5">
                                                    Suggested Material Palette ({selectedState})
                                                </span>
                                                <p className="text-sm text-slate-300 font-medium leading-relaxed">
                                                    {details.materials || 'Regional stone cladding, timber joinery trims, and weather-inspired exterior color schemes.'}
                                                </p>
                                            </div>
                                            <div className="bg-white/5 rounded-3xl p-6 border border-white/10">
                                                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 block mb-1.5">
                                                    Courtyard &amp; Flora Pack ({selectedState})
                                                </span>
                                                <p className="text-sm text-slate-300 font-medium leading-relaxed">
                                                    {details.landscaping || 'Regional greenery, stone pathways, and shaded courtyard sit-out options.'}
                                                </p>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>

                                    <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs text-slate-300 leading-relaxed">
                                        <strong className="text-white">Preview Limitations:</strong> Material finishes, PBR surface reflections, and time-of-day solar shadows are digital visualization aids for aesthetic review—not certified manufacturer weatherproofing tests, corrosion guarantees, or engineered thermal comfort (BTU) calculations. Always confirm physical specs with material suppliers.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5.5. DESIGN LIBRARY */}
                <section className="py-20 bg-slate-50 relative overflow-hidden">
                    <div className="container-custom px-4 relative z-10">
                        <div className="max-w-4xl mx-auto text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zlendo-teal/10 text-zlendo-teal font-bold text-xs uppercase mb-6">
                                <Box className="w-4 h-4" />
                                <span>3D Design Library</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-zlendo-grey-dark mb-6 leading-tight">
                                Instant Interiors. <br />
                                <span className="text-zlendo-teal">Drag. Drop. Done.</span>
                            </h2>
                            <p className="text-xl text-zlendo-grey-medium font-medium leading-relaxed max-w-2xl mx-auto">
                                Skip manual 3D modeling. Browse 1,000+ true-to-scale furniture models within our 10,000+ total decor and material catalog to style spaces visually in minutes.
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
                            {/* Feature 1 */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center">
                                <div className="w-16 h-16 mx-auto bg-zlendo-teal/10 rounded-2xl flex items-center justify-center mb-6">
                                    <Box className="w-8 h-8 text-zlendo-teal" />
                                </div>
                                <h3 className="text-xl font-black text-zlendo-grey-dark mb-3">10,000+ Assets</h3>
                                <p className="text-zlendo-grey-medium font-medium text-sm leading-relaxed">
                                    Over 1,000 3D furniture pieces alongside flooring textures, lighting fixtures, doors, and courtyard elements.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="bg-zlendo-grey-dark rounded-[2rem] p-8 shadow-xl text-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-zlendo-teal/20 to-transparent opacity-50" />
                                <div className="w-16 h-16 mx-auto bg-white/10 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                                    <Sparkles className="w-8 h-8 text-white" />
                                </div>
                                <h3 className="text-xl font-black text-white mb-3 relative z-10">One-Click Styling</h3>
                                <p className="text-white/70 font-medium text-sm leading-relaxed relative z-10">
                                    Drag and drop elements directly into your 3D residence model with interactive walkthrough previews.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-shadow text-center">
                                <div className="w-16 h-16 mx-auto bg-zlendo-orange/10 rounded-2xl flex items-center justify-center mb-6">
                                    <CheckCircle2 className="w-8 h-8 text-zlendo-orange" />
                                </div>
                                <h3 className="text-xl font-black text-zlendo-grey-dark mb-3">Indicative Budgets</h3>
                                <p className="text-zlendo-grey-medium font-medium text-sm leading-relaxed">
                                    Catalog items map to indicative unit rates for early budget planning—confirm final contractor quotes separately.
                                </p>
                            </div>
                        </div>

                        <div className="text-center space-y-4">
                            <div className="flex flex-wrap justify-center gap-4">
                                <a
                                    href="https://app.zlendorealty.com/design-library"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-10 py-5 bg-zlendo-teal text-white font-black text-lg rounded-2xl hover:scale-105 transition-all shadow-2xl shadow-zlendo-teal/30"
                                >
                                    Explore the Library <ChevronRight className="w-6 h-6" />
                                </a>
                                <Link
                                    href={plansPath}
                                    className="inline-flex items-center gap-2 px-8 py-5 bg-white text-zlendo-grey-dark border border-slate-200 font-bold text-lg rounded-2xl hover:bg-slate-100 transition-colors"
                                >
                                    See Free Trial &amp; Paid Plans
                                </Link>
                            </div>
                            <p className="text-xs font-bold text-slate-500">
                                {isGlobal
                                    ? '14-day free trial includes full asset library & 1 active project. Paid 4K render & CAD plans from $19/mo.'
                                    : '14-day free trial includes full asset library & 1 active project. Paid 4K render & CAD plans in India start at ₹499/mo.'}
                            </p>
                        </div>
                    </div>
                </section>

                {/* 6. OPTIONAL CULTURAL & TRADITIONAL PREFERENCES */}
                <section className="py-16 bg-white">
                    <div className="container-custom px-4 text-center">
                        <div className="bg-zlendo-teal/5 inline-flex p-1 rounded-2xl mb-8 border border-zlendo-teal/10">
                            <span className="px-6 py-2 rounded-xl bg-zlendo-teal text-white font-bold text-sm">{cms?.cultureBadge || 'Respecting Preferences, Always Optional.'}</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-zlendo-grey-dark mb-12">
                            {cms?.cultureTitle || 'Optional Cultural & '}
                            <span className="text-zlendo-teal">{cms?.cultureTitleHighlight || 'Traditional Preferences.'}</span>
                        </h2>

                        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto mb-12">
                            {resolvedCulturePoints.map((point, i) => (
                                <div key={i} className="space-y-6">
                                    <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto ${point.colorTheme === 'orange' ? 'bg-zlendo-orange/10' : point.colorTheme === 'purple' ? 'bg-purple-100' : 'bg-zlendo-teal/10'}`}>
                                        {i === 0 ? <Sparkles className="w-8 h-8 text-zlendo-teal" /> : i === 1 ? <History className="w-8 h-8 text-zlendo-orange" /> : <Users className="w-8 h-8 text-purple-600" />}
                                    </div>
                                    <h3 className="font-black text-xl text-zlendo-grey-dark">{point.title}</h3>
                                    <p className="text-zlendo-grey-medium font-medium text-sm leading-relaxed">{point.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-slate-50 border border-slate-200 text-left flex items-start gap-4">
                            <Compass className="w-6 h-6 text-zlendo-teal shrink-0 mt-0.5" />
                            <div className="text-sm text-slate-600 font-medium leading-relaxed">
                                <strong className="text-zlendo-grey-dark">Optional Design Inputs &amp; Vastu Rule Limits:</strong> Cultural modules (such as Pooja alcoves, Thinnai sit-outs, and Tulsi courtyards) are optional inputs—never enforced. Separate directional Vastu zoning checks are available in our dedicated{' '}
                                <Link href={vastuPath} className="text-zlendo-teal font-bold underline hover:text-zlendo-grey-dark">
                                    AI Vastu Shastra Tool
                                </Link>{' '}
                                as visual layout aids only; they do not guarantee compliance with local municipal bylaws or structural engineering codes.
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. FINAL CTA */}
                <section className="py-20 bg-slate-50 relative overflow-hidden">
                    <div className="container-custom px-4 text-center relative z-10">
                        <h2 className="text-4xl md:text-6xl font-black text-zlendo-grey-dark mb-8">
                            {cms?.ctaTitle || 'Ready to Design Your '} <br />
                            <span className="text-zlendo-teal">{cms?.ctaTitleHighlight || 'True Indian Home?'}</span>
                        </h2>
                        <p className="text-xl text-zlendo-grey-medium font-medium max-w-2xl mx-auto mb-10 opacity-80">
                            {cms?.ctaDesc || "Start with a 14-day free trial—coordinate interiors, exterior elevations, and optional regional style presets in one 3D home design workspace."}
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <a
                                href={SIGNUP_URL}
                                className="px-12 py-5 bg-zlendo-teal text-white rounded-2xl font-black text-xl shadow-2xl shadow-zlendo-teal/30 hover:scale-105 transition-all flex items-center justify-center gap-3 text-center"
                            >
                                <Home className="w-6 h-6" /> Start 14-Day Free Trial
                            </a>
                            <Link
                                href={plansPath}
                                className="px-12 py-5 bg-white text-zlendo-grey-dark border-2 border-slate-200 rounded-2xl font-black text-xl hover:bg-slate-50 transition-all text-center"
                            >
                                Compare Plans &amp; Exports
                            </Link>
                        </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-zlendo-teal/10 rounded-full blur-[100px]" />
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-zlendo-orange/10 rounded-full blur-[100px]" />
                </section>

                {/* 8. FAQ (Accessible DOM rendering matched 1:1 with FAQPage JSON-LD) */}
                <section className="py-16 bg-white">
                    <div className="container-custom px-6 max-w-3xl mx-auto">
                        <h2 className="text-3xl font-black text-center text-zlendo-grey-dark mb-8">{cms?.faqTitle || 'Frequently Asked Questions'}</h2>
                        <div className="space-y-4">
                            {resolvedFaqs.map((faq, i) => {
                                const isOpen = activeFaq === i;
                                return (
                                    <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden hover:border-slate-300 transition-colors">
                                        <button
                                            type="button"
                                            id={`in-ie-faq-btn-${i}`}
                                            aria-expanded={isOpen}
                                            aria-controls={`in-ie-faq-panel-${i}`}
                                            onClick={() => setActiveFaq(isOpen ? null : i)}
                                            className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-zlendo-teal"
                                        >
                                            <span className="text-lg font-bold text-zlendo-grey-dark">{faq.q}</span>
                                            <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-zlendo-teal' : ''}`} aria-hidden="true" />
                                        </button>
                                        <div
                                            id={`in-ie-faq-panel-${i}`}
                                            role="region"
                                            aria-labelledby={`in-ie-faq-btn-${i}`}
                                            hidden={!isOpen}
                                            className="bg-slate-50"
                                        >
                                            <p className="px-6 pb-6 pt-3 text-slate-600 font-medium leading-relaxed">
                                                {faq.a}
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
