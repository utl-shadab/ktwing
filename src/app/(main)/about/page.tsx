"use client";
import React from "react";
import { Button } from "@/components/ui/Button";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";

export default function About() {
    const lang = useSelector((state: RootState) => state.language.lang);
    // @ts-ignore
    const t = (key: string) => translations[lang][key] || key;

    return (
        <div className="pt-32 bg-background min-h-screen text-foreground">

            {/* 1. Introduction */}
            <section className="px-6 pb-24">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <span className="text-luxury-gold uppercase tracking-widest font-bold text-sm block mb-4">Who We Are</span>
                        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8">
                            We Are <br /> KT Wing.
                        </h1>
                        <p className="text-lg opacity-70 leading-relaxed mb-8">
                            A revolutionary platform dedicated to the holistic development of Baghpat. By merging the discipline of sports with the power of education, we are crafting a future where every individual can thrive.
                        </p>
                        <div className="flex gap-8">
                            <div>
                                <span className="block text-4xl font-bold text-luxury-gold mb-2">50+</span>
                                <span className="text-sm opacity-60 uppercase tracking-widest">Villages</span>
                            </div>
                            <div>
                                <span className="block text-4xl font-bold text-luxury-gold mb-2">10k+</span>
                                <span className="text-sm opacity-60 uppercase tracking-widest">Lives Impacted</span>
                            </div>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        <div className="aspect-[4/3] rounded-[3rem] overflow-hidden bg-foreground/5 relative">
                            {/* Placeholder Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-foreground/10 font-heading font-bold text-4xl">Intro Image</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Our Inspiration */}
            <section className="px-6 py-24 bg-foreground/5 relative overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <span className="text-luxury-gold uppercase tracking-widest font-bold text-sm block mb-4">Driving Force</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">Our Inspiration</h2>
                        <p className="text-lg opacity-70 leading-relaxed mb-6">
                            Inspired by the resilience of our ancestors and the untamed spirit of the soil of Baghpat. We believe that true strength comes from staying rooted while reaching for the sky.
                        </p>
                        <p className="opacity-70 leading-relaxed">
                            "To serve the land is to serve the future."
                        </p>
                    </div>
                    <div className="w-full md:w-1/2">
                        <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-background relative rotate-[-2deg] hover:rotate-0 transition-transform duration-500 shadow-2xl">
                            <div className="absolute inset-0 flex items-center justify-center text-foreground/10 font-heading font-bold text-4xl">Inspiration</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Our Vision */}
            <section className="px-6 py-24">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <span className="text-luxury-gold uppercase tracking-widest font-bold text-sm block mb-4">Future Blueprint</span>
                        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8">Our Vision</h2>
                        <ul className="space-y-6">
                            {[
                                "To create a world-class sports ecosystem in rural India.",
                                "To provide accessible, high-quality education to every child.",
                                "To empower women to become leaders of change.",
                                "To make Baghpat a model district for development."
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-4 text-lg opacity-80">
                                    <span className="w-2 h-2 mt-2.5 rounded-full bg-luxury-gold shrink-0"></span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="w-full md:w-1/2">
                        <div className="aspect-square rounded-full border border-foreground/10 flex items-center justify-center p-12 relative">
                            <div className="absolute inset-0 border border-luxury-gold/20 rounded-full scale-90 animate-pulse"></div>
                            <div className="text-center">
                                <span className="block text-6xl md:text-8xl font-heading font-bold text-luxury-gold mb-4">2026</span>
                                <span className="uppercase tracking-widest opacity-60">Target Year</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Gallery Preview */}
            <section className="px-6 py-24 bg-luxury-black text-white">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <h2 className="text-4xl font-heading font-bold mb-4">Moments of Glory</h2>
                    <p className="opacity-60 max-w-2xl mx-auto">Glimpses into our journey so far.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto mb-12">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-square bg-white/10 rounded-2xl overflow-hidden hover:opacity-80 transition-opacity">
                            {/* Placeholder */}
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">View Full Gallery</Button>
                </div>
            </section>

        </div>
    );
}
