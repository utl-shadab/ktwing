"use client";
import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';

const HeroSection = () => {
    const container = useRef(null);
    const contentRef = useRef(null);
    const topTextRef = useRef(null);
    const titleRef = useRef(null);
    const featureRef = useRef(null);

    const features = ["Strength", "Agility", "Heritage"];

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.2 } });

        tl.to(topTextRef.current, { opacity: 1, y: 0, delay: 0.5 })
            .to(titleRef.current, { opacity: 1, scale: 1, y: 0 }, "-=0.8")
            .to(featureRef.current, { opacity: 1 }, "-=0.5")
            .to(".feature-word", {
                y: 0,
                opacity: 1,
                stagger: 0.2,
                ease: "back.out(1.7)"
            }, "-=0.5");
    }, []);

    return (
        <section
            ref={container}
            className="relative w-full h-screen md:h-[120vh] flex flex-col items-center justify-start pt-60 overflow-hidden bg-[#050505] text-center"
        >
            {/* 1. IMAGE LAYER - The Action */}
            <Image
                src="/team.png"
                alt="Kabaddi Team"
                width={1920}
                height={1080}
                priority
                className="absolute bottom-0 w-full h-[200px] md:h-auto object-cover z-0 grayscale-[30%] contrast-[1.2] brightness-[0.7]"
            />

            {/* 2. SPORTY OVERLAY LAYER (Z-5) */}
            <div className="absolute inset-0 z-[5] pointer-events-none">

                {/* Top Stadium Floodlight Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(198,168,124,0.2)_0%,transparent_60%)]" />

                {/* Athletic Mesh Texture (Jerseys/Equipment vibe) */}
                <div className="absolute inset-0 opacity-[0.5] mix-blend-overlay"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3h1v1H1V3zm2-2h1v1H3V1z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")` }}
                />

                {/* Heavy Sport Vignette */}
                {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000000_100%)] opacity-90" /> */}

                {/* Ground Blend (Ensures the image fades into the black floor) */}
                <div className="absolute inset-x-0 bottom-0 h-1/3" />
            </div>

            {/* 3. CONTENT LAYER (Z-10) */}
            <div ref={contentRef} className="relative z-10 flex flex-col items-center gap-4 md:gap-6 max-w-5xl px-6">

                {/* Kickoff Line */}
                <p
                    ref={topTextRef}
                    className="text-luxury-gold uppercase text-xs md:text-sm font-black opacity-0 translate-y-4"
                >
                    Power rooted in the soil
                </p>

                {/* Main Branding - Impactful & Italic */}
                <h1
                    ref={titleRef}
                    className="font-heading text-4xl md:text-[8rem] font-black  uppercase tracking-tighter text-white opacity-0 scale-95 leading-[0.8] [text-shadow:_0_20px_50px_rgba(0,0,0,1)]"
                >
                    KT Wing
                </h1>

                {/* Sub-features with athletic styling */}
                <div ref={featureRef} className="flex gap-4 md:gap-8 mt-2 opacity-0">
                    {features.map((word, i) => (
                        <span key={i} className="feature-word flex items-center gap-2 text-white/80 text-sm md:text-lg font-bold  tracking-widest uppercase opacity-0 translate-y-4">
                            <span className="w-1.5 h-1.5 bg-luxury-gold rotate-45" /> {word}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;