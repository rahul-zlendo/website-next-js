'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Sun,
    Moon,
    Camera,
    Image as ImageIcon,
    Sliders,
    Monitor,
    Layers,
    Clock,
    CheckCircle2,
    ArrowRight,
    Play,
    ChevronDown,
    Sparkles,
    Info,
    ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';
import { LOGIN_URL, SIGNUP_URL } from '@/lib/constants/urls';

interface RealisticRendersClientProps {
    cms: any;
    country?: string;
    resolvedFaqs: any[];
}

const IconMapper: { [key: string]: any } = {
    Monitor,
    ImageIcon,
    Sliders
};

const DayImg = '/assets/realistic-renders/day_render.webp';
const NightImg = '/assets/realistic-renders/night_render.webp';

export default function RealisticRendersClient({ cms, country = 'in', resolvedFaqs }: RealisticRendersClientProps) {
    const [timeOfDay, setTimeOfDay] = useState<'morning' | 'day' | 'evening' | 'night'>('day');
    const [activeFaq, setActiveFaq] = useState<number | null>(0);
    const isGlobal = country === 'global';
    const plansPath = isGlobal ? '/plans' : `/${country}/plans`;

    // Lighting simulation data
    const lightingStates = {
        morning: {
            bg: 'bg-orange-50',
            accent: 'text-orange-500',
            desc: 'Soft, warm morning light entering from the East.',
            img: cms?.morningImage || '/assets/realistic-renders/morning.webp'
        },
        day: {
            bg: 'bg-blue-50',
            accent: 'text-blue-500',
            desc: 'Bright, neutral daylight for true color accuracy.',
            img: cms?.dayImage || DayImg
        },
        evening: {
            bg: 'bg-amber-50',
            accent: 'text-amber-600',
            desc: 'Golden hour warmth with dramatic long shadows.',
            img: cms?.eveningImage || '/assets/realistic-renders/evening.webp'
        },
        night: {
            bg: 'bg-slate-900',
            accent: 'text-purple-400',
            desc: 'Artificial lighting ambience and exterior glow.',
            img: cms?.nightImage || NightImg
        }
    };

    const photoFeatures = cms?.photoFeatures || [
        { title: 'Physically Based Materials', desc: 'Imperfections, roughness, and reflection mapped accurately.' },
        { title: 'Global Illumination', desc: 'Light bounces naturally off walls and floors.' },
        { title: 'Depth of Field', desc: 'Cinematic focus blurring for artistic compositions.' }
    ];

    const cameraCards = cms?.cameraCards || [
        { title: 'Human Eye-Level', desc: 'Experience the room as if walking through it.', image: '/assets/realistic-renders/human-eye-level.webp', alt: 'Human eye-level perspective of interior home design visualization' },
        { title: 'Wide Angle', desc: 'Capture the full scale of small spaces easily.', image: '/assets/realistic-renders/wide-angle.webp', alt: 'Wide-angle view of residential architecture and interior layout' },
        { title: 'Top-Down Plan', desc: 'Understand flow and furniture layout clearly.', image: '/assets/realistic-renders/top-down.webp', alt: 'Top-down architectural floor plan layout visualization' }
    ];

    const qualityTiers = cms?.qualityTiers || [
        {
            title: 'Standard Preview',
            resolution: '1080p (Full HD)',
            time: '~15–30 Seconds',
            useCase: 'Quick layout & lighting checks · 14-day trial (watermarked)',
            iconName: 'Monitor'
        },
        {
            title: '4K Ultra-HD',
            resolution: '3840 × 2160 (4K)',
            time: '~1–2 Minutes',
            useCase: isGlobal ? 'Watermark-free + commercial rights ($19/mo+)' : 'Watermark-free + commercial rights (₹499/mo+)',
            iconName: 'ImageIcon'
        },
        {
            title: '8K Presentation',
            resolution: '7680 × 4320 (8K)',
            time: '~3–5 Minutes',
            useCase: 'Large-format marketing & print · Pro/Enterprise plans',
            iconName: 'Sliders'
        }
    ];

    const audienceRoles = cms?.audienceRoles || [
        { role: 'Homeowners', desc: 'Secure peace of mind before buying expensive materials.' },
        { role: 'Architects', desc: 'Win client approvals faster with undeniable visuals.' },
        { role: 'Interior Designers', desc: 'Showcase mood, lighting, and texture accurately.' },
        { role: 'Builders & Developers', desc: 'Sell pre-construction properties with 8K visuals.' }
    ];

    return (
        <div className={`font-nunito transition-colors duration-700 ${timeOfDay === 'night' ? 'bg-slate-950 text-white' : 'bg-white text-zlendo-grey-dark'}`}>
            <main>
                {/* 1. HERO SECTION */}
                <section className="relative min-h-[auto] lg:min-h-[90vh] flex items-center pt-8 lg:pt-8 pb-8 lg:pb-0 overflow-hidden text-center">
                    <div className="absolute inset-0 z-0 transition-opacity duration-1000">
                        <img
                            src={cms?.heroImage || "/assets/realistic-renders/hero-renders.webp"}
                            className={`w-full h-full object-cover transition-all duration-1000 ${timeOfDay === 'night' ? 'opacity-30' : 'opacity-100'}`}
                            alt="AI-based online tool for home interior design and visualization"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-b ${timeOfDay === 'night' ? 'from-slate-950/80 via-slate-950/60 to-slate-950' : 'from-white/90 via-white/40 to-white/90'}`} />
                    </div>

                    <div className="container-custom px-4 relative z-10 w-full">
                        <div className="max-w-4xl mx-auto text-center py-8 lg:py-12 px-6 lg:px-8 rounded-[40px] bg-white/5 backdrop-blur-[4px] border border-white/10 shadow-2xl shadow-black/5">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-black/5 shadow-sm mb-8 mx-auto"
                            >
                                <Sparkles className="w-4 h-4 text-zlendo-teal animate-pulse" />
                                <span className="text-xs font-black uppercase tracking-widest text-zlendo-grey-dark">{cms?.heroBadge || 'Next-Gen Rendering Engine'}</span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-[28px] md:text-[42px] lg:text-[56px] font-black leading-[1.05] tracking-tight mb-8 drop-shadow-sm"
                            >
                                {cms?.heroTitle || 'See Your Home'}<br />
                                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${timeOfDay === 'night' ? 'from-purple-400 to-blue-400' : 'from-zlendo-teal to-blue-600'}`}>
                                    {cms?.heroTitleHighlight || 'The Way It Will Really Look.'}
                                </span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className={`text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-sm ${timeOfDay === 'night' ? 'text-slate-300' : 'text-zlendo-grey-medium'}`}
                            >
                                {cms?.heroDesc || 'Experience 8K photorealism with intelligent light simulation. No guesswork—just crystal clear, emotional visuals.'}
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="space-y-4"
                            >
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <a
                                        href={SIGNUP_URL}
                                        className={`px-10 py-5 rounded-2xl font-black text-xl shadow-2xl hover:scale-105 transition-all flex items-center gap-2 ${timeOfDay === 'night' ? 'bg-white text-slate-900' : 'bg-zlendo-teal text-white shadow-zlendo-teal/30'}`}
                                    >
                                        {cms?.heroCtaLabel || 'Start 14-Day Free Trial'} <ArrowRight className="w-5 h-5" />
                                    </a>
                                    <Link
                                        href={plansPath}
                                        className={`px-10 py-5 rounded-2xl font-bold text-xl border hover:bg-white/10 transition-all flex items-center gap-2 ${timeOfDay === 'night' ? 'text-white border-white/20' : 'bg-white text-zlendo-grey-dark border-slate-200'}`}
                                    >
                                        <ShieldCheck className="w-5 h-5 text-zlendo-teal" /> {cms?.heroSecondaryCtaLabel || 'View Plans & Rights'}
                                    </Link>
                                </div>
                                <p className={`text-xs font-bold ${timeOfDay === 'night' ? 'text-slate-300' : 'text-slate-600'}`}>
                                    {isGlobal
                                        ? '14-day free trial: 1080p previews & 1 active project (no card). Paid plans ($19/mo+) unlock watermark-free 4K/8K exports & commercial rights.'
                                        : '14-day free trial: 1080p previews & 1 active project (no card). Paid India plans (₹499/mo+) unlock watermark-free 4K/8K exports & commercial rights.'}
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 1.5. SUPPORTED INPUTS & COMPATIBILITY (P12-05) */}
                <section className={`py-10 border-b ${timeOfDay === 'night' ? 'bg-slate-900 border-white/10' : 'bg-slate-50 border-slate-200/60'}`}>
                    <div className="container-custom px-4 max-w-6xl mx-auto">
                        <div className={`grid md:grid-cols-2 gap-6 items-center p-6 md:p-8 rounded-3xl border ${timeOfDay === 'night' ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200/80 shadow-sm'}`}>
                            <div>
                                <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal block mb-1.5">
                                    Live Supported Inputs
                                </span>
                                <h2 className="text-xl font-black mb-2">
                                    Zlendo 3D Projects + JPG, PNG &amp; PDF Plans
                                </h2>
                                <p className={`text-sm font-medium leading-relaxed ${timeOfDay === 'night' ? 'text-slate-300' : 'text-slate-600'}`}>
                                    Render directly from your Zlendo 3D Floor Planner project, or upload JPG, PNG, or PDF floor plans to convert into 3D before rendering.
                                </p>
                            </div>
                            <div className={`p-5 rounded-2xl border ${timeOfDay === 'night' ? 'bg-amber-500/10 border-amber-400/20' : 'bg-amber-50/70 border-amber-200/70'}`}>
                                <span className={`text-xs font-black uppercase tracking-widest block mb-1.5 ${timeOfDay === 'night' ? 'text-amber-300' : 'text-amber-700'}`}>
                                    Planned / External CAD Note
                                </span>
                                <p className={`text-sm font-medium leading-relaxed ${timeOfDay === 'night' ? 'text-amber-100' : 'text-amber-900'}`}>
                                    Direct native imports for <strong>DWG, SketchUp, Revit, Archicad, and Rhino</strong> are planned and not yet live. Export 2D drawings as PDF or PNG to bring them into Zlendo Realty today.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 2. TRUE PHOTOREALISM */}
                <section className={`py-12 lg:py-20 overflow-hidden ${timeOfDay === 'night' ? 'bg-slate-900' : 'bg-white'}`}>
                    <div className="container-custom px-4">
                        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="relative"
                            >
                                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] -z-10" />
                                <div className="rounded-[40px] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] relative group">
                                    <img
                                        src={cms?.photoImage || "/assets/realistic-renders/realistic-photo.webp"}
                                        alt="Photorealistic living room interior with modern decor"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 text-white text-center">
                                        <div className="text-xs font-bold uppercase tracking-widest opacity-80 mb-1">Material Quality</div>
                                        <div className="font-black text-xl">Velvet & Marble Texture</div>
                                    </div>
                                </div>
                            </motion.div>

                            <div className="space-y-8">
                                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg font-bold text-xs uppercase ${timeOfDay === 'night' ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                                    <Layers className="w-4 h-4" />
                                    <span>{cms?.photoBadge || 'Core Differentiator'}</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
                                    {cms?.photoTitle || 'Images that look like'} <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">{cms?.photoTitleHighlight || 'Photographs.'}</span>
                                </h2>
                                <p className={`text-xl font-medium leading-relaxed ${timeOfDay === 'night' ? 'text-slate-400' : 'text-zlendo-grey-medium'}`}>
                                    {cms?.photoDesc || 'Forget cartoonish 3D models. Our advanced ray-tracing engine simulates how light interacts with real-world materials—capturing the softness of fabric, the sheen of hardwood, and the transparency of glass.'}
                                </p>

                                <ul className="space-y-6">
                                    {photoFeatures.map((item: any, i: number) => (
                                        <motion.li
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            key={i}
                                            className="flex gap-4"
                                        >
                                            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0 text-blue-500">
                                                <CheckCircle2 className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-black mb-1">{item.title}</h4>
                                                <p className={`text-sm font-medium ${timeOfDay === 'night' ? 'text-slate-500' : 'text-slate-500'}`}>{item.desc}</p>
                                            </div>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. CAMERA CONTROL */}
                <section className={`py-12 lg:py-20 ${timeOfDay === 'night' ? 'bg-slate-950/50' : 'bg-slate-50'}`}>
                    <div className="container-custom px-4 text-center max-w-4xl mx-auto mb-10 lg:mb-16">
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg font-bold text-xs uppercase mb-6 ${timeOfDay === 'night' ? 'bg-purple-900/30 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
                            <Camera className="w-4 h-4" />
                            <span>{cms?.cameraBadge || 'Professional Composition'}</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black mb-6">
                            {cms?.cameraTitle || 'Good visualization is about'} <span className="text-purple-500">{cms?.cameraTitleHighlight || 'Perspective.'}</span>
                        </h2>
                        <p className={`text-xl font-medium ${timeOfDay === 'night' ? 'text-slate-400' : 'text-zlendo-grey-medium opacity-80'}`}>
                            {cms?.cameraDesc || 'Frame your rooms like a professional photographer. Control height, angle, and focal length to tell the right story.'}
                        </p>
                    </div>

                    <div className="container-custom px-4 grid md:grid-cols-3 gap-6">
                        {cameraCards.map((cam: any, i: number) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className={`rounded-[32px] p-4 border transition-all ${timeOfDay === 'night' ? 'bg-white/5 border-white/10 hover:bg-white/10' : 'bg-white border-slate-100 hover:shadow-xl'}`}
                            >
                                <div className="h-48 rounded-2xl overflow-hidden mb-6">
                                    <img src={cam.image} alt={cam.alt || cam.title} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-xl font-black mb-2 px-2">{cam.title}</h3>
                                <p className={`text-sm px-2 ${timeOfDay === 'night' ? 'text-slate-400' : 'text-slate-500'}`}>{cam.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 4. LIGHT & TIME SIMULATION */}
                <section className={`py-12 lg:py-24 transition-colors duration-1000 ${lightingStates[timeOfDay].bg}`}>
                    <div className="container-custom px-4">
                        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <div className="order-2 lg:order-1">
                                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg font-bold text-xs uppercase mb-6 bg-white/50 backdrop-blur-sm border border-black/5 ${lightingStates[timeOfDay].accent}`}>
                                    <Clock className="w-4 h-4" />
                                    <span>{cms?.lightingBadge || 'Time-of-day Simulation'}</span>
                                </div>
                                <h2 className={`text-4xl md:text-6xl font-black mb-6 leading-tight ${timeOfDay === 'night' ? 'text-white' : 'text-zlendo-grey-dark'}`}>
                                    {cms?.lightingTitle || 'Light Changes'} <br />
                                    <span className={lightingStates[timeOfDay].accent}>{cms?.lightingTitleHighlight || 'Everything.'}</span>
                                </h2>
                                <p className={`text-xl font-medium mb-6 ${timeOfDay === 'night' ? 'text-slate-300' : 'text-zlendo-grey-medium'}`}>
                                    {cms?.lightingDesc || 'Preview how directional sunlight angles and artificial evening lighting affect mood, shadows, and surface contrast across your floor plan.'}
                                </p>
                                <div className={`mb-8 p-4 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed ${timeOfDay === 'night' ? 'bg-white/5 border-white/10 text-slate-300' : 'bg-white/80 border-black/10 text-slate-600'}`}>
                                    <Info className="w-4 h-4 text-zlendo-teal shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Preview Limitation:</strong> Time-of-day toggles visualize directional light and shadow mood for design presentation—they do not perform engineered photometric lux, daylight-factor, or thermal comfort calculations.
                                    </span>
                                </div>

                                {/* Time Toggles */}
                                <div className="space-y-4">
                                    <div className="text-sm font-black uppercase tracking-widest opacity-50 mb-4 text-center lg:text-left">Choose Your Moment</div>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {(Object.keys(lightingStates) as Array<keyof typeof lightingStates>).map((time) => (
                                            <button
                                                key={time}
                                                onClick={() => setTimeOfDay(time)}
                                                className={`p-4 rounded-xl border-2 font-bold capitalize transition-all flex flex-col items-center gap-2 ${timeOfDay === time
                                                    ? 'border-current bg-white/20 shadow-lg scale-105 ' + lightingStates[time].accent
                                                    : 'border-transparent bg-black/5 hover:bg-black/10 text-slate-500'
                                                    }`}
                                            >
                                                {time === 'morning' && <Sun className="w-5 h-5" />}
                                                {time === 'day' && <Sun className="w-5 h-5" />}
                                                {time === 'evening' && <Sun className="w-5 h-5" />}
                                                {time === 'night' && <Moon className="w-5 h-5" />}
                                                {time}
                                            </button>
                                        ))}
                                    </div>
                                    <p className={`mt-6 p-6 rounded-2xl border font-medium text-lg italic transition-all ${timeOfDay === 'night' ? 'bg-white/10 border-white/10 text-slate-200 text-center' : 'bg-white border-white/50 text-slate-600 text-center'}`}>
                                        "{lightingStates[timeOfDay].desc}"
                                    </p>
                                </div>
                            </div>

                            <motion.div
                                key={timeOfDay}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                className="order-1 lg:order-2 relative"
                            >
                                <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
                                    <img
                                        src={lightingStates[timeOfDay].img}
                                        alt="Daytime view of home exterior with natural lighting"
                                        className="w-full h-full object-cover aspect-square"
                                    />
                                </div>
                                <div className={`absolute -bottom-6 -left-6 px-8 py-4 rounded-2xl shadow-xl font-black text-xl backdrop-blur-xl border ${timeOfDay === 'night' ? 'bg-slate-800/80 text-white border-slate-700' : 'bg-white/90 text-zlendo-grey-dark border-white'}`}>
                                    {timeOfDay === 'night' ? 'Artificial Lighting ON' : 'Natural Sunlight'}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 5. RENDERING QUALITY */}
                <section className={`py-12 lg:py-20 ${timeOfDay === 'night' ? 'bg-slate-900 border-t border-white/5' : 'bg-white border-t border-slate-100'}`}>
                    <div className="container-custom px-4 text-center max-w-4xl mx-auto mb-10 lg:mb-16">
                        <h2 className="text-3xl md:text-5xl font-black mb-6">{cms?.qualityTitle || 'Quality for Every Purpose'}</h2>
                        <p className={`text-xl font-medium ${timeOfDay === 'night' ? 'text-slate-400' : 'text-zlendo-grey-medium'}`}>
                            {cms?.qualityDesc || 'Speed or Perfection? Choose the rendering tier that fits your workflow.'}
                        </p>
                    </div>

                    <div className="container-custom px-4 grid md:grid-cols-3 gap-8 mb-14">
                        {qualityTiers.map((tier: any, i: number) => {
                            const Icon = IconMapper[tier.iconName] || Monitor;
                            return (
                                <div
                                    key={i}
                                    className={`p-8 rounded-[32px] border relative overflow-hidden group ${timeOfDay === 'night' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-100'}`}
                                >
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-2xl ${timeOfDay === 'night' ? 'bg-white/10 text-white' : 'bg-white shadow-md text-zlendo-teal'}`}>
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-2xl font-black mb-2">{tier.title}</h3>
                                    <div className="text-sm font-bold opacity-60 uppercase tracking-widest mb-6">{tier.resolution}</div>

                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-3 text-sm font-bold opacity-80">
                                            <Clock className="w-4 h-4" /> {tier.time}
                                        </li>
                                        <li className="flex items-center gap-3 text-sm font-bold opacity-80">
                                            <CheckCircle2 className="w-4 h-4" /> {tier.useCase}
                                        </li>
                                    </ul>
                                </div>
                            );
                        })}
                    </div>

                    {/* Sample Project Input -> Output (P12-09) */}
                    <div className="container-custom px-4">
                        <div className={`rounded-[2.5rem] p-8 md:p-10 border ${timeOfDay === 'night' ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200/70'}`}>
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                                <div>
                                    <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal block mb-1">
                                        Sample Project Output
                                    </span>
                                    <h3 className="text-2xl md:text-3xl font-black">
                                        From 2D Floor Plan Input to 4K Render
                                    </h3>
                                </div>
                                <div className="flex flex-wrap gap-2 text-xs font-bold">
                                    <span className={`px-3 py-1.5 rounded-lg border ${timeOfDay === 'night' ? 'bg-white/10 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-700'}`}>Resolution: 3840 × 2160 (4K)</span>
                                    <span className={`px-3 py-1.5 rounded-lg border ${timeOfDay === 'night' ? 'bg-white/10 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-700'}`}>Elapsed: 1 min 45 sec</span>
                                    <span className={`px-3 py-1.5 rounded-lg border ${timeOfDay === 'night' ? 'bg-white/10 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-700'}`}>Materials: Matte Oak &amp; Warm 3000K</span>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className={`p-4 rounded-2xl border ${timeOfDay === 'night' ? 'bg-slate-950/60 border-white/10' : 'bg-white border-slate-200/70'}`}>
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
                                <div className={`p-4 rounded-2xl border ${timeOfDay === 'night' ? 'bg-slate-950/60 border-white/10' : 'bg-white border-slate-200/70'}`}>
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

                {/* 6. WHO THIS IS FOR */}
                <section className={`py-12 lg:py-20 ${timeOfDay === 'night' ? 'bg-slate-950/50' : 'bg-slate-50'}`}>
                    <div className="container-custom px-4">
                        <div className="grid md:grid-cols-2 gap-10 lg:gap-12 items-center">
                            <div className="space-y-8">
                                <h2 className="text-4xl font-black mb-4 text-center lg:text-left">{cms?.audienceTitle || 'Who Needs This Level of Detail?'}</h2>
                                <div className="space-y-6">
                                    {audienceRoles.map((user: any, i: number) => (
                                        <div key={i} className="flex gap-4">
                                            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${timeOfDay === 'night' ? 'bg-white/10' : 'bg-white shadow-md'}`}>
                                                <div className={`w-3 h-3 rounded-full ${timeOfDay === 'night' ? 'bg-blue-400' : 'bg-zlendo-teal'}`} />
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-black">{user.role}</h4>
                                                <p className={`text-sm ${timeOfDay === 'night' ? 'text-slate-400' : 'text-slate-500'}`}>{user.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="grid grid-cols-2 gap-4">
                                    <img src={cms?.audienceImages?.[0] || "/assets/realistic-renders/audience-1.webp"} alt="Interior design concepts for modern residential spaces" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
                                    <img src={cms?.audienceImages?.[1] || "/assets/realistic-renders/audience-2.webp"} alt="Custom home design layout with modern architecture" className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8" />
                                    <img src={cms?.audienceImages?.[2] || "/assets/realistic-renders/audience-3.webp"} alt="Modern living space interior design with furniture layout" className="rounded-2xl shadow-lg w-full h-48 object-cover" />
                                    <img src={cms?.audienceImages?.[3] || "/assets/realistic-renders/interior.webp"} alt="Interior style selection for realistic 3D home rendering" className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. FINAL CTA */}
                <section className="py-12 lg:py-24 relative overflow-hidden">
                    <div className={`absolute inset-0 opacity-20 pointer-events-none ${timeOfDay === 'night' ? 'bg-gradient-to-r from-purple-900 to-blue-900' : 'bg-gradient-to-r from-zlendo-teal to-blue-500'}`} />
                    <div className="container-custom px-4 text-center relative z-10">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                                {cms?.ctaTitle || 'Ready to see your future home?'}
                            </h2>
                            <p className="text-xl md:text-2xl font-medium mb-12 opacity-80 max-w-2xl mx-auto">
                                {cms?.ctaDesc || 'Start capturing photorealistic memories of your design today.'}
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-4">
                                <a
                                    href={SIGNUP_URL}
                                    className={`px-12 py-5 rounded-2xl font-black text-xl shadow-2xl hover:scale-105 transition-all text-center ${timeOfDay === 'night' ? 'bg-white text-slate-950' : 'bg-zlendo-teal text-white shadow-zlendo-teal/30'}`}
                                >
                                    {cms?.ctaLabel || 'Start 14-Day Free Trial'}
                                </a>
                                <Link
                                    href={plansPath}
                                    className={`px-10 py-5 rounded-2xl font-bold text-xl border transition-all text-center ${timeOfDay === 'night' ? 'border-white/20 text-white hover:bg-white/10' : 'bg-white text-zlendo-grey-dark border-slate-200 hover:bg-slate-50'}`}
                                >
                                    Compare Commercial Plans
                                </Link>
                            </div>
                            <p className={`text-xs font-bold ${timeOfDay === 'night' ? 'text-slate-400' : 'text-slate-500'}`}>
                                {isGlobal
                                    ? '14-day free trial includes 1080p previews & 1 active project. Paid plans from $19/mo unlock 4K/8K watermark-free downloads & commercial rights.'
                                    : '14-day free trial includes 1080p previews & 1 active project. Paid India plans from ₹499/mo unlock 4K/8K watermark-free downloads & commercial rights.'}
                            </p>
                        </div>
                    </div>
                </section>

                {/* 8. FAQ (Accessible DOM rendering matched 1:1 with FAQPage JSON-LD) */}
                <section className={`py-12 lg:py-16 ${timeOfDay === 'night' ? 'bg-slate-900 border-t border-white/5' : 'bg-white border-t border-slate-100'}`}>
                    <div className="container-custom px-6 max-w-3xl mx-auto">
                        <h2 className="text-3xl font-black text-center mb-8">{cms?.faqTitle || 'Frequently Asked Questions'}</h2>
                        <div className="space-y-4">
                            {resolvedFaqs.map((faq, i) => {
                                const isOpen = activeFaq === i;
                                return (
                                    <div key={i} className={`border rounded-2xl overflow-hidden transition-colors ${timeOfDay === 'night' ? 'border-white/10 hover:border-white/20' : 'border-slate-200 hover:border-slate-300'}`}>
                                        <button
                                            type="button"
                                            id={`in-rr-faq-btn-${i}`}
                                            aria-expanded={isOpen}
                                            aria-controls={`in-rr-faq-panel-${i}`}
                                            onClick={() => setActiveFaq(isOpen ? null : i)}
                                            className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-zlendo-teal"
                                        >
                                            <span className={`text-lg font-bold ${timeOfDay === 'night' ? 'text-white' : 'text-zlendo-grey-dark'}`}>{faq.q}</span>
                                            <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-zlendo-teal' : ''}`} aria-hidden="true" />
                                        </button>
                                        <div
                                            id={`in-rr-faq-panel-${i}`}
                                            role="region"
                                            aria-labelledby={`in-rr-faq-btn-${i}`}
                                            hidden={!isOpen}
                                            className={timeOfDay === 'night' ? 'bg-white/5' : 'bg-slate-50'}
                                        >
                                            <p className={`px-6 pb-6 pt-3 font-medium leading-relaxed ${timeOfDay === 'night' ? 'text-slate-300 text-left' : 'text-slate-600 text-left'}`}>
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
