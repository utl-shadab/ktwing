"use client";
import React from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/Button";

const planContent: Record<string, { title: string; desc: string }> = {
    "sports-festival": {
        title: "Sports Festival",
        desc: "A celebration of physical prowess and traditional games."
    },
    "health": {
        title: "Health Initiatives",
        desc: "Bringing wellness and healthcare access to every village."
    },
    "women-empowerment": {
        title: "Women Empowerment",
        desc: "Programs designed to uplift and enable Nari Shakti."
    },
    "youth": {
        title: "Youthful Enthusiasm",
        desc: "Channeling the energy of Baghpat's youth towards nation building."
    },
    "cultural": {
        title: "Cultural Heritage",
        desc: "Preserving and promoting our rich traditions and art forms."
    }
};

export default function PlanDetail() {
    const params = useParams();
    const slug = params.slug as string;
    const content = planContent[slug] || { title: slug.replace(/-/g, " "), desc: "Program details coming soon." };

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-background">
            <div className="max-w-4xl mx-auto text-center">
                <span className="text-luxury-gold uppercase tracking-widest font-bold mb-4 block">Our Plan</span>
                <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-8 capitalize">
                    {content.title}
                </h1>
                <p className="text-xl text-foreground/70 leading-relaxed mb-12">
                    {content.desc}
                </p>

                <div className="p-12 rounded-3xl bg-foreground/5 border border-foreground/10">
                    <h3 className="text-2xl font-bold text-foreground mb-4">Under Development</h3>
                    <p className="text-foreground/60 mb-8">
                        We are currently expanding this initiative. Stay tuned for full details.
                    </p>
                    <Button variant="outline">Back to Home</Button>
                </div>
            </div>
        </div>
    );
}
