'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SIGNUP_URL } from '@/lib/constants/urls';
import FaqAccordion from '../../components/FaqAccordion';

interface FaqItem {
    q: string;
    a: string;
}

interface SmartPlanApprovalTnClientProps {
    country: string;
    faqs: FaqItem[];
}

export default function SmartPlanApprovalTnClient({ faqs }: SmartPlanApprovalTnClientProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const c = canvasRef.current;
        if (!c) return;
        const x = c.getContext('2d');
        if (!x) return;

        x.fillStyle = '#10373b';
        x.fillRect(0, 0, 570, 630);

        for (let i = 0; i < 570; i += 20) {
            x.strokeStyle = '#254c4d';
            x.lineWidth = 0.6;
            x.beginPath();
            x.moveTo(i, 0);
            x.lineTo(i, 630);
            x.stroke();
        }
        for (let j = 0; j < 630; j += 20) {
            x.strokeStyle = '#254c4d';
            x.lineWidth = 0.6;
            x.beginPath();
            x.moveTo(0, j);
            x.lineTo(570, j);
            x.stroke();
        }

        const line = (a: number, b: number, c2: number, d: number, col = '#a9e5de', w = 4) => {
            x.strokeStyle = col;
            x.lineWidth = w;
            x.beginPath();
            x.moveTo(a, b);
            x.lineTo(c2, d);
            x.stroke();
        };

        const rect = (a: number, b: number, w: number, h: number, col = '#a9e5de', lw = 4) => {
            x.strokeStyle = col;
            x.lineWidth = lw;
            x.strokeRect(a, b, w, h);
        };

        const label = (s: string, a: number, b: number, size = 17, col = '#b1d8d2') => {
            x.fillStyle = col;
            x.font = `${size}px monospace`;
            x.textAlign = 'center';
            x.fillText(s, a, b);
        };

        x.setLineDash([9, 6]);
        rect(55, 54, 460, 490, '#95d887', 2);
        x.setLineDash([]);
        rect(112, 113, 345, 355);
        rect(121, 122, 327, 337, '#a9e5de', 1.5);

        line(286, 113, 286, 240);
        line(112, 240, 250, 240);
        line(320, 240, 457, 240);
        line(286, 295, 286, 468);
        line(112, 345, 248, 345);
        line(321, 345, 457, 345);
        line(248, 240, 248, 345);
        line(320, 240, 320, 345);
        line(248, 240, 270, 240);
        line(302, 240, 320, 240);
        line(248, 345, 270, 345);
        line(302, 345, 320, 345);

        rect(133, 141, 85, 62, '#699e9d', 2);
        rect(133, 141, 85, 14, '#699e9d', 2);
        rect(353, 146, 81, 63, '#699e9d', 2);
        rect(353, 146, 81, 14, '#699e9d', 2);
        rect(132, 366, 82, 48, '#699e9d', 2);
        rect(132, 421, 82, 25, '#699e9d', 2);
        rect(337, 369, 95, 18, '#699e9d', 2);
        rect(414, 387, 18, 58, '#699e9d', 2);
        rect(134, 258, 68, 55, '#699e9d', 2);
        rect(341, 259, 92, 65, '#699e9d', 2);
        for (let a = 342; a < 432; a += 12) line(a, 259, a, 324, '#699e9d', 1);

        label('BEDROOM', 201, 224, 15);
        label('BEDROOM', 378, 224, 15);
        label('BATH', 199, 331, 13);
        label('STAIR', 388, 337, 13);
        label('LIVING', 201, 437, 14);
        label('KITCHEN', 382, 438, 14);
        label('HALL', 284, 288, 12);
        label('ENTRY', 285, 492, 13, '#d6f6ab');

        line(251, 468, 318, 468, '#10373b', 7);
        line(252, 468, 252, 408, '#a9e5de', 2);
        x.beginPath();
        x.strokeStyle = '#a9e5de';
        x.lineWidth = 1;
        x.arc(252, 468, 60, -Math.PI / 2, 0);
        x.stroke();

        line(55, 70, 112, 70, '#95d887', 2);
        line(55, 63, 55, 77, '#95d887', 2);
        line(112, 63, 112, 77, '#95d887', 2);
        label('SETBACK', 84, 90, 9, '#a3e49b');

        line(112, 513, 457, 513, '#92c5b9', 1.5);
        line(112, 506, 112, 520, '#92c5b9', 1.5);
        line(457, 506, 457, 520, '#92c5b9', 1.5);
        label('BUILDING OUTLINE', 284, 535, 13);

        line(55, 563, 515, 563, '#a3e49b', 2);
        line(55, 555, 55, 571, '#a3e49b', 2);
        line(515, 555, 515, 571, '#a3e49b', 2);
        label('PLOT BOUNDARY', 285, 592, 13, '#a3e49b');

        label('N', 484, 98, 16);
        line(484, 124, 484, 103, '#a3e49b', 2);
        line(484, 103, 478, 110, '#a3e49b', 2);
        line(484, 103, 490, 110, '#a3e49b', 2);
    }, []);

    return (
        <div className="bg-white text-zlendo-grey-dark font-nunito leading-[1.55] selection:bg-zlendo-teal/15 selection:text-zlendo-teal">
            <main>
                {/* 1. HERO SECTION */}
                <section className="border-t border-slate-100 py-12 overflow-hidden bg-gradient-to-b from-[#FAFAFC] to-white">
                    <div className="max-w-[1220px] mx-auto px-4 grid lg:grid-cols-[1fr_1.08fr] items-center gap-9 lg:gap-[45px]">
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55 }}
                        >
                            <div className="text-zlendo-teal text-[13px] uppercase tracking-[1.5px] font-black mb-4">
                                Smart Plan Approval
                            </div>
                            <h1 className="text-[36px] sm:text-[50px] lg:text-[62px] font-black tracking-tight leading-[1.06] text-zlendo-grey-dark">
                                Your plan review should take{' '}
                                <span className="text-zlendo-teal">minutes, not hours.</span>
                            </h1>
                            <p className="text-[17px] md:text-[19px] text-zlendo-grey-medium font-medium max-w-[530px] my-6 leading-[1.6]">
                                Already designing in AutoCAD? Stop manually cross-checking every building rule and drawing layer. Draw or upload a DXF, identify issues, and refine your plan for building plan approval—all in Zlendo Realty.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <a
                                    href={SIGNUP_URL}
                                    className="inline-flex items-center justify-center bg-zlendo-teal hover:bg-[#00a685] text-white rounded-xl px-6 py-3.5 font-black min-h-[50px] shadow-lg shadow-zlendo-teal/20 transition-all hover:-translate-y-0.5 w-full sm:w-auto"
                                >
                                    Start Designing Free
                                </a>
                                <a
                                    href="#how"
                                    className="inline-flex items-center justify-center border border-slate-200 bg-white text-zlendo-grey-dark hover:bg-slate-50 rounded-xl px-6 py-3.5 font-bold min-h-[50px] transition-all w-full sm:w-auto"
                                >
                                    See How It Works
                                </a>
                            </div>
                            <p className="text-[14px] mt-4 text-zlendo-grey-medium opacity-80">
                                Built for a faster pre-submission review. Timing depends on plan complexity and corrections.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.65, delay: 0.1 }}
                        >
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden lg:-rotate-[0.4deg]">
                                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 text-[13px] font-bold">
                                    <span className="text-zlendo-grey-dark flex items-center gap-2">
                                        <span className="text-zlendo-teal text-lg leading-none">▤</span>
                                        Residential_plan.dxf
                                    </span>
                                    <span className="text-[11px] text-zlendo-grey-medium bg-slate-100 px-2 py-1 rounded">
                                        Illustrative preview
                                    </span>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-[1.35fr_1fr] min-h-[344px]">
                                    <div className="bg-[#0d343a] flex items-center justify-center p-3">
                                        <canvas
                                            ref={canvasRef}
                                            width={570}
                                            height={630}
                                            role="img"
                                            aria-label="Illustrative CAD-style residential floor plan with rooms, plot outline and setback distances"
                                            className="w-full h-auto block"
                                        />
                                    </div>
                                    <div className="p-4 text-zlendo-grey-dark flex flex-col justify-between">
                                        <div>
                                            <h4 className="text-[15px] font-black leading-snug">Plan scrutiny report</h4>
                                            <p className="text-[11px] text-zlendo-grey-medium mt-1">Sample building-rule checks</p>
                                            <div className="my-4 divide-y divide-slate-100">
                                                <div className="py-2.5 text-[11px] flex justify-between items-center gap-2">
                                                    <span>Front setback</span>
                                                    <b className="text-[10px] rounded px-1.5 py-1 bg-emerald-50 text-emerald-700">Verified</b>
                                                </div>
                                                <div className="py-2.5 text-[11px] flex justify-between items-center gap-2">
                                                    <span>Floor space index</span>
                                                    <b className="text-[10px] rounded px-1.5 py-1 bg-emerald-50 text-emerald-700">Verified</b>
                                                </div>
                                                <div className="py-2.5 text-[11px] flex justify-between items-center gap-2">
                                                    <span>Room ventilation</span>
                                                    <b className="text-[10px] rounded px-1.5 py-1 bg-amber-50 text-amber-700">Review</b>
                                                </div>
                                                <div className="py-2.5 text-[11px] flex justify-between items-center gap-2">
                                                    <span>Site details</span>
                                                    <b className="text-[10px] rounded px-1.5 py-1 bg-slate-100 text-slate-600">Needs data</b>
                                                </div>
                                                <div className="py-2.5 text-[11px] flex justify-between items-center gap-2">
                                                    <span>Drawing layers</span>
                                                    <b className="text-[10px] rounded px-1.5 py-1 bg-emerald-50 text-emerald-700">Verified</b>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="bg-zlendo-teal rounded-lg py-2.5 px-2 text-white text-center text-[11px] font-bold">
                                            Review findings &amp; refine
                                        </div>
                                    </div>
                                </div>
                                <div className="px-4 py-2.5 text-[11px] text-zlendo-grey-medium bg-slate-50 border-t border-slate-200">
                                    A clearer view of what to fix before submission.
                                </div>
                            </div>
                            <p className="text-center text-[12px] text-zlendo-grey-medium mt-3">
                                Concept illustration of the Zlendo Realty review workflow; not an actual product screenshot.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* 2. TRUST STRIP */}
                <div className="border-y border-slate-200 py-5 bg-white">
                    <div className="max-w-[1220px] mx-auto px-5 md:px-8 flex flex-wrap gap-x-9 gap-y-3 justify-center items-center text-[14px] font-bold text-zlendo-grey-dark">
                        {[
                            'For architects & CAD professionals',
                            'Existing DXF upload',
                            'Rule checks',
                            'DXF export for portal workflow'
                        ].map((item) => (
                            <span key={item} className="inline-flex items-center gap-2">
                                <span className="text-zlendo-teal font-black">✓</span>
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* 2.5. STATE-WISE PLAN APPROVAL AVAILABILITY */}
                <section className="py-16 md:py-20 bg-[#FAFAFC] border-b border-slate-200/70">
                    <div className="max-w-[1040px] mx-auto px-5 md:px-8">
                        <div className="text-center max-w-[720px] mx-auto mb-12">
                            <div className="text-zlendo-teal text-[13px] uppercase tracking-[1.5px] font-black mb-3">
                                STATE-WISE PLAN APPROVAL
                            </div>
                            <h2 className="text-[30px] md:text-[42px] font-black tracking-tight leading-[1.1] text-zlendo-grey-dark">
                                Smarter Building Plan Approvals Across India
                            </h2>
                            <p className="text-[17px] text-zlendo-grey-medium font-medium mt-4 leading-relaxed">
                                Currently available for Tamil Nadu, with state-specific building-rule checks and DXF preparation. More Indian states coming soon.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-7 items-stretch">
                            {/* Tamil Nadu Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45 }}
                                className="bg-white rounded-3xl p-8 border-2 border-zlendo-teal shadow-sm flex flex-col justify-between space-y-6"
                            >
                                <div className="space-y-5">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> Available Now
                                    </span>
                                    <div>
                                        <h3 className="text-[28px] font-black text-zlendo-grey-dark leading-tight">Tamil Nadu</h3>
                                        <p className="text-sm text-zlendo-grey-medium font-medium mt-1">
                                            State-specific plan approval workflow
                                        </p>
                                    </div>
                                    <ul className="space-y-3 text-[15px] font-medium text-zlendo-grey-dark">
                                        {[
                                            'Building-rule checks',
                                            'Plan scrutiny and rectification',
                                            'TN SWP DXF preparation',
                                            'Drawing layer validation'
                                        ].map((item) => (
                                            <li key={item} className="flex items-center gap-2.5">
                                                <span className="text-zlendo-teal font-black">✓</span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <a
                                    href={SIGNUP_URL}
                                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-zlendo-teal hover:bg-[#00a685] text-white rounded-xl font-black text-base shadow-lg shadow-zlendo-teal/20 transition-all"
                                >
                                    Start Your Plan Review &rarr;
                                </a>
                            </motion.div>

                            {/* More Indian States Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: 0.08 }}
                                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between space-y-6"
                            >
                                <div className="space-y-5">
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-50 text-amber-700">
                                        Coming Soon
                                    </span>
                                    <div>
                                        <h3 className="text-[28px] font-black text-zlendo-grey-dark leading-tight">More Indian States</h3>
                                        <p className="text-sm text-zlendo-grey-medium font-medium mt-1">
                                            Expanding our state-wise coverage
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {['State-specific rules', 'Drawing validation', 'DXF workflows'].map((tag) => (
                                            <span key={tag} className="px-3.5 py-2 rounded-xl bg-slate-100 text-xs font-bold text-zlendo-grey-dark">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-sm text-zlendo-grey-medium font-medium">
                                        Support for additional states is planned.
                                    </p>
                                </div>
                                <div className="w-full px-6 py-4 rounded-xl border border-dashed border-slate-300 text-center text-sm font-bold text-slate-400">
                                    More states coming soon
                                </div>
                            </motion.div>
                        </div>

                        <p className="text-center mt-8 text-xs font-bold text-zlendo-grey-medium">
                            State-specific support. Smarter plan preparation.
                        </p>
                    </div>
                </section>

                {/* 3. COMPARISON SECTION */}
                <section className="py-16 md:py-22 bg-white">
                    <div className="max-w-[1220px] mx-auto px-5 md:px-8">
                        <div className="text-center max-w-[760px] mx-auto mb-10">
                            <div className="text-zlendo-teal text-[13px] uppercase tracking-[1.5px] font-black mb-3">
                                Less rework. More productive time.
                            </div>
                            <h2 className="text-[32px] md:text-[48px] font-black tracking-tight leading-[1.08] text-zlendo-grey-dark">
                                Stop checking the same drawing over and over.
                            </h2>
                            <p className="text-[18px] text-zlendo-grey-medium font-medium mt-4">
                                Spend more of your day designing buildings and less of it chasing corrections.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 border border-slate-200 rounded-2xl overflow-hidden max-w-[1010px] mx-auto shadow-sm">
                            <div className="bg-slate-50 p-7 md:p-9">
                                <h3 className="text-[24px] font-black mb-5 text-zlendo-grey-dark">The traditional CAD workflow</h3>
                                <ul className="space-y-3.5 text-zlendo-grey-medium font-medium">
                                    {[
                                        'Search through building regulations manually',
                                        'Cross-check setbacks, FSI and dimensions',
                                        'Check drawing layers and missing details one by one',
                                        'Repeat revisions and reviews before submission'
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-3">
                                            <span className="text-slate-400 font-bold">–</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-zlendo-teal/[0.06] border-t md:border-t-0 md:border-l border-slate-200 p-7 md:p-9">
                                <h3 className="text-[24px] font-black mb-5 text-zlendo-grey-dark">With Zlendo Realty</h3>
                                <ul className="space-y-3.5 text-zlendo-grey-dark font-bold">
                                    {[
                                        'Review configured building-rule checks together',
                                        'Identify issues and missing information in a report',
                                        'Refine the design and recheck findings',
                                        'Export a revised DXF for the official portal workflow'
                                    ].map((item) => (
                                        <li key={item} className="flex items-start gap-3">
                                            <span className="text-zlendo-teal font-black">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <p className="text-center mt-3.5 text-[13px] text-zlendo-grey-medium">
                            Zlendo Realty helps prepare plans for submission; statutory approval remains with the competent authority.
                        </p>
                    </div>
                </section>

                {/* 4. HOW IT WORKS */}
                <section id="how" className="py-16 md:py-22 bg-[#FAFAFC] border-y border-slate-200/70">
                    <div className="max-w-[1220px] mx-auto px-5 md:px-8">
                        <div className="text-center max-w-[760px] mx-auto mb-10">
                            <div className="text-zlendo-teal text-[13px] uppercase tracking-[1.5px] font-black mb-3">
                                How it works
                            </div>
                            <h2 className="text-[32px] md:text-[48px] font-black tracking-tight leading-[1.08] text-zlendo-grey-dark">
                                One smoother path from drawing to submission.
                            </h2>
                            <p className="text-[18px] text-zlendo-grey-medium font-medium mt-4">
                                Keep your existing CAD workflow or create your plan directly in Zlendo Realty.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-5">
                            {[
                                {
                                    icon: '▱',
                                    title: 'Draw or upload your plan',
                                    desc: 'Start a residential plan with plot, floors, rooms and site details in Zlendo Realty—or upload your existing DXF drawing.',
                                    cta: 'Start your plan',
                                    href: SIGNUP_URL
                                },
                                {
                                    icon: '✓',
                                    title: 'Know exactly what needs attention',
                                    desc: 'Review the scrutiny report with building-rule findings, drawing-format issues and missing site information.',
                                    cta: 'Explore plan checks',
                                    href: '#checks'
                                },
                                {
                                    icon: '⇩',
                                    title: 'Refine, recheck and export',
                                    desc: 'Revise your plan, run the checks again and export the DXF for the Single Window Portal process.',
                                    cta: 'Prepare your DXF',
                                    href: SIGNUP_URL
                                }
                            ].map((step) => (
                                <article
                                    key={step.title}
                                    className="bg-white border border-slate-200 rounded-2xl p-7 flex flex-col gap-3 shadow-sm"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-zlendo-teal/10 text-zlendo-teal text-[24px] font-bold grid place-items-center mb-1" aria-hidden="true">
                                        {step.icon}
                                    </div>
                                    <h3 className="text-[21px] font-black text-zlendo-grey-dark">{step.title}</h3>
                                    <p className="text-[16px] text-zlendo-grey-medium font-medium">{step.desc}</p>
                                    <a href={step.href} className="font-black text-zlendo-teal mt-auto pt-3 hover:underline">
                                        {step.cta}
                                    </a>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4.5. SMART PLAN APPROVAL WORKFLOWS */}
                <section className="py-16 md:py-22 bg-white border-b border-slate-200/70">
                    <div className="max-w-[1220px] mx-auto px-5 md:px-8">
                        <div className="text-center max-w-[780px] mx-auto mb-12">
                            <div className="text-zlendo-teal text-[13px] uppercase tracking-[1.5px] font-black mb-3">
                                SMART PLAN APPROVAL WORKFLOWS
                            </div>
                            <h2 className="text-[30px] md:text-[44px] font-black tracking-tight leading-[1.1] text-zlendo-grey-dark">
                                Three Ways to Prepare Your Building Plan for Approval
                            </h2>
                            <p className="text-[17px] text-zlendo-grey-medium font-medium mt-4 leading-relaxed">
                                Whether you are creating a new floor plan, reviewing an existing CAD drawing or correcting building-rule issues, Zlendo Realty helps you prepare your DXF for the Single Window Portal workflow.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-7">
                            {[
                                {
                                    badge: '01 · Draw & Export',
                                    title: '01 — Draw and Export a DXF',
                                    desc: 'Create a new building plan directly in the Zlendo Realty editor. Configure your plot, floors, rooms, doors, windows, stairs and site details. Run the configured building-rule checks and review the scrutiny report before exporting your DXF.',
                                    cta: 'Draw a Plan in Zlendo Realty',
                                    image: '/assets/smart-plan-approval-tn/draw-and-export-dxf.webp',
                                    alt: 'Zlendo Realty floor plan editor screenshot'
                                },
                                {
                                    badge: '02 · Upload & Check',
                                    title: '02 — Upload and Check an Existing DXF',
                                    desc: 'Already have an AutoCAD or CAD drawing? Upload your DXF to check building rules, drawing layers, formatting issues and missing site information. Identify items marked Not Satisfied or Needs Data before proceeding.',
                                    cta: 'Start a Plan Review',
                                    image: '/assets/smart-plan-approval-tn/dxf-scrutiny-report.webp',
                                    alt: 'DXF upload and scrutiny report screenshot'
                                },
                                {
                                    badge: '03 · Modify & Recheck',
                                    title: '03 — Modify, Recheck and Export',
                                    desc: 'Correct the identified issues using the Zlendo Realty editor. Complete missing information, run the checks again, review the updated scrutiny report and export your revised DXF for the official portal process.',
                                    cta: 'Refine Your Plan',
                                    image: '/assets/Home-Page/3d-export-toolkit.webp',
                                    alt: 'Corrected plan and DXF export screenshot'
                                }
                            ].map((card, idx) => (
                                <motion.article
                                    key={card.badge}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -5 }}
                                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                                    className="bg-[#FAFAFC] border border-slate-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all"
                                >
                                    <div className="space-y-4">
                                        <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-slate-200">
                                            <img
                                                src={card.image}
                                                alt={card.alt}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                        <span className="inline-block text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-zlendo-teal/10 text-zlendo-teal">
                                            {card.badge}
                                        </span>
                                        <h3 className="text-[20px] font-black text-zlendo-grey-dark leading-snug">
                                            {card.title}
                                        </h3>
                                        <p className="text-[15px] text-zlendo-grey-medium font-medium leading-relaxed">
                                            {card.desc}
                                        </p>
                                    </div>
                                    <div className="pt-6">
                                        <a
                                            href={SIGNUP_URL}
                                            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-zlendo-teal hover:bg-[#00a685] text-white rounded-xl font-black text-sm shadow-md shadow-zlendo-teal/15 transition-colors"
                                        >
                                            {card.cta} <ArrowRight className="w-4 h-4" />
                                        </a>
                                    </div>
                                </motion.article>
                            ))}
                        </div>

                        <p className="text-center mt-8 text-[13px] font-medium text-zlendo-grey-medium">
                            Zlendo Realty supports pre-submission plan review and DXF preparation. Final statutory building plan approval remains with the competent authority.
                        </p>
                    </div>
                </section>

                {/* 5. PRE-SUBMISSION CHECKS & REPORT */}
                <section id="checks" className="py-16 md:py-22 bg-white">
                    <div className="max-w-[1220px] mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
                        <div>
                            <div className="text-zlendo-teal text-[13px] uppercase tracking-[1.5px] font-black mb-3">
                                Checks that save you effort
                            </div>
                            <h2 className="text-[32px] md:text-[48px] font-black tracking-tight leading-[1.08] text-zlendo-grey-dark mb-4">
                                Catch issues before they become costly rework.
                            </h2>
                            <p className="text-[18px] text-zlendo-grey-medium font-medium mb-6">
                                Know what needs your attention before you submit, instead of checking every detail from scratch.
                            </p>
                            <div className="divide-y divide-slate-200">
                                <article className="pb-5">
                                    <h3 className="text-[21px] font-black mb-1.5 text-zlendo-grey-dark">Building-rule checks</h3>
                                    <p className="text-[16px] text-zlendo-grey-medium font-medium">
                                        Review applicable setbacks, FSI, building height, room dimensions, ventilation, stairs and parking.
                                    </p>
                                </article>
                                <article className="py-5">
                                    <h3 className="text-[21px] font-black mb-1.5 text-zlendo-grey-dark">Drawing-format checks</h3>
                                    <p className="text-[16px] text-zlendo-grey-medium font-medium">
                                        Review layers, closed outlines, dimensions and required plan details against your application information.
                                    </p>
                                </article>
                                <article className="pt-5">
                                    <h3 className="text-[21px] font-black mb-1.5 text-zlendo-grey-dark">Actionable scrutiny report</h3>
                                    <p className="text-[16px] text-zlendo-grey-medium font-medium">
                                        See verified items, issues, missing data, suggestions and non-applicable checks in one place.
                                    </p>
                                </article>
                            </div>
                        </div>

                        <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-lg">
                            <div className="bg-zlendo-teal/10 px-6 py-5 flex justify-between items-center gap-2">
                                <div>
                                    <h3 className="text-[20px] font-black text-zlendo-grey-dark">Pre-submission review</h3>
                                    <p className="text-[13px] text-zlendo-grey-medium">Illustrative report</p>
                                </div>
                                <span className="text-[11px] px-2.5 py-1 rounded-full font-bold bg-emerald-100 text-emerald-700">
                                    Review results
                                </span>
                            </div>
                            <table className="w-full text-left border-collapse text-[14px]">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200">
                                        <th className="px-4 py-3.5 text-[12px] text-zlendo-grey-medium font-bold">Check</th>
                                        <th className="px-4 py-3.5 text-[12px] text-zlendo-grey-medium font-bold">Finding</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    <tr>
                                        <td className="px-4 py-4 font-bold text-zlendo-grey-dark">Setbacks</td>
                                        <td className="px-4 py-4">
                                            <span className="text-[11px] px-2.5 py-1 rounded-full font-bold bg-emerald-50 text-emerald-700">Verified</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-4 font-bold text-zlendo-grey-dark">Building height</td>
                                        <td className="px-4 py-4">
                                            <span className="text-[11px] px-2.5 py-1 rounded-full font-bold bg-emerald-50 text-emerald-700">Verified</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-4 font-bold text-zlendo-grey-dark">Parking layout</td>
                                        <td className="px-4 py-4">
                                            <span className="text-[11px] px-2.5 py-1 rounded-full font-bold bg-slate-100 text-slate-600">Needs data</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-4 font-bold text-zlendo-grey-dark">Room ventilation</td>
                                        <td className="px-4 py-4">
                                            <span className="text-[11px] px-2.5 py-1 rounded-full font-bold bg-amber-50 text-amber-700">Not satisfied</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-4 font-bold text-zlendo-grey-dark">DXF layer setup</td>
                                        <td className="px-4 py-4">
                                            <span className="text-[11px] px-2.5 py-1 rounded-full font-bold bg-emerald-50 text-emerald-700">Verified</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            <small className="block p-4 text-zlendo-grey-medium text-[12px] leading-relaxed">
                                Sample findings only. Applicable checks depend on site, project use and configured rules. Confirm current amendments and local requirements with your registered professional.
                            </small>
                        </div>
                    </div>
                </section>

                {/* 6. FINAL CTA */}
                <section className="py-16 bg-zlendo-teal text-white">
                    <div className="container-custom px-6 text-center max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                            Finish the drawing. Cut down repetitive checks.
                        </h2>
                        <p className="text-xl opacity-90 mb-8 font-medium">
                            Give your next residential plan a smarter pre-submission review with Zlendo Realty.
                        </p>
                        <a
                            href={SIGNUP_URL}
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-zlendo-teal rounded-xl font-black text-lg hover:scale-105 transition-transform shadow-xl"
                        >
                            Start Designing Free <ArrowRight className="w-5 h-5" />
                        </a>
                    </div>
                </section>

                {/* 7. FAQ */}
                <section id="faq" className="py-16 bg-white">
                    <div className="container-custom px-6 max-w-3xl mx-auto">
                        <h2 className="text-3xl font-black text-center text-zlendo-grey-dark mb-8">
                            Frequently asked questions
                        </h2>
                        <FaqAccordion faqs={faqs} />
                    </div>
                </section>
            </main>
        </div>
    );
}
