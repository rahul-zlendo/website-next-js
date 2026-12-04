'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Zap,
    CheckCircle2,
    ArrowRight,
    UploadCloud,
    Layers,
    Download,
    MessageSquare,
    MousePointerClick,
    ChevronDown,
    Info,
    Sparkles,
    ShieldCheck
} from 'lucide-react';
import { SIGNUP_URL } from '@/lib/constants/urls';
import JsonLd from '@/components/common/JsonLd';

const RENDER_TIERS = [
    {
        tier: 'Standard Preview',
        resolution: '1080p (Full HD)',
        processingTime: '~15–30 seconds',
        sceneComplexity: 'Single room or draft lighting check',
        availability: '14-day free trial & all paid plans',
        rights: 'Personal evaluation (watermarked on trial)'
    },
    {
        tier: '4K Ultra-HD',
        resolution: '3840 × 2160 (4K)',
        processingTime: '~1–2 minutes',
        sceneComplexity: 'Full interiors, exteriors & PBR reflections',
        availability: 'Paid plans ($19/mo+)',
        rights: 'Watermark-free + full commercial rights'
    },
    {
        tier: '8K Presentation',
        resolution: '7680 × 4320 (8K)',
        processingTime: '~3–5 minutes',
        sceneComplexity: 'Large-format print & multi-light scenes',
        availability: 'Pro & Enterprise plans',
        rights: 'Watermark-free + full commercial rights'
    }
];

const FAQS = [
    {
        q: 'What file formats and inputs are currently supported?',
        a: 'You can render directly from any 3D project created in Zlendo Realty’s Floor Planner, or upload 2D floor plans and sketches in JPG, PNG, or PDF format to convert into 3D first. Direct native imports for DWG, SketchUp, Revit, Archicad, and Rhino are planned and not yet supported—export those layouts as PDF or PNG to bring them into Zlendo Realty.'
    },
    {
        q: 'How long do renders take, and why do times vary?',
        a: 'Cloud render times depend on target resolution, scene complexity, and queue load: Standard 1080p previews typically complete in ~15–30 seconds, 4K Ultra-HD renders take ~1–2 minutes, and 8K presentation renders take ~3–5 minutes. Because processing runs on our cloud servers, you do not need a dedicated GPU.'
    },
    {
        q: 'What is included in the 14-day free trial, and what are the commercial rights?',
        a: 'The 14-day free trial includes standard 1080p cloud previews and 1 active project with no credit card required (for personal evaluation). Watermark-free 4K and 8K downloads with full commercial usage rights for client presentations and marketing require an active paid plan starting at $19/month (see /plans).'
    },
    {
        q: 'What can AI prompt edits change, and what are their limits?',
        a: 'Prompt edits let you swap surface materials (e.g., oak to walnut flooring), adjust lighting mood (warm evening sconces vs. daylight), and restyle furniture on existing geometry. Structural changes—such as moving load-bearing walls, resizing rooms, or changing window openings—should be edited in the 3D Floor Planner.'
    },
    {
        q: 'Is the lighting physically measured for engineering?',
        a: 'Our cloud engine simulates shadows, reflections, and global illumination for photorealistic visual presentation. It is a design visualization tool rather than an engineered photometric lux or thermal energy calculation.'
    }
];

