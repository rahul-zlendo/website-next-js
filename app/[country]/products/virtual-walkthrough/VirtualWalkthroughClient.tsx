'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
    Video,
    Eye,
    Smartphone,
    Share2,
    CheckCircle2,
    Monitor,
    Layout,
    ArrowRight,
    Sparkles,
    Box,
    Globe,
    Zap,
    Building2,
    Home,
    ChevronDown,
    Camera,
    PlayCircle,
    X
} from 'lucide-react';
import { SIGNUP_URL } from '@/lib/constants/urls';
import FaqAccordion from '../../components/FaqAccordion';

interface VirtualWalkthroughClientProps {
    cms: any;
    resolvedFaqs: any[];
    country: string;
}

export default function VirtualWalkthroughClient({ cms, resolvedFaqs, country }: VirtualWalkthroughClientProps) {
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const [activeTourRoom, setActiveTourRoom] = useState<number>(0);
    const isGlobal = country === 'global';
    const plansPath = isGlobal ? '/plans' : `/${country}/plans`;

    const sampleTourRooms = [
        {
            name: 'Living Room Hotspot',
            camera: 'Eye-level 1.6m · 360° Panorama Node',
            image: '/assets/virtual-walkthrough/hero-walkthrough.webp',
            note: 'Click room hotspots in published tours to jump between spaces, or orbit freely in WebGL 3D mode.'
        },
        {
            name: 'Kitchen & Dining Node',
            camera: 'Eye-level 1.6m · 360° Panorama Node',
            image: '/assets/interior-exterior/hero-interiors.webp',
            note: 'Inspect cabinetry finishes, island clearances, and natural light angles from the center of the room.'
        },
        {
            name: 'Exterior & Courtyard Node',
            camera: 'Outdoor Path · 360° Panorama Node',
            image: '/assets/interior-exterior/courtyard-zen.webp',
            note: 'Step outside to review facade materials, patio seating, and garden pathways on the same tour link.'
        }
    ];

    return (
        <div className="bg-white text-[#222222] font-nunito selection:bg-zlendo-teal/20 selection:text-zlendo-teal">
            <main>
                {/* 1. HERO SECTION */}
                <section className="relative min-h-[auto] lg:min-h-[95vh] flex items-center pt-12 lg:pt-20 pb-8 lg:pb-12 overflow-hidden bg-[#FAFAFC]">
                    {/* Background glows */}
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-zlendo-teal/5 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

                    <div className="container-custom px-4 relative z-20">
                        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                            <div className="max-w-2xl space-y-6 lg:space-y-8">
                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-black/5 bg-white shadow-sm"
                                >
                                    <div className="w-2 h-2 rounded-full bg-zlendo-teal shadow-[0_0_10px_rgba(0,191,154,0.3)] animate-pulse" />
                                    <span className="text-xs font-bold tracking-widest text-zlendo-teal uppercase">360° Walkthroughs</span>
                                </motion.div>

                                <motion.h1
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1, duration: 0.6 }}
                                    className="text-[28px] md:text-[42px] lg:text-[56px] tracking-tight font-black leading-[1.1] md:leading-[1.05] text-[#111]"
                                >
                                    Professional 360° <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-zlendo-teal to-blue-500">
                                        Virtual Walkthroughs
                                    </span>
                                    {country === 'in' && <span className="sr-only"> (India)</span>}
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.6 }}
                                    className="text-base md:text-lg text-[#666] font-bold opacity-80 leading-relaxed"
                                >
                                    Immerse your clients in a realistic and interactive tour of your projects, allowing them to explore every detail from the comfort of their own space.
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3, duration: 0.6 }}
                                    className="space-y-3 pt-4"
                                >
                                    <div className="flex flex-wrap gap-4">
                                        <a
                                            href={SIGNUP_URL}
                                            className="px-8 py-4 bg-zlendo-teal text-white rounded-xl font-bold text-lg shadow-[0_10px_30px_rgba(0,191,154,0.2)] hover:scale-[1.02] hover:bg-[#00a685] transition-all flex items-center justify-center gap-3"
                                        >
                                            Start Free Trial <ArrowRight className="w-5 h-5" />
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => setIsVideoOpen(true)}
                                            className="px-7 py-4 bg-white border border-black/10 text-[#111] rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3 group shadow-sm"
                                        >
                                            <PlayCircle className="w-6 h-6 text-[#111] group-hover:scale-110 transition-transform" />
                                            Watch Demo
                                        </button>
                                        <Link
                                            href={plansPath}
                                            className="px-6 py-4 bg-white border border-black/10 text-[#111] rounded-xl font-bold text-base hover:bg-slate-50 transition-all flex items-center justify-center"
                                        >
                                            Plans &amp; Limits
                                        </Link>
                                    </div>
                                    <p className="text-xs font-bold text-slate-500">
                                        {isGlobal
                                            ? 'free trial: interactive 3D walkthrough previews & 1 active project (no card). Paid plans ($19/mo+) unlock shareable 360° client links, 4K/8K exports & MP4 flythroughs.'
                                            : 'free trial: interactive 3D walkthrough previews & 1 active project (no card). Paid India plans (₹499/mo+) unlock shareable 360° client links, 4K/8K exports & MP4 flythroughs.'}
                                    </p>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="relative lg:h-[580px] rounded-[2.5rem] overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.08)] border border-black/[0.03]"
                            >
                                <img
                                    src="/assets/virtual-walkthrough/hero-walkthrough.webp"
                                    className="absolute inset-0 w-full h-full object-cover"
                                    alt="360-degree virtual home walkthrough preview"
                                />

                                <div className="absolute bottom-8 left-8 right-8 sm:right-auto p-5 bg-white/95 backdrop-blur-xl border border-black/5 rounded-2xl shadow-xl">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-zlendo-teal/10 flex items-center justify-center text-zlendo-teal shrink-0">
                                            <Globe className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[#111] font-bold text-base">360° Tour Preview · Static Sample</p>
                                            <p className="text-[#666] text-xs font-medium">Switch room hotspots below or watch the demo video</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 2. SUPPORTED WALKTHROUGH MODES & INTERACTIVE HOTSPOT SAMPLE (P13-03 & P13-04) */}
                <section className="py-14 lg:py-20 bg-white border-t border-black/5">
                    <div className="container-custom px-4 max-w-6xl mx-auto">
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal block mb-2">
                                Four Supported Output Modes
                            </span>
                            <h2 className="text-3xl md:text-4xl font-black text-[#111] mb-4">
                                360° Hotspots, Free-Walk 3D, Video &amp; Headset VR
                            </h2>
                            <p className="text-base md:text-lg text-[#666] font-medium">
                                Choose the navigation format that fits your review—each output is generated from the same Zlendo 3D residence project.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
                            {[
                                {
                                    icon: Camera,
                                    title: '360° Panorama Hotspots',
                                    desc: 'Pre-rendered 360° camera nodes per room; click hotspots to jump room-to-room in any browser.'
                                },
                                {
                                    icon: Globe,
                                    title: 'Interactive 3D Free-Walk',
                                    desc: 'Real-time WebGL first-person and orbit navigation inside the 3D editor on desktop & mobile.'
                                },
                                {
                                    icon: Video,
                                    title: 'Guided Video Flythrough',
                                    desc: 'Automated camera path exported as shareable MP4 video on paid plans.'
                                },
                                {
                                    icon: Eye,
                                    title: 'Headset VR (WebXR)',
                                    desc: 'Open published tour links inside supported VR headsets such as Meta Quest.'
                                }
                            ].map((mode, idx) => (
                                <div key={idx} className="p-6 rounded-3xl bg-[#FAFAFC] border border-black/5">
                                    <div className="w-11 h-11 rounded-xl bg-zlendo-teal/10 text-zlendo-teal flex items-center justify-center mb-4">
                                        <mode.icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-lg font-black text-[#111] mb-2">{mode.title}</h3>
                                    <p className="text-sm text-[#666] font-medium leading-relaxed">{mode.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Interactive Room-to-Room Hotspot Sample */}
                        <div className="bg-[#FAFAFC] rounded-[2.5rem] p-6 md:p-10 border border-black/5">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                <div>
                                    <span className="text-xs font-black uppercase tracking-widest text-zlendo-teal block mb-1">
                                        Interactive Sample · Room Hotspot Switcher
                                    </span>
                                    <h3 className="text-2xl font-black text-[#111]">
                                        {sampleTourRooms[activeTourRoom].name}
                                    </h3>
                                </div>
                                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sample tour room hotspots">
                                    {sampleTourRooms.map((room, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            role="tab"
                                            aria-selected={activeTourRoom === idx}
                                            onClick={() => setActiveTourRoom(idx)}
                                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-zlendo-teal ${activeTourRoom === idx
                                                    ? 'bg-zlendo-teal text-white shadow-md'
                                                    : 'bg-white text-[#333] border border-black/10 hover:bg-slate-100'
                                                }`}
                                        >
                                            {room.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-900 mb-4">
                                <img
                                    src={sampleTourRooms[activeTourRoom].image}
                                    alt={sampleTourRooms[activeTourRoom].name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600">
                                <span>{sampleTourRooms[activeTourRoom].camera}</span>
                                <span>{sampleTourRooms[activeTourRoom].note}</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. SCROLLING FEATURES LIST */}
                <section className="py-12 lg:py-32 relative bg-[#FAFAFC] border-t border-black/5">
                    <div className="container-custom px-4">
                        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-start">
                            <div className="lg:sticky lg:top-32 space-y-6 md:space-y-8">
                                <h2 className="text-3xl md:text-[48px] font-black leading-[1.1] text-[#111] tracking-tighter">
                                    Experience the future of <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-zlendo-teal to-[#111]">interior design.</span>
                                    {country === 'in' && <span className="sr-only"> (India)</span>}
                                </h2>
                                <p className="text-lg md:text-xl text-[#666] font-medium leading-relaxed">
                                    Empower yourself to showcase your designs with unparalleled realism and interactivity. Reveal the true potential of your concepts.
                                </p>
                            </div>

                            <div className="space-y-8 md:space-y-12">
                                {[
                                    {
                                        step: "1",
                                        title: "Open Your 3D Floor Planner Project",
                                        desc: "Prerequisite: start with any completed or in-progress 3D home layout in Zlendo Realty’s Floor Planner (or convert a 2D plan first)."
                                    },
                                    {
                                        step: "2",
                                        title: "Place or Auto-Arrange 360° Cameras",
                                        desc: "Use auto-placement to drop eye-level camera nodes at room centers and doorways, or adjust camera height and orientation manually."
                                    },
                                    {
                                        step: "3",
                                        title: "Generate Panoramas or Video Path",
                                        desc: "Process 360° panorama nodes in the cloud (~30–90 seconds per room depending on lighting) or select a guided flythrough path."
                                    },
                                    {
                                        step: "4",
                                        title: "Publish & Share Private Tour Link",
                                        desc: "Publish a lightweight browser link for desktop, mobile, or WebXR headset viewing, with private link access controls."
                                    },
                                    {
                                        step: "5",
                                        title: "Republish After Design Revisions",
                                        desc: "Live 3D editor views update immediately; click Republish after layout or finish changes to refresh published 360° nodes."
                                    }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.6 }}
                                        className="bg-white border border-black/[0.04] shadow-sm p-6 sm:p-10 rounded-[1.5rem] sm:rounded-[2.5rem] relative overflow-hidden group hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] transition-all"
                                    >
                                        <div className="absolute top-0 right-0 p-4 sm:p-8 text-7xl sm:text-8xl font-black text-black/[0.03] group-hover:text-zlendo-teal/10 transition-colors pointer-events-none">
                                            {item.step}
                                        </div>
                                        <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-4 sm:mb-6 relative z-10 text-[#111] pr-10">{item.title}</h3>
                                        <p className="text-base sm:text-lg text-[#666] font-medium leading-relaxed relative z-10">{item.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. COMPARISON TABLE SECTION */}
                <section className="py-12 lg:py-24 bg-white">
                    <div className="container-custom px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-[#111] mb-6">Stop wasting time. Start creating.{country === 'in' && <span className="sr-only"> (India)</span>}</h2>
                            <p className="text-[#666] text-lg font-medium">Why top designers are ditching legacy tools for Zlendo Realty AI workflow.</p>
                        </div>

                        <div className="max-w-6xl mx-auto overflow-hidden rounded-[2.5rem] border border-black/[0.05] shadow-[0_20px_60px_rgba(0,0,0,0.03)] bg-white">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-[#FAFAFC] border-b border-black/[0.05]">
                                            <th className="p-8 text-xl font-black text-[#111] w-1/4">Step</th>
                                            <th className="p-8 text-lg font-black text-[#666] w-[37.5%]">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-slate-300" />
                                                    The Traditional Way
                                                </div>
                                            </th>
                                            <th className="p-8 text-lg font-black text-zlendo-teal w-[37.5%] bg-zlendo-teal/[0.02]">
                                                <div className="flex items-center gap-2">
                                                    <Zap className="w-5 h-5 fill-zlendo-teal" />
                                                    The Zlendo Realty Way
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-black/[0.05]">
                                        {[
                                            {
                                                step: "Setup",
                                                old: "Install heavy desktop VR/BIM tools on workstations",
                                                new: "Open a browser on desktop, mobile, or WebXR headset"
                                            },
                                            {
                                                step: "Camera Pathing",
                                                old: "Manually keyframe camera paths for hours",
                                                new: "Auto-placed room hotspots + presets (~1–2 min setup)"
                                            },
                                            {
                                                step: "360° Generation",
                                                old: "Tie up local GPU workstations for hours",
                                                new: "Cloud 360° panorama nodes (~30–90s per room)"
                                            },
                                            {
                                                step: "Client Sharing",
                                                old: "Send multi-GB executable or video files",
                                                new: "Share a private browser link with access controls"
                                            },
                                            {
                                                step: "Revisions",
                                                old: "Re-export the entire scene from scratch",
                                                new: "Edit 3D model and republish updated room nodes"
                                            }
                                        ].map((row, i) => (
                                            <tr key={i} className="group hover:bg-[#FAFAFC]/50 transition-colors">
                                                <td className="p-8 font-black text-[#111] text-lg">{row.step}</td>
                                                <td className="p-8 text-[#666] font-bold opacity-80">
                                                    <div className="flex items-start gap-3">
                                                        <span className="mt-1 flex-shrink-0 text-red-300 select-none">✕</span>
                                                        {row.old}
                                                    </div>
                                                </td>
                                                <td className="p-8 text-[#111] font-bold bg-zlendo-teal/[0.01]">
                                                    <div className="flex items-start gap-3">
                                                        <CheckCircle2 className="w-6 h-6 text-zlendo-teal flex-shrink-0 mt-0.5" />
                                                        {row.new}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. FINAL CTA Section */}
                <section className="py-12 lg:py-32 relative overflow-hidden bg-white border-t border-black/5">
                    <div className="container-custom px-4 text-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-gradient-to-b from-zlendo-teal/10 to-transparent border border-zlendo-teal/20 max-w-5xl mx-auto rounded-[3rem] p-8 md:p-24 relative overflow-hidden"
                        >
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 relative z-10 text-[#111] leading-tight">
                                Start creating interactive <br className="hidden md:block" />360° property walkthroughs today.
                            </h2>
                            <p className="text-base md:text-lg text-[#555] font-medium max-w-2xl mx-auto mb-8 relative z-10">
                                {isGlobal
                                    ? 'free trial includes interactive 3D walkthrough previews & 1 active project. Paid plans ($19/mo+) unlock shareable 360° client links, 4K/8K exports & MP4 flythroughs.'
                                    : 'free trial includes interactive 3D walkthrough previews & 1 active project. Paid India plans (₹499/mo+) unlock shareable 360° client links, 4K/8K exports & MP4 flythroughs.'}
                            </p>
                            <div className="flex flex-wrap justify-center gap-4 relative z-10 pt-2">
                                <a
                                    href={SIGNUP_URL}
                                    className="px-10 py-4 bg-[#111] text-white rounded-xl font-bold text-lg hover:bg-[#333] transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(0,0,0,0.1)]"
                                >
                                    Start Free Trial
                                </a>
                                <Link
                                    href={plansPath}
                                    className="px-8 py-4 bg-white text-[#111] border border-black/10 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all"
                                >
                                    Compare Plans &amp; Limits
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* 6. FAQ SECTION */}
                <section className="py-12 lg:py-32 bg-white border-t border-black/5">
                    <div className="container-custom px-6 max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-black text-center text-[#111] mb-12">
                            {cms?.faqTitle || 'Frequently Asked Questions'}
                            {country === 'in' && <span className="sr-only"> (India)</span>}</h2>
                        <FaqAccordion
                            faqs={resolvedFaqs && resolvedFaqs.length > 0 ? resolvedFaqs : [
                                {
                                    q: "What is a virtual tour?",
                                    a: "A virtual tour is an interactive digital experience that simulates visiting a physical location. It allows users to explore a space remotely, providing a sense of the environment and its layout. This technology is widely used in various fields, including real estate, interior design, tourism, and museums."
                                },
                                {
                                    q: "How to create a virtual tour?",
                                    a: "To create a virtual tour, especially with our PRO toolset, you would first design your interior concepts using the platform's tools. Once the design is complete, you can use the 360 Walkthrough feature to generate an immersive tour. This feature allows clients to navigate through the virtual space, experiencing the design from every angle."
                                },
                                {
                                    q: "How do 360 Walkthroughs work?",
                                    a: "360 Walkthroughs work by using high-resolution 360-degree renders and advanced technology to create an immersive virtual environment. Users can navigate through this environment, exploring every corner of the designed space. The system uses an intelligent algorithm to generate camera placements automatically, making the creation of these walkthroughs seamless and efficient."
                                }
                            ]}
                        />
                    </div>
                </section>
            </main>

            {/* Video Modal */}
            <AnimatePresence>
                {isVideoOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsVideoOpen(false)}
                        className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-5xl bg-black rounded-3xl overflow-hidden shadow-2xl aspect-video"
                        >
                            <button
                                onClick={() => setIsVideoOpen(false)}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                            <iframe
                                className="w-full h-full"
                                src={cms?.heroVideoLink || "https://www.youtube.com/embed/ttZcXOgmrNY?autoplay=1"}
                                title="Product Demo"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
