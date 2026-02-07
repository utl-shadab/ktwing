"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Users, Heart, BookOpen, Star, Music, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const programs = [
    {
        id: "sports",
        title: "Sports Festival",
        desc: "Annual mega-event promoting physical fitness and competitive spirit across 50+ villages.",
        icon: Star,
        color: "from-orange-400 to-red-500"
    },
    {
        id: "health",
        title: "Health",
        desc: "Free medical camps, yoga workshops, and nutrition awareness drives for rural wellbeing.",
        icon: Heart,
        color: "from-green-400 to-emerald-600"
    },
    {
        id: "women",
        title: "Women Empowerment",
        desc: "Skill development centers and leadership programs specifically designed for Nari Shakti.",
        icon: Users,
        color: "from-pink-400 to-rose-500"
    },
    {
        id: "youth",
        title: "Youthful Enthusiasm",
        desc: "Channeling energy through career counseling, tech workshops, and soft skills training.",
        icon: BookOpen,
        color: "from-blue-400 to-indigo-600"
    },
    {
        id: "culture",
        title: "Cultural",
        desc: "Preserving heritage through folk art exhibitions, music festivals, and traditional melas.",
        icon: Music,
        color: "from-purple-400 to-violet-600"
    },
    {
        id: "prep",
        title: "Preparation Boards",
        desc: "Specialized coaching and mock tests for competitive exams (UPSC, SSC, Defence).",
        icon: Award,
        color: "from-yellow-400 to-amber-600"
    },
];

export default function KeyPrograms() {
    const container = useRef<HTMLDivElement>(null);
    const leftPanel = useRef<HTMLDivElement>(null);
    const rightPanel = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 768px)", () => {
            const trigger = ScrollTrigger.create({
                trigger: container.current,
                start: "top top",
                end: "bottom bottom",
                pin: leftPanel.current,
                pinSpacing: false,
            });
            return () => {
                // optional cleanup
            };
        });

        // Animate cards on scroll
        gsap.utils.toArray<HTMLElement>(".program-card").forEach((card) => {
            gsap.fromTo(card,
                { opacity: 0.5, scale: 0.95 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    scrollTrigger: {
                        trigger: card,
                        start: "top 80%",
                        end: "top 50%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

    }, { scope: container });

    return (
        <section ref={container} className="relative w-full min-h-screen flex flex-col md:flex-row bg-background">
            {/* Left Pinned Section */}
            <div ref={leftPanel} className="w-full md:w-1/2 h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 sticky top-0 bg-background/50 backdrop-blur-sm z-10 md:z-auto">
                <span className="text-luxury-gold uppercase tracking-widest font-bold mb-4">Our Initiatives</span>
                <h2 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6">
                    Key Programs <br /> & Initiatives
                </h2>
                <p className="text-foreground/60 text-lg max-w-md">
                    Driving holistic development through targeted interventions in critical sectors of society.
                </p>
            </div>

            {/* Right Scrollable Section */}
            <div ref={rightPanel} className="w-full md:w-1/2 flex flex-col gap-8 p-8 md:p-12 lg:p-24 pt-[50vh] md:pt-24 pb-24">
                {programs.map((p, i) => (
                    <div
                        key={p.id}
                        className="program-card min-h-[300px] rounded-3xl p-8 md:p-10 relative overflow-hidden group border border-foreground/5 bg-foreground/5"
                    >
                        {/* Gradient Background */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                        <div className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center text-white bg-gradient-to-br ${p.color} shadow-lg shadow-black/20 transform group-hover:-translate-y-2 transition-transform duration-500`}>
                            <p.icon size={32} />
                        </div>

                        <h3 className="text-3xl font-heading font-bold text-foreground mb-4">{p.title}</h3>
                        <p className="text-foreground/70 text-lg leading-relaxed">{p.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
