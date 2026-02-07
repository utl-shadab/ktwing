"use client";
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";

export default function VisionTimeline() {
    const triggerRef = useRef<HTMLDivElement>(null);
    // @ts-ignore
    const lang = useSelector((state: RootState) => state.language.lang);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();

        // DESKTOP: Horizontal Pinning
        mm.add("(min-width: 768px)", () => {
            const sections = gsap.utils.toArray(".vision-section");

            gsap.to(sections, {
                xPercent: -100 * (sections.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: triggerRef.current,
                    pin: true,
                    scrub: 1,
                    snap: 1 / (sections.length - 1),
                    end: "+=3000",
                    invalidateOnRefresh: true,
                }
            });
        });

        // MOBILE: Vertical Draw Line & Fade In
        mm.add("(max-width: 767px)", () => {
            // Draw Line Animation
            gsap.fromTo(".mobile-timeline-line",
                { height: "0%" },
                {
                    height: "100%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".mobile-timeline-container",
                        start: "top center",
                        end: "bottom center",
                        scrub: 0.5
                    }
                }
            );

            // Item Animations
            const mobileItems = gsap.utils.toArray(".mobile-timeline-item");
            mobileItems.forEach((item: any) => {
                // Fade In
                gsap.fromTo(item,
                    { opacity: 0, x: -20 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 0.6,
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                        }
                    }
                );

                // Activate Dot
                const dot = item.querySelector(".mobile-timeline-dot");
                const dotInner = item.querySelector(".mobile-timeline-dot-inner");

                if (dot && dotInner) {
                    ScrollTrigger.create({
                        trigger: item,
                        start: "top 55%",
                        onEnter: () => {
                            gsap.to(dot, { borderColor: "#C6A87C", duration: 0.3 });
                            gsap.to(dotInner, { backgroundColor: "#C6A87C", duration: 0.3 });
                        },
                        onLeaveBack: () => {
                            gsap.to(dot, { borderColor: "rgba(255,255,255,0.2)", duration: 0.3 });
                            gsap.to(dotInner, { backgroundColor: "rgba(255,255,255,0.2)", duration: 0.3 });
                        }
                    });
                }
            });
        });

        return () => mm.revert();
    }, []);

    const timelineData = [
        {
            year: "The Past",
            title: "Ancient Roots",
            desc: "From the soil of the heartland, a game of breath and bravery was born. It was raw, it was real, and it was ours.",
            bg: "bg-luxury-charcoal"
        },
        {
            year: "The Present",
            title: "Global Stage",
            desc: "Today, Kabaddi is a televised spectacle. Technology meets tradition. Athletes are icons. The world is watching.",
            bg: "bg-luxury-black"
        },
        {
            year: "The Future",
            title: "KT Wing Era",
            desc: "We are building the future infrastructure. AI-driven analytics, world-class academies, and a holistic ecosystem for champions.",
            bg: "bg-[#0a0a0a]"
        },
    ];

    return (
        <section ref={triggerRef} className="relative w-full text-foreground bg-luxury-black">

            {/* DESKTOP LAYOUT (Horizontal) */}
            <div className="hidden md:flex h-screen w-[300%] overflow-hidden">
                {timelineData.map((item, index) => (
                    <div
                        key={index}
                        className={`vision-section w-screen h-full flex-shrink-0 flex items-center justify-center p-20 relative ${item.bg}`}
                    >
                        <div className="absolute top-0 right-0 p-10 text-[8vw] font-bold text-white/5 font-heading pointer-events-none select-none">
                            {item.year}
                        </div>

                        <div className="grid grid-cols-2 gap-12 items-center w-full mx-auto z-10 w-full">
                            <div className="space-y-6">
                                <span className="text-luxury-gold uppercase tracking-[0.3em] font-medium block">Phase {index + 1}</span>
                                <h3 className="text-7xl font-heading font-bold text-white leading-tight">{item.title}</h3>
                                <p className="text-2xl text-white/60 font-sans leading-relaxed">{item.desc}</p>
                            </div>
                            <div className="w-full aspect-video rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-luxury-gold/20 to-transparent opacity-50 group-hover:scale-110 transition-transform duration-700" />
                                <div className="text-3xl font-heading font-bold text-white/20 uppercase">Vision Visual {index + 1}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* MOBILE LAYOUT (Vertical) */}
            <div className="mobile-timeline-container md:hidden py-20 px-6 relative overflow-hidden">
                {/* Vertical Line Container - Centered to Dot (35px left + 1px center = 36px) */}
                <div className="absolute left-[35px] top-0 bottom-0 w-[2px] bg-white/10 z-0">
                    <div className="mobile-timeline-line w-full bg-luxury-gold origin-top" style={{ height: '0%' }}></div>
                </div>

                <div className="space-y-20 relative z-10">
                    {timelineData.map((item, index) => (
                        <div key={index} className="mobile-timeline-item relative pl-12">
                            {/* Dot - Starts partially transparent */}
                            <div className="mobile-timeline-dot absolute left-0 top-2 w-6 h-6 rounded-full border-2 border-white/20 bg-luxury-black z-10 flex items-center justify-center transition-colors duration-500">
                                <div className="mobile-timeline-dot-inner w-2 h-2 rounded-full bg-white/20 transition-colors duration-500" />
                            </div>

                            <div className="space-y-4">
                                <span className="text-luxury-gold uppercase tracking-widest text-xs font-bold">{item.year}</span>
                                <h3 className="text-4xl font-heading font-bold text-white leading-none">{item.title}</h3>

                                <div className="w-full aspect-video rounded-2xl bg-white/5 border border-white/10 my-6 overflow-hidden">
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-luxury-gold/10 to-transparent">
                                        <span className="text-white/20 font-bold uppercase text-sm">Visual Phase {index + 1}</span>
                                    </div>
                                </div>

                                <p className="text-white/60 text-lg leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Progress Indicator (Desktop Only) */}
            {/* <div className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 gap-4 z-50">
                {timelineData.map((_, i) => (
                    <div key={i} className="w-2 h-2 rounded-full bg-white/20" />
                ))}
            </div> */}
        </section>
    );
}
