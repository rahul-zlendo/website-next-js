'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Ruler, Sparkles,
    CheckCircle2, Play, Zap, Upload, Image as ImageIcon,
    ChevronDown, ShieldCheck, ThumbsUp, X, Compass, Info
} from 'lucide-react';
import { SIGNUP_URL } from '@/lib/constants/urls';
import { useCountry } from '@/lib/context/CountryContext';
import Link from 'next/link';
import { urlFor } from '@/lib/sanity/image';

interface VastuClientProps {
    cms: any;
    resolvedFaqs: any[];
    resolvedSteps: any[];
    resolvedFeatures: any[];
}

export default function VastuClient({
    cms,
    resolvedFaqs,
    resolvedSteps,
    resolvedFeatures
}: VastuClientProps) {
    const [activeFaq, setActiveFaq] = useState<number | null>(0);
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const { getPath, country } = useCountry();
    const isIndiaSite = typeof country !== "undefined" ? country === "in" : false;

    const product = {
        title: 'Vastu Analysis Software for Floor Plans',
        subtitle: cms?.heroTitle || 'Vastu Analysis Software for Floor Plans',
        headerDesc: cms?.heroDesc || 'Align your home layout with optional traditional Vastu Shastra directional guidance. Review room zones, compass orientation, and non-destructive layout suggestions.',
        icon: Ruler,
        gradient: cms?.heroGradient || 'from-amber-500 to-orange-400',
        heroImage: urlFor(cms?.heroImage).url() || '/assets/vastu-product/hero-vastu.webp',
        heroSubtitle: cms?.heroSubtitle || 'Optional Traditional Layout Guidance',
    };

    return (
        <div className="bg-white min-h-screen font-nunito pt-4">
            {/* 1. HERO SECTION */}
            <section className="bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
                <div className="container-custom px-6 py-12 lg:py-20">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="max-w-2xl"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/5 shadow-sm mb-8"
                            >
                                <Sparkles className="w-4 h-4 text-zlendo-teal animate-pulse" />
                                <span className="text-xs font-black uppercase tracking-widest text-zlendo-grey-dark">{product.heroSubtitle}</span>
                            </motion.div>

                            <h1 className="text-[28px] md:text-[42px] lg:text-[56px] font-black font-nunito text-zlendo-grey-dark mb-6 leading-[1.1]">
                                {product.subtitle}
                            </h1>
                            <p className="text-xl text-zlendo-grey-medium font-medium mb-10 leading-relaxed max-w-lg">
                                {product.headerDesc}
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mb-4">
                                <Link
                                    href={getPath(cms?.heroCtaLink || '/register?type=vastu')}
                                    className="px-8 py-4 bg-zlendo-teal hover:bg-zlendo-teal-dark text-white rounded-xl font-black text-lg shadow-xl shadow-zlendo-teal/20 transition-all hover:scale-105 flex items-center justify-center"
                                >
                                    {cms?.heroCtaLabel || 'Start Free Trial'}
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => setIsVideoOpen(true)}
                                    className="px-8 py-4 bg-white border-2 border-slate-200 text-zlendo-grey-dark rounded-xl font-bold text-lg hover:border-zlendo-teal/30 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                                >
                                    <Play className="w-5 h-5 fill-current" /> Watch Video
                                </button>
                                <Link
                                    href={getPath('/plans')}
                                    className="px-6 py-4 bg-white border-2 border-slate-200 text-zlendo-grey-dark rounded-xl font-bold text-base hover:bg-slate-50 transition-all flex items-center justify-center"
                                >
                                    Plans &amp; Limits
                                </Link>
                            </div>
                            <p className="text-xs font-bold text-slate-500 mb-8">
                                {isIndiaSite
                                    ? 'free trial: Vastu directional checks & 1 active project (no card). Paid India plans from ₹499/mo.'
                                    : 'free trial: Vastu directional checks & 1 active project (no card). Paid plans from $19/mo.'}
                            </p>

                            <div className="flex flex-wrap items-center gap-6 opacity-75">
                                <div className="flex items-center gap-1.5">
                                    <ShieldCheck className="w-5 h-5 text-zlendo-teal" />
                                    <span className="font-bold text-sm">Optional Guidance Only</span>
                                </div>
                                <div className="h-4 w-px bg-slate-300" />
                                <div className="flex items-center gap-1.5">
                                    <Compass className="w-5 h-5 text-amber-500" />
                                    <span className="font-bold text-sm">Manual North Input</span>
                                </div>
                                <div className="h-4 w-px bg-slate-300" />
                                <div className="flex items-center gap-1.5">
                                    <ThumbsUp className="w-5 h-5 text-blue-500" />
                                    <span className="font-bold text-sm">Non-Destructive Suggestions</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-black/5">
                                <img src={product.heroImage} alt={product.title} className="w-full h-auto object-cover" />
                                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur rounded-xl p-4 shadow-lg border border-white/50 animate-bounce-slow hidden md:block">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-lg bg-gradient-to-br ${product.gradient} text-white`}>
                                            <Zap className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="text-xs font-bold text-slate-500 uppercase">Vastu Review</div>
                                            <div className="text-lg font-black text-slate-800">Perfectly Aligned</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className={`absolute -inset-10 bg-gradient-to-tr ${product.gradient} opacity-20 blur-[100px] -z-10`} />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. SMART UPLOAD ZONE */}
            <section className="py-16 bg-slate-50 relative overflow-hidden">
                <div className="container-custom px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <div className="group relative cursor-pointer">
                            <Link href={getPath(cms?.uploadButtonLink || '/register?type=vastu')} className="absolute inset-0 z-20" />
                            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-[2.5rem] opacity-20 group-hover:opacity-40 blur-xl transition-opacity duration-500" />

                            <div className="relative bg-white rounded-[2rem] border-2 border-dashed border-slate-300 group-hover:border-orange-500 transition-all duration-300 p-10 md:p-16 flex flex-col items-center text-center overflow-hidden">
                                <div className="mb-8 relative w-24 h-24 flex items-center justify-center">
                                    <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                        <Upload className="w-10 h-10 text-orange-600" />
                                    </div>
                                </div>

                                <h2 className="text-3xl md:text-4xl font-black font-nunito text-zlendo-grey-dark mb-4 group-hover:text-orange-600 transition-colors">
                                    {cms?.uploadTitle || 'Analyze your floor plan'}
                                </h2>
                                <p className="text-lg text-slate-500 font-medium mb-4 max-w-lg">
                                    {cms?.uploadSubtitle || 'Sign in to upload a JPG, PNG, or PDF floor plan (or open a Zlendo 3D project) and set your North compass angle to review directional Vastu zones.'}
                                </p>
                                <p className="text-xs font-bold text-slate-400 mb-8">
                                    Requires free trial sign-in · 1 active project included · No credit card required
                                </p>

                                <span className="px-8 py-4 bg-orange-600 text-white rounded-xl font-bold text-lg shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform inline-flex items-center gap-2">
                                    <ImageIcon className="w-5 h-5" /> {cms?.uploadButtonLabel || 'Open Vastu Workspace'}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 3. ZIG-ZAG STEPS */}
            <section className="py-12 lg:py-20 bg-white">
                <div className="container-custom px-6 text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-4xl font-black text-zlendo-grey-dark mb-4">{cms?.stepsSectionTitle || "'How It Works'"}{isIndiaSite && <span className="sr-only"> Local</span>}</h2>
                    <p className="text-xl text-zlendo-grey-medium font-medium">{cms?.stepsSectionSubtitle || 'Four simple steps to a Vastu-compliant home.'}</p>
                </div>

                <div className="container-custom px-6 space-y-24">
                    {resolvedSteps.map((step, i) => (
                        <div key={i} className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center group">
                            <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 text-orange-600 font-black text-xl mb-6 ring-4 ring-white shadow-lg">{i + 1}</div>
                                <h3 className="text-3xl lg:text-4xl font-black text-zlendo-grey-dark mb-6">{step.title}</h3>
                                <p className="text-lg text-zlendo-grey-medium leading-relaxed font-medium mb-8">{step.desc}</p>
                            </div>
                            <div className={`${i % 2 === 1 ? 'lg:order-1' : ''} relative`}>
                                <div className="absolute inset-0 bg-slate-100 rounded-[3rem] transform rotate-3 scale-95 group-hover:rotate-6 transition-transform duration-500" />
                                <img src={urlFor(step.image).url() || step.image} alt={step.title} className="relative z-10 w-full rounded-[2rem] shadow-xl" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 4. FEATURES GRID */}
            <section className="py-12 bg-slate-50 border-y border-slate-200">
                <div className="container-custom px-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {resolvedFeatures.map((feature, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center text-white mb-6 shadow-md`}>
                                    <CheckCircle2 className="w-7 h-7" />
                                </div>
                                <h4 className="text-xl font-black text-zlendo-grey-dark mb-3 leading-tight">{feature.title}</h4>
                                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4.5. SAMPLE REPORT & RULE COVERAGE (P15-05 & P15-10) */}
            <section className="py-16 bg-white border-b border-slate-200">
                <div className="container-custom px-6 max-w-6xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="text-xs font-black uppercase tracking-widest text-orange-600 block mb-2">
                            Sample Vastu Report · 3BHK Residence (1,450 sq.ft)
                        </span>
                        <h2 className="text-3xl md:text-4xl font-black text-zlendo-grey-dark mb-4">
                            Example Orientation Input, Scorecard &amp; Rule Limits
                        </h2>
                        <p className="text-base md:text-lg text-slate-600 font-medium">
                            See how a sample 3BHK floor plan with a manually entered <strong>0° North</strong> survey angle is evaluated room by room.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-5 bg-slate-50 p-5 rounded-3xl border border-slate-200">
                            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white mb-4 border border-slate-100">
                                <img
                                    src="/assets/vastu/vastu-case-study.webp"
                                    alt="Sample 3BHK floor plan with North compass orientation and Vastu zone overlay"
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div className="text-xs font-bold text-slate-600 space-y-1">
                                <div><strong>Input:</strong> 3BHK Plan (1,450 sq.ft) · Manual North: 0° N</div>
                                <div><strong>Compass Note:</strong> Zone accuracy depends on user-entered North orientation.</div>
                            </div>
                        </div>

                        <div className="lg:col-span-7 space-y-6">
                            <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
                                <h3 className="text-lg font-black text-zlendo-grey-dark mb-4">Sample Room Scorecard</h3>
                                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                                    {[
                                        { room: 'Main Entrance (North-East)', status: 'Aligned', note: 'Matches traditional NE entry quadrant.' },
                                        { room: 'Kitchen (South-East)', status: 'Aligned', note: 'Matches Agni (SE) cooking zone.' },
                                        { room: 'Master Bedroom (South-West)', status: 'Aligned', note: 'Matches SW primary bedroom quadrant.' },
                                        { room: 'Utility / Store (North-East)', status: 'Flagged', note: 'Optional suggestion: relocate heavy storage to SW/S.' }
                                    ].map((item, idx) => (
                                        <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-200/70">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-black text-zlendo-grey-dark">{item.room}</span>
                                                <span className={`text-[11px] font-black uppercase px-2 py-0.5 rounded-full ${item.status === 'Aligned' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                                    {item.status}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500 font-medium">{item.note}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-amber-50/70 rounded-2xl p-5 border border-amber-200/70 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
                                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                <div>
                                    <strong>Checked Rules &amp; Advisory Limits:</strong> Checks entrance, kitchen, master bedroom, pooja alcove, and staircase/toilet quadrants. Fixed apartment walls cannot be moved; conflicting regional Vastu traditions are shown as optional suggestions only—never structural engineering or municipal building-bylaw approvals.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. FAQ */}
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
                                        id={`vastu-faq-btn-${i}`}
                                        aria-expanded={isOpen}
                                        aria-controls={`vastu-faq-panel-${i}`}
                                        onClick={() => setActiveFaq(isOpen ? null : i)}
                                        className="w-full px-6 py-5 flex items-center justify-between text-left bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-zlendo-teal"
                                    >
                                        <span className="text-lg font-bold text-zlendo-grey-dark">{faq.q}</span>
                                        <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-zlendo-teal' : ''}`} aria-hidden="true" />
                                    </button>
                                    <div
                                        id={`vastu-faq-panel-${i}`}
                                        role="region"
                                        aria-labelledby={`vastu-faq-btn-${i}`}
                                        hidden={!isOpen}
                                        className="bg-slate-50"
                                    >
                                        <p className="px-6 pb-6 pt-3 text-slate-600 font-medium leading-relaxed">{faq.a}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Video Modal Overhead */}
            <AnimatePresence>
                {isVideoOpen && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsVideoOpen(false)} className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-5xl bg-black rounded-3xl overflow-hidden shadow-2xl aspect-video">
                            <button onClick={() => setIsVideoOpen(false)} className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full">
                                <X className="w-6 h-6" />
                            </button>
                            <iframe className="w-full h-full" src={cms?.heroVideoLink || "https://www.youtube.com/embed/ttZcXOgmrNY?autoplay=1"} title="Vastu Demo Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