export default function RealisticRendersPage() {
    const [activeFaq, setActiveFaq] = useState<number | null>(0);

    const softwareApplicationSchema = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'Zlendo Realty Realistic Renders',
        applicationCategory: 'DesignApplication',
        applicationSubCategory: 'Photorealistic Rendering Software',
        operatingSystem: 'Web',
        url: 'https://zlendorealty.com/products/realistic-renders',
        description:
            'Cloud-based AI architectural rendering software for 1080p, 4K, and 8K interior and exterior visualizations with PBR materials and daylight previews.',
        image: 'https://zlendorealty.com/images/products/luxury-modern-interior.webp',
        softwareVersion: '1.0',
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
            description:
                '14-day free trial with standard 1080p cloud previews and 1 active project (no credit card required). Paid plans with 4K/8K watermark-free exports and commercial rights start at $19/mo (see /plans).'
        },
        creator: { '@type': 'Organization', name: 'Zlendo Realty', url: 'https://zlendorealty.com' },
        publisher: { '@type': 'Organization', name: 'Zlendo Realty', url: 'https://zlendorealty.com' },
        featureList: [
            'Cloud-based 1080p, 4K, and 8K architectural rendering',
            'Direct Zlendo 3D Floor Planner integration',
            'JPG, PNG, and PDF 2D-to-3D render workflow',
            'PBR material and texture customization',
            'Directional daylight and evening lighting simulation',
            'AI prompt-based material and furniture restyling'
        ]
    };

    const faqSchema = {
        '@context': 'https://schema.org/',
        '@type': 'FAQPage',
        name: 'Realistic Renders - Frequently Asked Questions',
        mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a
            }
        }))
    };

    return (
        <div className="min-h-screen bg-white text-[#222222] font-nunito selection:bg-zlendo-teal/20 selection:text-zlendo-teal">
            <JsonLd schema={softwareApplicationSchema} />
            <JsonLd schema={faqSchema} />

            <main>
                {/* 1. HERO SECTION */}
                <section className="relative pt-10 pb-20 overflow-hidden bg-[#FAFAFC]">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-zlendo-teal/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4 pointer-events-none" />

                    <div className="container-custom px-4 relative z-20">
                        <div className="grid lg:grid-cols-2 gap-14 items-center">
                            <div className="max-w-2xl space-y-7">
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-black/5 bg-white shadow-sm"
                                >
                                    <Sparkles className="w-4 h-4 text-zlendo-teal" />
                                    <span className="text-xs font-black uppercase tracking-widest text-[#555]">
                                        Cloud Architectural Rendering · Web-Based
                                    </span>
                                </motion.div>

                                <motion.h1
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-4xl md:text-5xl lg:text-6xl font-black text-[#111] leading-[1.06] tracking-tight"
                                >
                                    Photorealistic AI <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-zlendo-teal to-blue-600">
                                        Architectural Rendering.
                                    </span>
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 }}
                                    className="text-lg md:text-xl text-[#555] font-medium leading-relaxed"
                                >
                                    Generate 1080p cloud previews in ~15–30 seconds and production 4K or 8K stills in ~1–5 minutes—directly in your browser with zero local GPU hardware required.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="grid sm:grid-cols-2 gap-3.5 pb-2"
                                >
                                    {[
                                        'Runs in any modern browser',
                                        '1080p previews in ~15–30s',
                                        '4K (~1–2m) & 8K (~3–5m) tiers',
                                        'Commercial rights on paid plans'
                                    ].map((text, i) => (
                                        <div key={i} className="flex items-center gap-2 text-base font-bold text-[#444]">
                                            <CheckCircle2 className="w-5 h-5 text-zlendo-teal shrink-0" />
                                            {text}
                                        </div>
                                    ))}
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="space-y-3"
                                >
                                    <div className="flex flex-wrap gap-4">
                                        <a
                                            href={SIGNUP_URL}
                                            className="inline-flex items-center justify-center px-8 py-4 bg-[#111111] text-white rounded-xl font-bold text-lg hover:bg-[#333] transition-all gap-3 shadow-[0_20px_40px_rgba(0,0,0,0.1)]"
                                        >
                                            Start 14-Day Free Trial <ArrowRight className="w-5 h-5" />
                                        </a>
                                        <Link
                                            href="/plans"
                                            className="inline-flex items-center justify-center px-6 py-4 bg-white text-[#111] border border-black/10 rounded-xl font-bold text-base hover:bg-slate-50 transition-colors"
                                        >
                                            View Plans &amp; Rights
                                        </Link>
                                    </div>
                                    <p className="text-xs font-bold text-slate-500">
                                        14-day free trial: standard 1080p previews &amp; 1 active project (no credit card). Paid plans ($19/mo+) unlock 4K/8K watermark-free downloads &amp; commercial rights.
                                    </p>
                                </motion.div>
                            </div>

                            {/* Hero Visual */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.9 }}
                                className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-black/[0.03]"
                            >
                                <img
                                    src="/images/products/luxury-modern-interior.webp"
                                    className="w-full aspect-[4/3] object-cover"
                                    alt="Photorealistic 4K interior architectural render generated with Zlendo Realty"
                                />
                                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-black/5 flex items-center gap-2 shadow-lg">
                                    <div className="w-2 h-2 rounded-full bg-zlendo-teal animate-pulse" />
                                    <span className="text-xs font-black text-[#111] uppercase tracking-wider">4K Cloud Render · ~1–2 min</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 2. SUPPORTED INPUTS & WORKFLOW COMPATIBILITY (P11-05) */}
                <section className="py-12 bg-white border-b border-black/[0.05]">
                    <div className="container-custom px-4 max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-6 items-center bg-[#FAFAFC] p-6 md:p-8 rounded-3xl border border-black/5">
                            <div>
                                <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal block mb-1.5">
                                    Live Supported Inputs
                                </span>
                                <h2 className="text-xl font-black text-[#111] mb-2">
                                    Zlendo 3D Projects + JPG, PNG &amp; PDF Plans
                                </h2>
                                <p className="text-sm text-[#555] font-medium leading-relaxed">
                                    Render directly from your Zlendo Floor Planner project, or upload JPG, PNG, or PDF floor plans to convert into 3D before rendering.
                                </p>
                            </div>
                            <div className="bg-white p-5 rounded-2xl border border-black/5">
                                <span className="text-xs font-black uppercase tracking-widest text-amber-600 block mb-1.5">
                                    Planned / External CAD Note
                                </span>
                                <p className="text-sm text-[#555] font-medium leading-relaxed">
                                    Direct native imports for <strong>DWG, SketchUp, Revit, Archicad, and Rhino</strong> are not yet live. Export 2D sheets as PDF or PNG to bring them into Zlendo Realty today.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. RENDER TIER & PROCESSING TABLE (P11-03 & P11-07) */}
                <section className="py-24 bg-white">
                    <div className="container-custom px-4 max-w-6xl mx-auto">
                        <div className="text-center mb-14 max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-black text-[#111] mb-4">
                                Resolution, Processing Time &amp; Rights
                            </h2>
                            <p className="text-[#666] text-lg font-medium">
                                Transparent cloud render tiers aligned across all regions. Processing times vary by scene lighting complexity and cloud queue load.
                            </p>
                        </div>

                        <div className="overflow-x-auto rounded-[2rem] border border-black/[0.06] shadow-sm bg-white mb-16">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-[#FAFAFC] border-b border-black/[0.06]">
                                        <th className="p-6 text-sm font-black uppercase tracking-wider text-[#111]">Render Tier</th>
                                        <th className="p-6 text-sm font-black uppercase tracking-wider text-[#111]">Output Resolution</th>
                                        <th className="p-6 text-sm font-black uppercase tracking-wider text-[#111]">Typical Time</th>
                                        <th className="p-6 text-sm font-black uppercase tracking-wider text-[#111]">Plan Availability</th>
                                        <th className="p-6 text-sm font-black uppercase tracking-wider text-[#111]">Watermark &amp; Rights</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-black/[0.05] text-sm">
                                    {RENDER_TIERS.map((row, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                                            <td className="p-6 font-black text-[#111]">{row.tier}</td>
                                            <td className="p-6 font-bold text-zlendo-teal">{row.resolution}</td>
                                            <td className="p-6 font-bold text-[#333]">{row.processingTime}</td>
                                            <td className="p-6 font-medium text-[#555]">{row.availability}</td>
                                            <td className="p-6 font-medium text-[#555]">{row.rights}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Sample Project Input -> Output (P11-09) */}
                        <div className="bg-[#FAFAFC] rounded-[2.5rem] p-8 md:p-10 border border-black/5">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                                <div>
                                    <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal block mb-1">
                                        Sample Project Output
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-black text-[#111]">
                                        From 2D Floor Plan Input to 4K Render
                                    </h3>
                                </div>
                                <div className="flex flex-wrap gap-2 text-xs font-bold">
                                    <span className="px-3 py-1.5 rounded-lg bg-white border border-black/10 text-[#333]">Resolution: 3840 × 2160 (4K)</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white border border-black/10 text-[#333]">Elapsed: 1 min 45 sec</span>
                                    <span className="px-3 py-1.5 rounded-lg bg-white border border-black/10 text-[#333]">Materials: Matte Oak &amp; Warm 3000K</span>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-white p-4 rounded-2xl border border-black/5">
                                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 mb-3">
                                        <img
                                            src="/assets/2d-to-3d/before-plan.webp"
                                            alt="2D floor plan input uploaded to Zlendo Realty"
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="text-xs font-black uppercase tracking-wider text-slate-400">Input · 2D Plan (PNG/PDF or Floor Planner)</div>
                                </div>
                                <div className="bg-white p-4 rounded-2xl border border-black/5">
                                    <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 mb-3">
                                        <img
                                            src="/assets/2d-to-3d/after-render.webp"
                                            alt="Rendered 3D residential visualization generated from floor plan"
                                            className="w-full h-full object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="text-xs font-black uppercase tracking-wider text-zlendo-teal">Output · Cloud 3D Render (4K Export on Paid Plans)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. WORKFLOW SECTION (Steps) */}
                <section className="py-24 bg-[#FAFAFC] border-y border-black/5">
                    <div className="container-custom px-4 text-center">
                        <h2 className="text-3xl md:text-5xl font-black mb-16 text-[#111]">How it works</h2>
                        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                            {[
                                {
                                    icon: UploadCloud,
                                    title: '1. Open or Upload',
                                    desc: 'Open a Zlendo 3D Floor Planner project directly, or upload a JPG, PNG, or PDF floor plan to convert into 3D.'
                                },
                                {
                                    icon: Layers,
                                    title: '2. Style & Light',
                                    desc: 'Select a design preset or refine finishes and lighting mood with text prompts.'
                                },
                                {
                                    icon: Download,
                                    title: '3. Export',
                                    desc: 'Preview 1080p stills on trial (~15–30s) or export watermark-free 4K/8K renders on paid plans.'
                                }
                            ].map((s, i) => (
                                <div key={i} className="space-y-5 flex flex-col items-center">
                                    <div className="w-20 h-20 rounded-3xl bg-white shadow-xl flex items-center justify-center text-zlendo-teal border border-black/[0.02]">
                                        <s.icon className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-black text-[#111]">{s.title}</h3>
                                    <p className="text-[#666] font-medium leading-relaxed max-w-xs">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 5. INTERACTIVE EDITOR PREVIEW & PROMPT LIMITS (P11-06) */}
                <section className="py-24 bg-white">
                    <div className="container-custom px-4 md:px-8">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <h2 className="text-4xl md:text-5xl font-black leading-tight text-[#111]">
                                    Change finishes with <br />
                                    <span className="text-zlendo-teal">AI Prompt Edits.</span>
                                </h2>
                                <p className="text-lg text-[#555] font-medium leading-relaxed">
                                    Swap surface textures, adjust ambient lighting, or restyle furniture on your existing 3D camera view using plain-English prompts.
                                </p>

                                <div className="space-y-4">
                                    {[
                                        '"Change the floor to dark oak hardwood"',
                                        '"Add warm 3000K ambient sconce lighting"',
                                        '"Swap the sofa for a modern mid-century style"',
                                        '"Make the walls off-white matte plaster"'
                                    ].map((prompt, i) => (
                                        <div key={i} className="flex items-center gap-4 bg-[#FAFAFC] p-4 rounded-xl border border-black/5">
                                            <div className="w-8 h-8 rounded-lg bg-zlendo-teal/10 flex items-center justify-center text-zlendo-teal shrink-0">
                                                <MessageSquare className="w-4 h-4" />
                                            </div>
                                            <p className="font-bold text-[#111] italic text-sm md:text-base">{prompt}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200/70 flex items-start gap-3 text-xs text-amber-900 leading-relaxed">
                                    <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                                    <div>
                                        <strong>Prompt Edit Scope &amp; Limits:</strong> Prompt edits modify materials, lighting mood, and decor styling on existing geometry. For structural wall moves, exact room dimensions, or doorway resizing, edit the layout in the Floor Planner first.
                                    </div>
                                </div>
                            </div>

                            <div className="relative group">
                                <div className="relative rounded-[2.5rem] overflow-hidden border border-black/5 bg-slate-900 shadow-2xl">
                                    <img
                                        src="/images/products/ai-inpainting-dashboard.webp"
                                        className="w-full h-full object-cover"
                                        alt="Zlendo Realty AI Prompt Edit Dashboard"
                                        loading="lazy"
                                    />
                                    <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border border-black/5 flex items-center gap-2.5">
                                        <div className="w-7 h-7 rounded-md bg-zlendo-teal flex items-center justify-center text-white">
                                            <MousePointerClick className="w-4 h-4" />
                                        </div>
                                        <span className="text-xs font-black text-[#111] uppercase tracking-wider">Material &amp; Lighting Edit</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. FINAL CTA BLOCK */}
                <section className="py-20 bg-white">
                    <div className="container-custom px-4 md:px-8">
                        <div className="relative rounded-[3rem] bg-[#111] text-white p-10 md:p-20 text-center overflow-hidden">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[150%] bg-[radial-gradient(circle_at_50%_0%,rgba(0,191,154,0.15)_0%,transparent_60%)] pointer-events-none" />

                            <h2 className="text-3xl md:text-5xl font-black mb-6 relative z-10 leading-[1.1]">
                                Cloud architectural rendering, <br className="hidden md:block" /> built for every device.
                            </h2>
                            <p className="text-lg text-[#aaa] mb-10 relative z-10 font-medium max-w-2xl mx-auto">
                                Start a 14-day free trial with 1080p previews and 1 active project—or upgrade to paid plans from $19/mo for watermark-free 4K/8K exports and full commercial rights.
                            </p>

                            <div className="relative z-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                                <a
                                    href={SIGNUP_URL}
                                    className="w-full sm:w-auto px-10 py-4 bg-zlendo-teal text-white rounded-xl font-black text-lg hover:bg-[#00a685] transition-all shadow-[0_10px_30px_rgba(0,191,154,0.3)]"
                                >
                                    Start 14-Day Free Trial
                                </a>
                                <Link
                                    href="/plans"
                                    className="w-full sm:w-auto px-10 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold text-lg hover:bg-white/15 transition-colors flex items-center justify-center gap-2"
                                >
                                    <ShieldCheck className="w-5 h-5 text-zlendo-teal" /> Compare Commercial Plans
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. FAQs (P11-08: Accessible DOM rendering matched 1:1 with FAQPage JSON-LD) */}
                <section className="py-20 bg-white">
                    <div className="container-custom px-6 max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-5xl font-black text-[#111]">Frequently Asked Questions</h2>
                        </div>
                        <div className="space-y-4">
                            {FAQS.map((faq, i) => {
                                const isOpen = activeFaq === i;
                                return (
                                    <div key={i} className="border border-black/[0.06] rounded-3xl overflow-hidden bg-white transition-colors">
                                        <button
                                            type="button"
                                            id={`rr-faq-btn-${i}`}
                                            aria-expanded={isOpen}
                                            aria-controls={`rr-faq-panel-${i}`}
                                            onClick={() => setActiveFaq(isOpen ? null : i)}
                                            className="w-full px-6 md:px-8 py-6 flex items-center justify-between gap-4 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-zlendo-teal"
                                        >
                                            <span className="text-lg md:text-xl font-bold text-[#111] group-hover:text-zlendo-teal transition-colors">{faq.q}</span>
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? 'bg-zlendo-teal text-white' : 'bg-black/5 text-[#666]'}`}>
                                                <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                                            </div>
                                        </button>
                                        <div
                                            id={`rr-faq-panel-${i}`}
                                            role="region"
                                            aria-labelledby={`rr-faq-btn-${i}`}
                                            hidden={!isOpen}
                                        >
                                            <p className="px-6 md:px-8 pb-7 text-[#555] text-base md:text-lg font-medium leading-relaxed">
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
