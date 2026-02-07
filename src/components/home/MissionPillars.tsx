"use client";
import React, { useRef } from "react";
import { Sparkles, Trophy, HeartHandshake } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";
import clsx from "clsx";

export default function MissionPillars() {
    const container = useRef<HTMLDivElement>(null);
    const lang = useSelector((state: RootState) => state.language.lang);
    // @ts-ignore
    const t = (key: string) => translations[lang][key] || key;

    const pillars = [
        { key: "spirituality", icon: Sparkles, color: "text-purple-400" },
        { key: "sports", icon: Trophy, color: "text-luxury-gold" },
        { key: "empowerment", icon: HeartHandshake, color: "text-blue-400" },
    ];

    return (
        <section className="py-24 px-6 bg-luxury-charcoal relative">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pillars.map((item) => (
                        <div
                            key={item.key}
                            className="group p-10 rounded-3xl bg-luxury-black border border-white/5 hover:border-luxury-gold/30 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className={clsx("w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110", item.color)}>
                                <item.icon size={28} />
                            </div>

                            <h3 className="text-2xl font-heading font-bold text-white mb-4 group-hover:text-luxury-gold transition-colors">{t(`sec.${item.key}`)}</h3>
                            <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                                {t(`sec.${item.key}.desc`)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
