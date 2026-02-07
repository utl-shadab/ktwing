"use client";
import React from "react";
import Link from "next/link";

export default function BlogSlugPage({ params }: { params: { slug: string } }) {
    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-background">
            <div className="max-w-3xl mx-auto">
                <Link href="/blogs" className="text-luxury-gold text-sm font-bold uppercase tracking-wider mb-8 block hover:underline">
                    &larr; All Articles
                </Link>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
                    The Science of Kabaddi Agility {params.slug}
                </h1>
                <div className="flex items-center gap-4 mb-12 text-foreground/50 text-sm">
                    <span>By Coach Sharma</span>
                    <span>&bull;</span>
                    <span>5 Min Read</span>
                </div>
                <div className="prose prose-lg prose-invert text-foreground/80">
                    <p>
                        Kabaddi is not just a game of strength; it is a game of calculated movement and explosive power.
                        In this article, we explore the training drills that top athletes use to improve their reaction time.
                    </p>
                    <h3>1. The Ladder Drill</h3>
                    <p>
                        Footwork is everything. Ladder drills help in developing the quick-twitch muscle fibers required for dodging.
                    </p>
                </div>
            </div>
        </div>
    );
}
