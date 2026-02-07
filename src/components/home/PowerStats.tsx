"use client";
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stats = [
    { label: "Elite Athletes", value: 200, suffix: "+" },
    { label: "Partner Schools", value: 100, suffix: "+" },
    { label: "Community", value: 1, suffix: "M+" }, // 1M+
    { label: "Matches", value: 500, suffix: "" },
];

export default function PowerStats() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            // Animate numbers
            gsap.from(".stat-value", {
                textContent: 0,
                duration: 2,
                ease: "power2.out",
                snap: { textContent: 1 },
                stagger: 0.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            });

            // Fade up labels
            gsap.from(".stat-label", {
                y: 20,
                opacity: 0,
                duration: 1,
                delay: 0.5,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            });

        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-32 bg-luxury-black text-white relative border-y border-white/5">
            <div className="w-full mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                {stats.map((stat, i) => (
                    <div key={i} className="flex flex-col items-center">
                        <div className="text-6xl md:text-8xl font-bold font-heading text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30 flex items-baseline justify-center">
                            <span className="stat-value">{stat.value}</span>
                            <span className="text-4xl ml-1 text-luxury-gold">{stat.suffix}</span>
                        </div>
                        <p className="stat-label mt-4 text-sm uppercase tracking-widest text-white/50">{stat.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
