'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    ChevronDown,
    Compass,
    Home,
    Layers,
    PenTool,
    Box,
    CheckCircle2
} from 'lucide-react';
import { SIGNUP_URL } from '@/lib/constants/urls';
import ProductHero from '@/components/global/sections/ProductHero';

interface FaqItem {
    q: string;
    a: string;
}

interface TelanganaClientProps {
    country: string;
    faqs: FaqItem[];
}

export default function TelanganaClient({ country, faqs }: TelanganaClientProps) {
    const [activeFaq, setActiveFaq] = useState<number | null>(0);
    const isGlobal = country === 'global';
    const basePath = isGlobal ? '' : `/${country}`;

    const floorPlannerHref = `${basePath}/products/floor-planner`;
    const converterHref = `${basePath}/products/2d-to-3d`;
    const interiorsHref = `${basePath}/products/interiors-exteriors`;
    const vastuHref = `${basePath}/products/vastu`;
    const plansHref = `${basePath}/plans`;

    const workflowSteps = [
        {
            step: '01',
            title: 'Start with a sketch or plan.',
            desc: 'Draw a new layout or upload a supported PDF, JPG or PNG floor plan.',
            image: '/assets/2d-to-3d/upload-floorplan.webp',
            alt: 'Upload a PDF, JPG or PNG floor plan into Zlendo Realty'
        },
        {
            step: '02',
            title: 'Set up your rooms.',
            desc: 'Arrange rooms and refine dimensions, doors and windows in the floor planner.',
            image: '/assets/floor-planner/2d-sketch.webp',
            alt: 'Editable 2D floor plan layout with room dimensions and openings'
        },
        {
            step: '03',
            title: 'Preview and personalize in 3D.',
            desc: 'Explore the layout in 3D, then try furniture and finishes to develop your design.',
            image: '/assets/home-design/telangana/Telangana_Floor_Plan_to_3D_Visualization.jpg',
            alt: 'A home floor plan alongside a furnished 3D cutaway visualization'
        },
        {
            step: '04',
            title: 'Review and share.',
            desc: 'Check the overall layout and share your design for feedback.',
            image: '/assets/home-design/telangana/Telangana_Home_Design_Review.jpg',
            alt: 'Homeowner and architect reviewing a 3D Telangana home design together'
        }
    ];

    return (
        <div className="bg-white text-zlendo-grey-dark font-nunito selection:bg-zlendo-teal/15 selection:text-zlendo-teal overflow-hidden">
            <main>
                {/* 1. HERO SECTION */}
                <ProductHero
                    data={{
                        badge: 'HOME DESIGN FOR TELANGANA',
                        heading: [
                            {
                                _key: 'telangana-h1',
                                _type: 'block',
                                children: [
                                    { _key: 'c1', _type: 'span', text: 'Plan your Telangana home in ' },
                                    { _key: 'c2', _type: 'span', marks: ['strong'], text: '2D and 3D' }
                                ],
                                markDefs: [],
                                style: 'normal'
                            }
                        ],
                        subheading:
                            'Create a floor plan, explore room layouts and preview your ideas in 3D with Zlendo Realty. Plan around the spaces that matter to your family—from a practical kitchen or shaded sit-out to a courtyard-inspired layout—using home design software for Telangana homes.',
                        ctaText: 'Start Designing',
                        ctaLink: SIGNUP_URL,
                        secondaryCtaText: 'See How It Works',
                        secondaryCtaLink: '#how-it-works',
                        image: '/assets/home-design/telangana/Telangana_Home_Design_Exterior_Hero.jpg'
                    }}
                />

                {/* 2. REGIONAL DESIGN SECTION */}
                <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200/60">
                    <div className="container-custom px-4">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-6 order-2 lg:order-1"
                            >
                                <div className="rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white aspect-[16/10] bg-white">
                                    <img
                                        src="/assets/home-design/telangana/Telangana_Traditional_Courtyard_Home.jpg"
                                        alt="Telangana-inspired courtyard home with a shaded veranda and terracotta roof"
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-6 order-1 lg:order-2 space-y-6"
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zlendo-teal/10 text-zlendo-teal font-bold text-xs uppercase tracking-wider">
                                    <Home className="w-4 h-4" />
                                    <span>Telangana Home Design</span>
                                </div>
                                <h2 className="text-3xl md:text-5xl font-black text-zlendo-grey-dark leading-tight">
                                    Plan around the way <span className="text-zlendo-teal">you want to live</span>
                                </h2>
                                <p className="text-lg text-zlendo-grey-medium font-medium leading-relaxed">
                                    Home needs differ across Telangana. Shape a layout around your location, plot and family needs. Explore ideas for an open living area, a practical kitchen, a pooja space, a shaded sit-out or a central courtyard.
                                </p>
                                <p className="text-base text-zlendo-grey-medium font-medium leading-relaxed">
                                    Homes in parts of Telangana have included courtyard and tiled-roof forms. Use these as optional design inspiration where they suit your site and preferences. Use our home design software India homeowners rely on to draw and edit layouts and preview your Telangana house plan in 3D.
                                </p>
                                <div>
                                    <Link
                                        href={floorPlannerHref}
                                        className="inline-flex items-center gap-2 px-7 py-4 bg-zlendo-grey-dark text-white rounded-xl font-bold text-base hover:bg-zlendo-teal transition-colors"
                                    >
                                        Explore the Floor Planner <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 3. FLOOR PLANNER & 2D TO 3D */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container-custom px-4 grid lg:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.5 }}
                            className="bg-slate-50 rounded-[2.5rem] p-8 md:p-10 border border-slate-200/80 flex flex-col justify-between space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 text-blue-600 font-bold text-xs uppercase tracking-wider">
                                    <PenTool className="w-4 h-4" />
                                    <span>Online Floor Plan Creator</span>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-black text-zlendo-grey-dark">
                                    Draw and refine your floor plan
                                </h2>
                                <p className="text-base text-zlendo-grey-medium font-medium leading-relaxed">
                                    Start with a new layout or an existing plan. Arrange rooms, adjust dimensions and review how the spaces connect in our AI floor plan design workspace.
                                </p>
                            </div>
                            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-slate-200 bg-white">
                                <img
                                    src="/assets/home-design/telangana/Telangana_Floor_Planning_Desk.jpg"
                                    alt="Zlendo Realty floor planner showing an editable Telangana home layout."
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div>
                                <Link href={floorPlannerHref} className="inline-flex items-center gap-2 text-zlendo-teal font-black hover:underline">
                                    Try the Floor Planner <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="bg-[#111827] text-white rounded-[2.5rem] p-8 md:p-10 border border-white/10 flex flex-col justify-between space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zlendo-teal/20 text-zlendo-teal font-bold text-xs uppercase tracking-wider">
                                    <Box className="w-4 h-4" />
                                    <span>2D to 3D Floor Plan Converter</span>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-black">
                                    See your floor plan in 3D
                                </h2>
                                <p className="text-base text-slate-300 font-medium leading-relaxed">
                                    Upload a supported PDF, JPG or PNG floor plan to explore it as a 3D home model. Review the converted layout and see how rooms connect before sharing.
                                </p>
                            </div>
                            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-white/10 bg-slate-900">
                                <img
                                    src="/assets/home-design/telangana/Telangana_Floor_Plan_to_3D_Visualization.jpg"
                                    alt="A home floor plan alongside a furnished 3D cutaway visualization"
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div>
                                <Link href={converterHref} className="inline-flex items-center gap-2 text-zlendo-teal font-black hover:underline">
                                    Explore 2D to 3D <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 4. INTERIORS & VASTU */}
                <section className="py-16 lg:py-24 bg-[#FAFAFC] border-y border-black/5">
                    <div className="container-custom px-4 space-y-16">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-7"
                            >
                                <div className="rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-200 aspect-[16/10] bg-white">
                                    <img
                                        src="/assets/home-design/telangana/Telangana_Style_Living_Room.jpg"
                                        alt="Telangana-inspired living room opening onto a small courtyard"
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-5 space-y-5"
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-100 text-purple-700 font-bold text-xs uppercase tracking-wider">
                                    <Layers className="w-4 h-4" />
                                    <span>Interior Design Software</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black text-zlendo-grey-dark">
                                    Explore furniture and finishes
                                </h2>
                                <p className="text-lg text-zlendo-grey-medium font-medium leading-relaxed">
                                    Try furniture arrangements and finishes to develop a clearer picture of how your rooms could look. Experiment with the living room, bedrooms and kitchen, then review the overall plan in 3D home design software.
                                </p>
                                <Link href={interiorsHref} className="inline-flex items-center gap-2 text-zlendo-teal font-black text-lg hover:underline">
                                    Explore Design Features <ArrowRight className="w-5 h-5" />
                                </Link>
                            </motion.div>
                        </div>

                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-5 space-y-5 order-2 lg:order-1"
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-100 text-amber-800 font-bold text-xs uppercase tracking-wider">
                                    <Compass className="w-4 h-4" />
                                    <span>Vastu Home Planning</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black text-zlendo-grey-dark">
                                    Review Vastu considerations
                                </h2>
                                <p className="text-lg text-zlendo-grey-medium font-medium leading-relaxed">
                                    If Vastu is part of your planning, use Zlendo Realty Vastu-related tools to review design considerations alongside your layout. Treat the result as a planning aid and discuss final decisions with your architect or local professional.
                                </p>
                                <Link href={vastuHref} className="inline-flex items-center gap-2 text-amber-800 font-black text-lg hover:underline">
                                    Explore Vastu Tools <ArrowRight className="w-5 h-5" />
                                </Link>
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-7 order-1 lg:order-2"
                            >
                                <div className="rounded-[2.5rem] overflow-hidden shadow-xl border border-amber-200/70 aspect-[16/10] bg-amber-50/40">
                                    <img
                                        src="/assets/home-design/telangana/Telangana_Vastu_Layout.jpg"
                                        alt="Home floor plan displayed for reviewing Vastu considerations."
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 5. HOW IT WORKS */}
                <section id="how-it-works" className="py-16 lg:py-24 bg-white">
                    <div className="container-custom px-4">
                        <div className="text-center max-w-3xl mx-auto mb-14">
                            <h2 className="text-3xl md:text-5xl font-black text-zlendo-grey-dark mb-4">
                                From first idea to 3D preview
                            </h2>
                            <p className="text-lg text-zlendo-grey-medium font-medium">
                                Follow four straightforward steps to move from an initial Telangana house plan idea to an editable 3D preview.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                            {workflowSteps.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                                    className="bg-slate-50 rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white mb-4">
                                            <img
                                                src={item.image}
                                                alt={item.alt}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-wider text-zlendo-teal block mb-1">
                                            Step {item.step}
                                        </span>
                                        <h3 className="text-lg font-black text-zlendo-grey-dark mb-2">{item.title}</h3>
                                        <p className="text-sm text-zlendo-grey-medium font-medium leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center">
                            <a
                                href={SIGNUP_URL}
                                className="inline-flex items-center gap-2 px-9 py-4 bg-zlendo-teal text-white rounded-xl font-black text-lg shadow-xl shadow-zlendo-teal/20 hover:scale-[1.02] transition-all"
                            >
                                Start Your Design <ArrowRight className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </section>

                {/* 6. FINAL CTA */}
                <section className="py-16 lg:py-24 bg-[#FAFAFC] border-t border-black/5">
                    <div className="container-custom px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="max-w-5xl mx-auto rounded-[3rem] bg-zlendo-grey-dark text-white p-10 md:p-16 text-center space-y-6 relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(0,191,154,0.2)_0%,transparent_60%)] pointer-events-none" />
                            <h2 className="text-3xl md:text-5xl font-black leading-tight relative z-10">
                                Bring your Telangana home idea into view
                            </h2>
                            <p className="text-lg text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed relative z-10">
                                Start with your layout and see how it develops in 2D and 3D. Use Zlendo Realty to explore options before reviewing the design with your architect or family.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4 pt-2 relative z-10">
                                <a
                                    href={SIGNUP_URL}
                                    className="px-9 py-4 bg-zlendo-teal text-white rounded-xl font-black text-lg shadow-xl shadow-zlendo-teal/25 hover:scale-[1.02] transition-all inline-flex items-center gap-2"
                                >
                                    <CheckCircle2 className="w-5 h-5" /> Start Your Home Design
                                </a>
                                <Link
                                    href={plansHref}
                                    className="px-9 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/15 transition-all"
                                >
                                    View Product Plans
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 7. FAQ */}
                <section className="py-16 bg-white border-t border-black/5">
                    <div className="container-custom px-6 max-w-3xl mx-auto">
                        <h2 className="text-3xl font-black text-center text-zlendo-grey-dark mb-10">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-4">
                            {faqs.map((faq, i) => {
                                const isOpen = activeFaq === i;
                                return (
                                    <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
                                        <button
                                            type="button"
                                            id={`tg-faq-btn-${i}`}
                                            aria-expanded={isOpen}
                                            aria-controls={`tg-faq-panel-${i}`}
                                            onClick={() => setActiveFaq(isOpen ? null : i)}
                                            className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-zlendo-teal"
                                        >
                                            <span className="text-lg font-bold text-zlendo-grey-dark">{faq.q}</span>
                                            <ChevronDown
                                                className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-zlendo-teal' : ''}`}
                                                aria-hidden="true"
                                            />
                                        </button>
                                        <div
                                            id={`tg-faq-panel-${i}`}
                                            role="region"
                                            aria-labelledby={`tg-faq-btn-${i}`}
                                            hidden={!isOpen}
                                            className="bg-slate-50"
                                        >
                                            <p className="px-6 pb-6 pt-3 text-zlendo-grey-medium font-medium leading-relaxed">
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
