"use client";
import React, { useRef } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import clsx from "clsx";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";

export default function RecentActivities() {
    const container = useRef<HTMLDivElement>(null);
    const lang = useSelector((state: RootState) => state.language.lang);
    // @ts-ignore
    const t = (key: string) => translations[lang][key] || key;

    const news = [1, 2, 3];

    return (
        <section className="py-24 bg-luxury-black border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
                <div>
                    <span className="text-luxury-gold uppercase tracking-widest text-sm font-bold block mb-2">{t('nav.community')}</span>
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-white">{t('sec.updates')}</h2>
                </div>
                <button className="hidden md:flex items-center gap-2 text-white/50 hover:text-white transition-colors uppercase text-sm tracking-widest">
                    View All <ArrowRight size={16} />
                </button>
            </div>

            {/* Horizontal Scroll Container */}
            <div className="flex gap-6 overflow-x-auto pb-8 px-6 snap-x snap-mandatory scrollbar-hide">
                <div className="w-[5vw] shrink-0"></div> {/* Spacer */}

                {news.map((id) => (
                    <div
                        key={id}
                        className="snap-center shrink-0 w-[85vw] md:w-[400px] group cursor-pointer"
                    >
                        <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 relative bg-luxury-charcoal border border-white/10">
                            <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors duration-500"></div>
                            {/* Placeholder Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-white/10 font-heading font-bold text-6xl">
                                {id}
                            </div>

                            <div className="absolute top-4 left-4 px-3 py-1 bg-luxury-black/80 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2 text-xs text-white/70">
                                <Calendar size={12} className="text-luxury-gold" />
                                Feb 2026
                            </div>
                        </div>

                        <h3 className="text-2xl font-heading font-bold text-white mb-3 group-hover:text-luxury-gold transition-colors line-clamp-2">
                            {t(`news.${id}.title`)}
                        </h3>
                        <p className="text-white/50 text-sm leading-relaxed line-clamp-3">
                            {t(`news.${id}.desc`)}
                        </p>
                    </div>
                ))}

                <div className="w-[5vw] shrink-0"></div> {/* Spacer */}
            </div>
        </section>
    );
}
