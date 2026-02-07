import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function KabaddiPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 bg-luxury-black">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-20 border-b border-white/10 pb-8">
                    <div>
                        <span className="text-kabaddi-red font-bold tracking-widest uppercase mb-2 block">Season 2026</span>
                        <h1 className="text-6xl md:text-9xl font-heading font-bold text-white uppercase leading-[0.8]">Pro<br />League</h1>
                    </div>
                    <div className="max-w-md">
                        <p className="text-white/60 mb-6">
                            Experience the intensity. The world's top teams collide in a display of power, speed, and strategy.
                        </p>
                        <div className="flex gap-4">
                            <Button variant="primary">View Schedule</Button>
                            <Button variant="outline">Standings</Button>
                        </div>
                    </div>
                </div>

                {/* Grid of Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="group relative aspect-[4/3] bg-luxury-charcoal rounded-3xl overflow-hidden border border-white/5">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                        {/* Image Placeholder */}
                        <div className="absolute inset-0 bg-[url('https://placehold.co/800x600/8B0000/FFF?text=Teams')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-60"></div>

                        <div className="absolute bottom-8 left-8 z-20">
                            <h3 className="text-4xl font-heading font-bold text-white mb-2">Teams</h3>
                            <p className="text-white/70 mb-4">Meet the warriors.</p>
                            <Link href="/kabaddi/teams">
                                <Button variant="glass" size="sm" icon>Explore Teams</Button>
                            </Link>
                        </div>
                    </div>

                    <div className="group relative aspect-[4/3] bg-luxury-charcoal rounded-3xl overflow-hidden border border-white/5">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                        {/* Image Placeholder */}
                        <div className="absolute inset-0 bg-[url('https://placehold.co/800x600/111/FFF?text=Players')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-60"></div>

                        <div className="absolute bottom-8 left-8 z-20">
                            <h3 className="text-4xl font-heading font-bold text-white mb-2">Players</h3>
                            <p className="text-white/70 mb-4">Heroes of the mat.</p>
                            <Link href="/kabaddi/players">
                                <Button variant="glass" size="sm" icon>View Profiles</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
