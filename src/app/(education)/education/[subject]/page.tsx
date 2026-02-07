"use client";
import React from "react";
import { subjects } from "@/data/education";
import Link from "next/link";
import { ArrowLeft, PlayCircle, Clock } from "lucide-react";
import { notFound } from "next/navigation";

export default function SubjectPage({ params }: { params: { subject: string } }) {
    const subjectData = subjects.find(s => s.id === params.subject);

    if (!subjectData) {
        notFound();
    }

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 bg-background">
            <div className="max-w-7xl mx-auto">
                <Link href="/education" className="inline-flex items-center gap-2 text-foreground/50 hover:text-luxury-gold mb-8 transition-colors">
                    <ArrowLeft size={16} /> Back to Academy
                </Link>

                {/* Hero */}
                <div className={`w-full p-12 rounded-3xl bg-gradient-to-br ${subjectData.color} mb-12 relative overflow-hidden`}>
                    <div className="relative z-10">
                        <h1 className="text-5xl font-heading font-bold text-white mb-4 capitalize">{subjectData.title}</h1>
                        <p className="text-white/80 text-xl max-w-2xl">{subjectData.description}</p>
                    </div>
                    <div className="absolute top-0 right-0 p-12 opacity-10 text-9xl font-bold text-white pointer-events-none">
                        {subjectData.title.charAt(0)}
                    </div>
                </div>

                {/* Class List */}
                <h2 className="text-2xl font-heading font-bold text-foreground mb-8">Available Classes</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {subjectData.classes.map((cls) => (
                        <Link key={cls.id} href={`/education/${params.subject}/${cls.id}`} className="group relative block">
                            <div className="aspect-video bg-luxury-charcoal rounded-2xl overflow-hidden border border-white/10 group-hover:border-luxury-gold/50 transition-all duration-300">
                                <img src={cls.thumbnail} alt={cls.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <PlayCircle size={24} className="text-white fill-white/20" />
                                    </div>
                                </div>
                                <div className="absolute bottom-4 right-4 bg-black/60 px-2 py-1 rounded-md text-xs text-white flex items-center gap-1 backdrop-blur-sm">
                                    <Clock size={10} /> {cls.duration}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-foreground mt-4 group-hover:text-luxury-gold transition-colors">{cls.title}</h3>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
