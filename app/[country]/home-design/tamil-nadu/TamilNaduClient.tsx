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
    Sparkles,
    Box,
    CheckCircle2
} from 'lucide-react';
import { SIGNUP_URL } from '@/lib/constants/urls';

interface FaqItem {
    q: string;
    a: string;
}

interface TamilNaduClientProps {
    country: string;
    faqs: FaqItem[];
}

export default function TamilNaduClient({ country, faqs }: TamilNaduClientProps) {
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
            step: 'Step 1',
            title: 'Start with a sketch or plan.',
            desc: 'Draw a new layout, or upload a supported PDF, JPG or PNG floor plan.',
            image: '/assets/2d-to-3d/upload-floorplan.webp',
            alt: 'Upload a PDF, JPG or PNG floor plan into Zlendo Realty'
        },
        {
            step: 'Step 2',
            title: 'Set up your rooms.',
            desc: 'Arrange rooms and refine dimensions, doors and windows in the floor planner.',
            image: '/assets/floor-planner/2d-sketch.webp',
            alt: 'Editable 2D floor plan layout with room dimensions and openings'
        },
        {
            step: 'Step 3',
            title: 'Preview and personalize in 3D.',
            desc: 'Explore the layout in 3D, then try furniture and finishes to develop your design.',
            image: '/assets/floor-planner/3d-sketch.webp',
            alt: '3D home design preview with furniture and interior finishes'
        },
        {
            step: 'Step 4',
            title: 'Review and share.',
            desc: 'Check the overall layout and share your design for feedback.',
            image: '/assets/virtual-walkthrough/hero-walkthrough.webp',
            alt: 'Interactive 3D home walkthrough view ready for family and architect review'
        }
    ];

    return (
        <div className="bg-white text-zlendo-grey-dark font-nunito selection:bg-zlendo-teal/15 selection:text-zlendo-teal overflow-hidden">
            <main>
                {/* 1. HERO SECTION */}
                <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-b from-[#FAFAFC] to-white">
                    <div className="absolute top-0 right-0 w-[640px] h-[640px] bg-zlendo-teal/5 rounded-full blur-[120px] pointer-events-none" />
                    <div className="container-custom px-4 relative z-10">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-6 space-y-6"
                            >
                                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-black/5 shadow-sm">
                                    <Sparkles className="w-4 h-4 text-zlendo-teal" />
                                    <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal">
                                        HOME DESIGN FOR TAMIL NADU
                                    </span>
                                </div>

                                <h1 className="text-[32px] md:text-[46px] lg:text-[56px] font-black leading-[1.08] tracking-tight text-zlendo-grey-dark">
                                    Plan your Tamil Nadu home in{' '}
                                    <span className="text-zlendo-teal">2D and 3D</span>
                                </h1>

                                <p className="text-lg md:text-xl text-zlendo-grey-medium font-medium leading-relaxed">
                                    Create a floor plan, explore room layouts and preview your ideas in 3D with Zlendo Realty. Plan for the spaces that matter to your family—from a welcoming veranda to a pooja room—and refine your design as your ideas take shape using home design software for Tamil Nadu homes.
                                </p>

                                <div className="flex flex-wrap gap-4 pt-2">
                                    <a
                                        href={SIGNUP_URL}
                                        className="px-8 py-4 bg-zlendo-teal text-white rounded-xl font-black text-lg shadow-xl shadow-zlendo-teal/20 hover:scale-[1.02] transition-all inline-flex items-center gap-2"
                                    >
                                        Start Designing <ArrowRight className="w-5 h-5" />
                                    </a>
                                    <a
                                        href="#how-it-works"
                                        className="px-8 py-4 bg-white text-zlendo-grey-dark border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all inline-flex items-center gap-2"
                                    >
                                        See How It Works
                                    </a>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7, delay: 0.15 }}
                                className="lg:col-span-6 relative"
                            >
                                <div className="rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-slate-100">
                                    <img
                                        src="/assets/home-design/tamil-nadu/modern-chettinad-courtyard-home.jpg"
                                        alt="Contemporary Tamil Nadu home with a shaded veranda and terracotta roof."
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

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
                                        src="/assets/home-design/tamil-nadu/Tamil_Nadu_Courtyard_Home_Cutaway.jpg"
                                        alt="Tamil Nadu home layout arranged around an open courtyard."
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
                                    <span>Tamil Nadu Home Design</span>
                                </div>
                                <h2 className="text-3xl md:text-5xl font-black text-zlendo-grey-dark leading-tight">
                                    Plan around the way <span className="text-zlendo-teal">you want to live</span>
                                </h2>
                                <p className="text-lg text-zlendo-grey-medium font-medium leading-relaxed">
                                    Every home starts with a different set of priorities. Shape a layout around your site, family needs and preferred style. Explore ideas for an open living area, a practical kitchen, a pooja space, a shaded sit-out or a courtyard-inspired plan.
                                </p>
                                <p className="text-lg text-zlendo-grey-medium font-medium leading-relaxed">
                                    Use our home design software India homeowners and professionals rely on to draw and edit layouts, set room dimensions and preview your Tamil Nadu house plan in 3D.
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

                {/* 3. PRODUCT EXPLAINER — FLOOR PLANNER */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container-custom px-4">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.55 }}
                                className="lg:col-span-5 space-y-6"
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-50 text-blue-600 font-bold text-xs uppercase tracking-wider">
                                    <PenTool className="w-4 h-4" />
                                    <span>Online Floor Plan Creator</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black text-zlendo-grey-dark leading-tight">
                                    Draw and refine your floor plan
                                </h2>
                                <p className="text-lg text-zlendo-grey-medium font-medium leading-relaxed">
                                    Start with a new layout or an existing plan. Arrange rooms, adjust dimensions and review how the spaces connect. Use the browser-based AI floor plan design workspace to explore your ideas before sharing them with your family or design professional.
                                </p>
                                <Link
                                    href={floorPlannerHref}
                                    className="inline-flex items-center gap-2 text-zlendo-teal font-black text-lg hover:underline"
                                >
                                    Try the Floor Planner <ArrowRight className="w-5 h-5" />
                                </Link>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.96 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-7"
                            >
                                <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-slate-200 bg-slate-50">
                                    <img
                                        src="/assets/home-design/tamil-nadu/Tamil_Nadu_Home_Floor_Plan_Isometric.jpg"
                                        alt="Isometric floor plan of a Tamil Nadu home with living room, kitchen and bedrooms."
                                        className="w-full h-auto object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 4. PRODUCT EXPLAINER — 2D TO 3D */}
                <section className="py-16 lg:py-24 bg-[#111827] text-white">
                    <div className="container-custom px-4">
                        <div className="grid lg:grid-cols-12 gap-12 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-7 order-2 lg:order-1"
                            >
                                <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-white/10 bg-slate-900">
                                    <img
                                        src="/assets/home-design/tamil-nadu/floor-plan-to-3d-home.jpg"
                                        alt="A residential floor plan transformed into a furnished 3D home layout"
                                        className="w-full h-auto object-cover"
                                        loading="lazy"
                                    />
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 24 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="lg:col-span-5 order-1 lg:order-2 space-y-6"
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zlendo-teal/20 text-zlendo-teal font-bold text-xs uppercase tracking-wider">
                                    <Box className="w-4 h-4" />
                                    <span>2D to 3D Floor Plan Converter</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-black leading-tight">
                                    See your floor plan in 3D
                                </h2>
                                <p className="text-lg text-slate-300 font-medium leading-relaxed">
                                    Have a sketch or an existing plan? Upload a supported PDF, JPG or PNG to explore it as a 3D home model. Review the converted layout, refine the design and see how rooms connect before you share your ideas.
                                </p>
                                <Link
                                    href={converterHref}
                                    className="inline-flex items-center gap-2 px-7 py-4 bg-zlendo-teal text-white rounded-xl font-bold text-base hover:bg-[#00a685] transition-colors"
                                >
                                    Explore 2D to 3D <ArrowRight className="w-4 h-4" />
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 5. PRODUCT EXPLAINER — INTERIORS & VASTU */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container-custom px-4 grid lg:grid-cols-2 gap-10">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55 }}
                            className="bg-slate-50 rounded-[2.5rem] p-8 md:p-10 border border-slate-200/70 flex flex-col justify-between space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-100 text-purple-700 font-bold text-xs uppercase tracking-wider">
                                    <Layers className="w-4 h-4" />
                                    <span>Interior Design Software</span>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-black text-zlendo-grey-dark">
                                    Explore furniture and finishes
                                </h2>
                                <p className="text-base text-zlendo-grey-medium font-medium leading-relaxed">
                                    Try furniture arrangements and finishes to develop a clearer picture of how your rooms could look. Experiment with the living room, bedrooms and kitchen, then review the overall plan in 3D home design software.
                                </p>
                            </div>
                            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-slate-200 bg-white">
                                <img
                                    src="/assets/home-design/tamil-nadu/Chettinad_Inspired_Living_Room.jpg"
                                    alt="Chettinad-inspired living room with teak furniture and warm traditional details."
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div>
                                <Link
                                    href={interiorsHref}
                                    className="inline-flex items-center gap-2 text-zlendo-teal font-black hover:underline"
                                >
                                    Explore Design Features <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: 0.1 }}
                            className="bg-amber-50/50 rounded-[2.5rem] p-8 md:p-10 border border-amber-200/70 flex flex-col justify-between space-y-6"
                        >
                            <div className="space-y-4">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-100 text-amber-800 font-bold text-xs uppercase tracking-wider">
                                    <Compass className="w-4 h-4" />
                                    <span>Vastu Home Planning</span>
                                </div>
                                <h2 className="text-2xl md:text-3xl font-black text-zlendo-grey-dark">
                                    Review Vastu considerations
                                </h2>
                                <p className="text-base text-zlendo-grey-medium font-medium leading-relaxed">
                                    If Vastu is part of your planning, use Zlendo Realty Vastu-related tools to review design considerations alongside your layout. Treat the result as a planning aid and discuss final decisions with your architect or other qualified local professional.
                                </p>
                            </div>
                            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-amber-200/70 bg-white">
                                <img
                                    src="/assets/vastu/vastu-case-study.webp"
                                    alt="Home floor plan displayed for reviewing Vastu considerations"
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div>
                                <Link
                                    href={vastuHref}
                                    className="inline-flex items-center gap-2 text-amber-800 font-black hover:underline"
                                >
                                    Explore Vastu Tools <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 6. HOW IT WORKS */}
                <section id="how-it-works" className="py-16 lg:py-24 bg-[#FAFAFC] border-y border-black/5">
                    <div className="container-custom px-4">
                        <div className="text-center max-w-3xl mx-auto mb-14">
                            <h2 className="text-3xl md:text-5xl font-black text-zlendo-grey-dark mb-4">
                                From first idea to 3D preview
                            </h2>
                            <p className="text-lg text-zlendo-grey-medium font-medium">
                                Follow four straightforward steps to move from an initial Tamil Nadu house plan idea to an editable 3D preview.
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
                                    className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 mb-4">
                                            <img
                                                src={item.image}
                                                alt={item.alt}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-wider text-zlendo-teal block mb-1">
                                            {item.step}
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

                {/* 7. FINAL CTA */}
                <section className="py-16 lg:py-24 bg-white">
                    <div className="container-custom px-4">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-br from-zlendo-teal/10 via-white to-blue-500/10 border border-zlendo-teal/20 p-10 md:p-16 text-center space-y-6"
                        >
                            <h2 className="text-3xl md:text-5xl font-black text-zlendo-grey-dark leading-tight">
                                Bring your Tamil Nadu home idea into view
                            </h2>
                            <p className="text-lg text-zlendo-grey-medium font-medium max-w-2xl mx-auto leading-relaxed">
                                Start with your layout and see how it develops in 2D and 3D. Use Zlendo Realty to explore options before you review the design with your architect or family.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4 pt-2">
                                <a
                                    href={SIGNUP_URL}
                                    className="px-9 py-4 bg-zlendo-teal text-white rounded-xl font-black text-lg shadow-xl shadow-zlendo-teal/20 hover:scale-[1.02] transition-all inline-flex items-center gap-2"
                                >
                                    <CheckCircle2 className="w-5 h-5" /> Start Your Home Design
                                </a>
                                <Link
                                    href={plansHref}
                                    className="px-9 py-4 bg-white text-zlendo-grey-dark border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
                                >
                                    View Product Plans
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 8. FAQ */}
                <section className="py-16 bg-[#FAFAFC] border-t border-black/5">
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
                                            id={`tn-faq-btn-${i}`}
                                            aria-expanded={isOpen}
                                            aria-controls={`tn-faq-panel-${i}`}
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
                                            id={`tn-faq-panel-${i}`}
                                            role="region"
                                            aria-labelledby={`tn-faq-btn-${i}`}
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
