"use client";
import React from "react";

export default function GalleryPage() {
    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-luxury-gold uppercase tracking-widest font-bold text-sm block mb-2">Visual Journey</span>
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-foreground">Gallery</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                        <div key={i} className="aspect-square bg-foreground/5 rounded-2xl overflow-hidden relative group cursor-pointer">
                            <div className="absolute inset-0 bg-luxury-black/0 group-hover:bg-luxury-black/20 transition-colors duration-300 z-10"></div>
                            {/* Simulated Image */}
                            <div className="w-full h-full bg-gradient-to-br from-foreground/10 to-transparent flex items-center justify-center text-foreground/20 font-heading font-bold text-8xl scale-125 group-hover:scale-100 transition-transform duration-700">
                                {i}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
