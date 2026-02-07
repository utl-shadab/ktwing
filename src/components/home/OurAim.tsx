"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";

gsap.registerPlugin(ScrollTrigger);

export default function OurAim() {
    const container = useRef<HTMLDivElement>(null);
    const lang = useSelector((state: RootState) => state.language.lang);
    // @ts-ignore
    const t = (key: string) => translations[lang][key] || key;

    useGSAP(() => {
        // Animate the gold label and the divider separately
        gsap.fromTo(".aim-fade",
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                    end: "top 60%",
                    scrub: true,
                }
            }
        );

        // The Clip-Path Reveal Logic
        gsap.fromTo(".reveal-text",
            { clipPath: "inset(0 100% 0 0)" },
            {
                clipPath: "inset(0 0% 0 0)",
                ease: "none",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 70%", // Starts when section is 70% from top
                    end: "top 20%",   // Finishes as you scroll further
                    scrub: 0.5,       // Smoothly follows scroll
                }
            }
        );
    }, { scope: container });

    const missionText = "To transform Baghpat into a hub of excellence through sports, education, and community empowerment.";

    return (
        <section ref={container} className="py-24 px-6 bg-background text-center flex flex-col items-center justify-center min-h-[70vh]">
            {/* Mission Label */}
            <span className="aim-fade block text-luxury-gold uppercase tracking-[0.3em] text-sm font-bold mb-8">
                {t("Our Mission")}
            </span>

            {/* Reveal Text Container */}
            <div className="relative w-full max-w-7xl">
                {/* Base Layer (Gray/Muted) */}
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white/20 leading-tight">
                    "{missionText}"
                </h2>

                {/* Overlay Layer (White/Reveal) */}
                <h2 className="reveal-text absolute top-0 left-0 text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight select-none">
                    "{missionText}"
                </h2>
            </div>

            {/* Decorative Divider */}
            <div className="aim-fade w-24 h-1 bg-gradient-to-r from-transparent via-luxury-gold to-transparent mt-12 opacity-50"></div>
        </section>
    );
}