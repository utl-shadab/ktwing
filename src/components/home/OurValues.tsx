"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Scale, ShieldCheck, Heart, Users } from "lucide-react";

const values = [
    {
        title: "Social Equality",
        desc: "To provide equal opportunities and respect to every individual.",
        icon: Scale
    },
    {
        title: "Integrity",
        desc: "Maintaining transparency and ethics in its operations.",
        icon: ShieldCheck
    },
    {
        title: "Dedication",
        desc: "Working with full dedication and devotion to achieve your goal.",
        icon: Heart
    },
    {
        title: "Collaboration",
        desc: "To take every member of the community along and value their contribution.",
        icon: Users
    }
];

export default function OurValues() {
    const container = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.fromTo(".value-card",
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, { scope: container });

    return (
        <section ref={container} className="py-24 px-6 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-luxury-gold uppercase tracking-widest font-bold text-sm block mb-2">Core Principles</span>
                    <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground">Our Values</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((v, i) => (
                        <div key={i} className="value-card p-8 rounded-3xl bg-foreground/5 border border-foreground/10 hover:border-luxury-gold/50 transition-colors duration-300">
                            <div className="w-12 h-12 bg-luxury-gold/10 text-luxury-gold rounded-xl flex items-center justify-center mb-6">
                                <v.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-3">{v.title}</h3>
                            <p className="text-foreground/60 text-sm leading-relaxed">{v.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
