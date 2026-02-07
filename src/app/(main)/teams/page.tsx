"use client";
import React from "react";
import { Users } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";

export default function TeamsPage() {
    const lang = useSelector((state: RootState) => state.language.lang);
    // @ts-ignore
    const t = (key: string) => translations[lang][key] || key;

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-4">
                        League Teams
                    </h1>
                    <p className="text-foreground/70 text-lg max-w-2xl">
                        Meet the titans of the Baghpat Kabaddi League.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((team) => (
                        <div key={team} className="group relative aspect-[4/5] bg-foreground/5 rounded-3xl overflow-hidden border border-foreground/10 hover:border-luxury-gold/50 transition-colors duration-500">
                            <div className="absolute inset-0 flex items-center justify-center text-foreground/20">
                                <Users size={64} />
                            </div>
                            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-background to-transparent">
                                <h3 className="text-2xl font-bold text-foreground group-hover:text-luxury-gold transition-colors">Team {team}</h3>
                                <p className="text-foreground/60">Baghpat Warriors</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
