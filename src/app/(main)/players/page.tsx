"use client";
import React from "react";
import { User } from "lucide-react";

export default function PlayersPage() {
    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-4">
                        Start Players
                    </h1>
                    <p className="text-foreground/70 text-lg max-w-2xl">
                        The rising stars of Bagphat.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((player) => (
                        <div key={player} className="group relative aspect-[3/4] bg-foreground/5 rounded-3xl overflow-hidden border border-foreground/10 hover:border-luxury-gold/50 transition-colors duration-500 cursor-pointer">
                            <div className="absolute inset-0 flex items-center justify-center text-foreground/20">
                                <User size={48} />
                            </div>
                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
                                <h3 className="text-xl font-bold text-foreground">Player {player}</h3>
                                <span className="text-luxury-gold text-xs uppercase tracking-wider">Raider</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
