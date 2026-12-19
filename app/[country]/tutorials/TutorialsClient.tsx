'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowLeft, Clock, ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface PlaylistVideo {
    videoId: string;
    title: string;
    duration: string;
    views: number;
    customThumbnail?: string;
    description?: string;
}

export default function TutorialsClient({ cms }: { cms: any }) {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const [autoplay, setAutoplay] = useState(false);
    const pathname = usePathname();
    const isIndiaSite = pathname?.startsWith('/in');

    const defaultVideos: PlaylistVideo[] = [
        { videoId: 'PIO09xkPPVk', title: "How to Login & Create Projects | Complete Dashboard Walkthrough", duration: "2:54", views: 154, description: "Learn how to easily access your account, navigate the central dashboard, and set up your very first design project." },
        { videoId: 'Byda46tLk_o', title: "Straight Wall | Create Walls with Precision | Zlendo Realty", duration: "", views: 0, description: "Learn how to draw straight walls with exact dimensions and snapping in Zlendo Realty." },
        { videoId: 'I1g05L2z_hE', title: "2D to 3D | Transform Floor Plans into Stunning 3D Models", duration: "", views: 0, description: "Convert 2D floor plans into interactive, editable 3D home models in Zlendo Realty." },
        { videoId: 'q2UVaJ8jf3Y', title: "Doors, Windows & Openings | Build Smarter Floor Plans | Zlendo Realty", duration: "", views: 0, description: "Place, resize, and customize doors, windows, and structural openings in your floor plans." },
        { videoId: 'ikAUtSH199U', title: "Master the Floor Editor | Edit Floor Plans Like a Pro | Zlendo Realty", duration: "", views: 0, description: "Customize floor zones, materials, and room layouts with the Floor Editor in Zlendo Realty." },
        { videoId: 'pkJV6a0PlAc', title: "How to Design Ceilings | Ceiling Editor Tutorial | Zlendo Realty", duration: "", views: 0, description: "Design and customize ceilings, false ceilings, and lighting layouts using the Ceiling Editor." },
        { videoId: 'fvGBTXCzkl0', title: "Arc Wall | Design Elegant Curved Walls with Precision | Zlendo Realty", duration: "", views: 0, description: "Draw smooth arc walls with exact radius and angle controls." },
        { videoId: 'omK5Ndk6CDs', title: "Master the Curved Wall Tool | Create Elegant Curved Spaces | Zlendo Realty", duration: "", views: 0, description: "Create custom curved walls and flowing architectural spaces in Zlendo Realty." },
        { videoId: '7G-eDloDvlg', title: "Assets Library | Furnish & Enhance Every Design | Zlendo Realty", duration: "", views: 0, description: "Browse, place, and customize 3D furniture and decor from the Zlendo Realty Assets Library." },
        { videoId: 'NpipBwOYzjg', title: "AI Interior Design Inspiration in Seconds | Generate Stunning Room Ideas with Zlendo Realty", duration: "", views: 0, description: "Generate AI-powered interior design concepts and room styling ideas in seconds." },
        { videoId: 'mKzWIs9yLlk', title: "AI Inspiration | Generate Stunning Elevation Designs | Zlendo Realty", duration: "", views: 0, description: "Explore AI-generated exterior elevation concepts for your residential projects." },
        { videoId: 'VNdGqe_8ivE', title: "How to Create Compound Walls, Gates & Steps | Complete Exterior Design Tutorial | Zlendo Realty", duration: "", views: 0, description: "Design exterior compound walls, entrance gates, and steps around your residential plot." },
        { videoId: 'Nkswy1khY2E', title: "How to Configure Floors, Basement & Site Area | Complete Project Setup | Zlendo Realty", duration: "", views: 0, description: "Set up multiple floors, basement levels, and site area boundaries for your project." },
        { videoId: 'aMH366upn_c', title: "Staircase | Create & Customize Staircases | Zlendo Realty", duration: "", views: 0, description: "Design and customize staircases to connect multiple floors in your 3D home plan." },
        { videoId: '4TYaQLlJZd4', title: "How to Create Building Elevations | Elevation Drawing Tool Tutorial | Zlendo Realty", duration: "", views: 0, description: "Create and review building elevations using the Elevation Drawing Tool." },
        { videoId: 'PqMB7XwlChc', title: "Modifying Building Elevations | Elevation Editing Tools Tutorial | Zlendo Realty", duration: "", views: 0, description: "Refine facade details and building elevations with the Elevation Editing Tools." },
        { videoId: 'A3mZTJTTdTY', title: "3D Elevation Measurement Tool in Zlendo Realty | Measure, Tape, Protractor & Grid Lines", duration: "", views: 0, description: "Measure distances, angles, and grid lines accurately in 3D elevation views." },
        { videoId: 'YQNrDBBrRBQ', title: "Master the Push Pull Tool | Smart 3D Editing | Zlendo Realty", duration: "", views: 0, description: "Extrude and reshape 3D faces and volumes effortlessly with the Push Pull Tool." },
        { videoId: 'B2NGildZBE4', title: "Master the Void Tool | Intelligent Space Editing | Zlendo Realty", duration: "", views: 0, description: "Create cutouts, double-height spaces, and openings using the Void Tool." },
        { videoId: '3IFlYVnl3J8', title: "Master the Blend Tool | Advanced Architectural Modeling | Zlendo Realty", duration: "", views: 0, description: "Blend profiles into smooth 3D architectural forms with the Blend Tool." },
        { videoId: 'UyiGDIIdZeM', title: "Sweep Blend | Create Smooth Complex 3D Geometry | Zlendo Realty", duration: "", views: 0, description: "Create complex 3D architectural geometry along paths using Sweep Blend." },
        { videoId: 'CwwGxgQSOok', title: "Revolve Tool | Create Stunning 3D Shapes from Simple Profiles | Zlendo Realty", duration: "", views: 0, description: "Revolve 2D profiles around an axis to build custom 3D columns, domes, and details." },
        { videoId: '71BmF5YwJQ8', title: "Follow Me | Sweep Complex Shapes Along Any Path | Zlendo Realty", duration: "", views: 0, description: "Sweep moldings, cornices, and custom profiles along any 3D path with Follow Me." },
        { videoId: 'gNzrBP2-iCs', title: "3D Text | Create Professional Architectural Labels | Zlendo Realty", duration: "", views: 0, description: "Add crisp 3D text labels and signage directly to your architectural models." },
        { videoId: 'VbUcKSRmj6s', title: "Master Roof Design | Build Hip, Gable & Custom Roofs | Zlendo Realty", duration: "", views: 0, description: "Build hip, gable, and custom roof styles for your 3D home models." },
        { videoId: 's1hLkZrHbsc', title: "How to Create a 3D Roof in Zlendo Realty | Roof Types & Mangalore Tiles", duration: "", views: 0, description: "Create 3D roofs with regional styles including Mangalore tiles." },
        { videoId: '6mxLwAjR7gQ', title: "Complete Roof Design Workflow | Create Perfect Roofs Faster | Zlendo Realty", duration: "", views: 0, description: "Follow the complete workflow for designing and refining roofs in Zlendo Realty." },
        { videoId: 'tZwRVvnwmxE', title: "Roof Types Customisation | Design Custom Roofs | Zlendo Realty", duration: "", views: 0, description: "Customize roof pitches, overhangs, and regional roof styles in Zlendo Realty." },
        { videoId: 'kpZ04pcTUf8', title: "Create Complex Roofs with Ease | Advanced Roof Creation Tutorial | Zlendo Realty", duration: "", views: 0, description: "Build multi-level and complex roof geometries with advanced roof tools." },
        { videoId: 'CIVFtrUwyFw', title: "How to Create Roofs in Zlendo Realty | Manual & AI Roof Generator Tutorial", duration: "", views: 0, description: "Generate roofs manually or with the AI Roof Generator in Zlendo Realty." },
        { videoId: 'oFKQS0qBE_I', title: "Section Box | Reveal Every Detail Inside Your Model", duration: "", views: 0, description: "Slice through 3D models with the Section Box to inspect interior rooms and levels." },
        { videoId: '0qsEQ6YJsGY', title: "Site Area | Define Your Project Boundary", duration: "", views: 0, description: "Define your project plot boundary and site area dimensions accurately." },
        { videoId: 'YNcT6Uq9CIs', title: "Master the Site Editor | Design & Edit Your Site Layout | Zlendo Realty", duration: "", views: 0, description: "Design and edit site layouts, setbacks, and outdoor zones with the Site Editor." },
        { videoId: 'MqWGaLk7uyY', title: "How to Create a Site Plan | Plot Layout Tutorial | Zlendo Realty", duration: "", views: 0, description: "Create a complete site plan and plot layout for your residential project." },
        { videoId: 'ipK3Qw8X32U', title: "Walkthrough Video | Create 3D Virtual Walkthroughs | Zlendo Realty", duration: "", views: 0, description: "Create interactive 3D virtual walkthroughs of your home designs in Zlendo Realty." },
        { videoId: 'H4vx1y8QDGs', title: "Render | Create Photorealistic Architectural Renders | Zlendo Realty", duration: "", views: 0, description: "Generate photorealistic interior and exterior renders of your 3D models." },
        { videoId: 'c2bsuLpevLE', title: "Vaastu Features | Design Vaastu Compliant Homes with Confidence | Zlendo Realty", duration: "", views: 0, description: "Review Vastu directional zones and room placements in Zlendo Realty." },
        { videoId: 'zjILqMwFXo8', title: "Project Cost | Estimate Building Costs with Confidence | Zlendo Realty", duration: "", views: 0, description: "Review indicative project cost estimates directly from your 3D floor plan." },
        { videoId: 'nc8VSLzl850', title: "Export Professional Floor Plans Like an Expert! | Complete Tutorial", duration: "4:01", views: 145, description: "Prepare your work for construction teams. Learn how to format, annotate, and export crisp, professional-grade 2D floor plan documents." },
        { videoId: 'bptQIKn_o0I', title: "How to Upload Your Project in Zlendo Realty | Import Floor Plans & Start Designing", duration: "", views: 0, description: "Upload existing floor plans into Zlendo Realty and start designing in 3D." },
        { videoId: 'KfKVC8hD-yY', title: "Smart Wizard: Design Your Dream Home in Minutes | AI-Powered Floor Planning | Zlendo Realty", duration: "", views: 0, description: "Generate and compare AI-powered floor plan concepts in minutes with Smart Wizard." },
        { videoId: 'j7W91eWQHC4', title: "Template-Based Project | Complete Tutorial | Create & Customize Projects in Minutes", duration: "1:22", views: 189, description: "Save hours of work by utilizing pre-built templates. Discover how to rapidly customize existing layouts for your specific needs." },
        { videoId: '3dLFR6ddI4k', title: "Share Your Designs with the Community! | Complete Publishing Guide | Zlendo Realty", duration: "2:13", views: 190, description: "Showcase your portfolio! Learn the best practices for publishing your completed design projects directly into the Zlendo community gallery." },
    ];

    const playlistVideos = cms?.videos || defaultVideos;
    const playlistId = cms?.playlistId || '';
    const playlistTitle = cms?.playlistTitle || 'Complete Guide Series 2026';
    const activeVideo = activeIndex !== null ? playlistVideos[activeIndex] : playlistVideos[0];

    const embedSrc = (videoId: string, autoplay = false) =>
        `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&rel=0&modestbranding=1`;

    const handleVideoSelect = (index: number) => {
        setAutoplay(true);
        setActiveIndex(index);
        window.scrollTo({ top: 100, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-white font-nunito pt-12">
            <div className="container-custom px-4 lg:px-8 pb-14 max-w-7xl mx-auto">

                {activeIndex === null ? (
                    <>

                        {/* ── Page Heading ── */}
                        < div className="text-center mb-12">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-[28px] md:text-[42px] lg:text-[56px] font-black text-zlendo-teal mb-4"
                            >
                                {cms?.heroTitleHighlight || "Tutorials"}
                                {isIndiaSite && <span className="sr-only"> Videos</span>}
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-xl text-zlendo-grey-medium font-medium opacity-70 max-w-2xl mx-auto"
                            >
                                {cms?.heroDesc || "Step-by-step video guides to help you get the most out of Zlendo Realty — from floor planning to stunning 3D renders."}
                            </motion.p>
                        </div>

                        {/* ── GRID VIEW (Library) ── */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                            <div>
                                {/* <h2 className="text-2xl font-black text-slate-900 mb-6">{playlistTitle}</h2> */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {playlistVideos.map((video: PlaylistVideo, idx: number) => (
                                        <div
                                            key={idx}
                                            onClick={() => handleVideoSelect(idx)}
                                            className="group cursor-pointer flex flex-col"
                                        >
                                            <div className="aspect-video w-full rounded-2xl overflow-hidden relative mb-4 bg-slate-100 border border-slate-200 shadow-sm group-hover:shadow-xl transition-all duration-300">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={video.customThumbnail || `https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                                                    alt={video.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                                                    <div className="w-12 h-12 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center transition-all scale-100 group-hover:scale-110 shadow-xl group-hover:bg-black/80">
                                                        <Play className="w-5 h-5 text-white fill-white ml-1" />
                                                    </div>
                                                </div>
                                                {video.duration && (
                                                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">
                                                        {video.duration}
                                                    </div>
                                                )}
                                            </div>
                                            <h3 className="font-bold text-slate-900 line-clamp-2 text-sm leading-snug group-hover:text-zlendo-teal transition-colors">
                                                {video.title}
                                            </h3>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </>
                ) : (
                    /* ── PLAYER VIEW (Playlist mode) ── */
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <button
                            onClick={() => setActiveIndex(null)}
                            className="inline-flex items-center gap-2 text-zlendo-teal font-black text-sm bg-teal-50/50 hover:bg-teal-50 px-5 py-2.5 rounded-xl transition-all border border-teal-100 hover:border-teal-200 shadow-sm"
                        >
                            <ArrowLeft className="w-4 h-4" /> Back to all tutorials
                        </button>

                        <div className="flex flex-col lg:flex-row gap-8 items-start">
                            {/* ── LEFT: Video player ── */}
                            <div className="flex-1 min-w-0 w-full">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl bg-black border border-slate-800"
                                >
                                    <iframe
                                        key={activeVideo.videoId}
                                        src={embedSrc(activeVideo.videoId, autoplay)}
                                        title={activeVideo.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                        className="w-full h-full border-0"
                                    />
                                </motion.div>

                                <div className="mt-6 bg-white p-6 rounded-3xl border border-black/5 shadow-sm">
                                    <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                                        {activeVideo.title}
                                    </h1>
                                    <p className="text-slate-600 text-base font-medium mt-3 leading-relaxed">
                                        {activeVideo.description || "Master Zlendo Realty's intelligent AI design tools with this step-by-step tutorial."}
                                    </p>
                                    <div className="flex items-center gap-4 mt-4 mb-6 pb-6 border-b border-black/5 text-sm text-slate-500 font-bold">
                                        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {activeVideo.duration}</span>
                                    </div>

                                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-slate-50 p-6 rounded-2xl border border-black/5">
                                        <div className="max-w-xl">
                                            <h3 className="font-black text-slate-900 text-lg mb-1.5">Put this into practice today</h3>
                                            <p className="text-slate-600 font-medium text-sm leading-relaxed">
                                                Open the studio and try these latest tools on your own project for free!
                                            </p>
                                        </div>
                                        <a
                                            href="https://app.zlendorealty.com/signup"
                                            className="shrink-0 w-full md:w-auto px-8 py-3.5 bg-zlendo-teal text-white rounded-xl font-black text-sm hover:scale-105 hover:bg-teal-600 transition-all shadow-lg shadow-zlendo-teal/20 flex items-center justify-center gap-2 group"
                                        >
                                            Start For Free <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* ── RIGHT: Playlist sidebar ── */}
                            <div className="w-full lg:w-96 flex-shrink-0">
                                <div className="bg-white rounded-[24px] border border-slate-200 overflow-hidden shadow-xl shadow-slate-200/40">
                                    <div className="p-5 border-b border-slate-100 bg-slate-50">
                                        <h2 className="font-black text-slate-900 text-lg leading-snug">
                                            Zlendo Realty Tutorials
                                        </h2>
                                        <p className="text-sm text-slate-500 font-bold mt-1">
                                            {activeIndex + 1} / {playlistVideos.length} modules
                                        </p>
                                    </div>

                                    <div className="overflow-y-auto max-h-[600px] p-2">
                                        {playlistVideos.map((video: PlaylistVideo, index: number) => {
                                            const isActive = index === activeIndex;
                                            return (
                                                <button
                                                    key={index}
                                                    onClick={() => handleVideoSelect(index)}
                                                    className={`w-full flex items-start gap-3 p-2 rounded-xl text-left transition-all mb-1
                                                        ${isActive ? 'bg-teal-50 border border-teal-100 shadow-sm' : 'hover:bg-slate-50 border border-transparent'}`}
                                                >
                                                    <div className="relative w-28 aspect-video flex-shrink-0 rounded-lg overflow-hidden bg-slate-100 border border-slate-200/60 group">
                                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                                        <img
                                                            src={video.customThumbnail || `https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                                                            alt={video.title}
                                                            className="w-full h-full object-cover"
                                                        />
                                                        {isActive && (
                                                            <div className="absolute inset-0 bg-teal-900/50 flex items-center justify-center backdrop-blur-[1px]">
                                                                <Play className="w-5 h-5 text-white fill-white" />
                                                            </div>
                                                        )}
                                                        <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded backdrop-blur-sm">
                                                            {video.duration}
                                                        </div>
                                                    </div>

                                                    <div className="flex-1 min-w-0 flex flex-col justify-center pt-0.5">
                                                        <p className={`text-[13px] font-bold line-clamp-2 leading-tight
                                                            ${isActive ? 'text-teal-900' : 'text-slate-700'}`}>
                                                            {video.title}
                                                        </p>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div >
    );
}

