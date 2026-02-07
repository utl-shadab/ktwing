"use client";
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function LegacyTimeline() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".timeline-card");

            const tl = gsap.to(cards, {
                xPercent: -100 * (cards.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: triggerRef.current,
                    pin: true,
                    scrub: 1, // Smooth interaction
                    snap: 1 / (cards.length - 1),
                    end: () => "+=" + (sectionRef.current?.offsetWidth || 0),
                }
            });
        }, triggerRef);

        return () => ctx.revert();
    }, []);

    const timelineData = [
        { year: "Ancient Roots", title: "The Warrior's Game", desc: "Born from the soil of India, a test of strength and breath." },
        { year: "1936", title: "Global Recognition", desc: "First demonstrated at the Berlin Olympics, capturing world attention." },
        { year: "2014", title: "Pro League Era", desc: "The sport transforms into a high-octane televised spectacle." },
        { year: "2026", title: "Kabaddi Wing", desc: "The future is here. Luxury, Technology, and Tradition converge." },
    ];

    return (
        <section ref={triggerRef} className="relative w-full h-screen overflow-hidden bg-luxury-charcoal text-white">
            <div
                ref={sectionRef}
                className="flex h-full w-[400%] relative" // 4 cards = 400% width container logic handled differently usually, but let's try flex row
            >
                {timelineData.map((item, index) => (
                    <div
                        key={index}
                        className="timeline-card w-screen h-full flex-shrink-0 flex items-center justify-center p-8 border-r border-white/5 relative"
                    >
                        {/* Background Number */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-bold text-white/5 select-none font-heading">
                            {index + 1}
                        </div>

                        <div className="relative z-10 max-w-2xl bg-luxury-black/40 backdrop-blur-md p-10 border border-white/10 rounded-2xl">
                            <span className="text-luxury-gold text-lg tracking-widest uppercase mb-4 block">{item.year}</span>
                            <h3 className="text-5xl md:text-7xl font-heading font-bold mb-6">{item.title}</h3>
                            <p className="text-xl text-white/70 leading-relaxed font-sans">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
