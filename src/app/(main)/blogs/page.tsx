"use client";
import React from "react";
import Link from "next/link";
import { Tag, ArrowRight } from "lucide-react";

export default function BlogsPage() {
    const blogs = [1, 2, 3];

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-background">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-5xl font-heading font-bold text-foreground mb-12">Expert Insights</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((item, i) => (
                        <div key={i} className="group bg-luxury-charcoal/30 border border-white/5 rounded-3xl overflow-hidden hover:border-luxury-gold/30 transition-all duration-300">
                            <div className="p-8">
                                <div className="flex items-center gap-2 text-luxury-gold text-xs font-bold uppercase tracking-wider mb-4">
                                    <Tag size={12} />
                                    <span>Training Tips</span>
                                </div>
                                <h3 className="text-2xl font-bold font-heading text-white mb-4 group-hover:text-luxury-gold transition-colors">
                                    The Science of Kabaddi Agility
                                </h3>
                                <p className="text-white/60 text-sm mb-8 line-clamp-3">
                                    Discover the biomechanics behind the raid and defense movement. Essential reading for aspiring athletes.
                                </p>

                                <Link href={`/blogs/${item}`} className="inline-flex items-center gap-2 text-white font-bold hover:text-luxury-gold transition-colors">
                                    Read Article <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
