"use client";
import React from "react";
import { subjects } from "@/data/education";
import Link from "next/link";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function VideoPage({ params }: { params: { subject: string, video: string } }) {
    const subjectData = subjects.find(s => s.id === params.subject);
    const videoData = subjectData?.classes.find(c => c.id === params.video);

    if (!subjectData || !videoData) {
        notFound();
    }

    return (
        <div className="min-h-screen pt-24 pb-20 bg-background">
            <div className="max-w-7xl mx-auto px-6">
                <Link href={`/education/${params.subject}`} className="inline-flex items-center gap-2 text-foreground/50 hover:text-luxury-gold mb-6 transition-colors">
                    <ArrowLeft size={16} /> Back to {subjectData.title}
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Player Area */}
                    <div className="lg:col-span-2">
                        <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative group">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <p className="text-white/30 text-lg">Video Player Placeholder ({videoData.title})</p>
                            </div>
                            {/* Controls Overlay Mockup */}
                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="w-full h-1 bg-white/20 rounded-full mb-4">
                                    <div className="w-1/3 h-full bg-luxury-gold rounded-full"></div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">{videoData.title}</h1>
                            <p className="text-foreground/60 leading-relaxed">
                                In this lesson, we cover the fundamentals of {subjectData.title}.
                                Ensure you have your notebook ready. This module covers key concepts required for the upcoming exams.
                            </p>
                        </div>
                    </div>

                    {/* Sidebar / Playlist */}
                    <div className="lg:col-span-1">
                        <div className="bg-luxury-charcoal/30 border border-white/5 rounded-3xl p-6">
                            <h3 className="text-xl font-bold font-heading text-foreground mb-6">Course Content</h3>
                            <div className="space-y-4">
                                {subjectData.classes.map((cls, index) => (
                                    <Link
                                        key={cls.id}
                                        href={`/education/${params.subject}/${cls.id}`}
                                        className={`flex items-start gap-4 p-4 rounded-xl transition-all ${cls.id === params.video ? 'bg-luxury-gold/10 border border-luxury-gold/20' : 'hover:bg-white/5'}`}
                                    >
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-foreground/50 mt-1">
                                            {index + 1}
                                        </div>
                                        <div>
                                            <h4 className={`font-bold text-sm ${cls.id === params.video ? 'text-luxury-gold' : 'text-foreground'}`}>{cls.title}</h4>
                                            <span className="text-xs text-foreground/40">{cls.duration}</span>
                                        </div>
                                        {cls.id === params.video && <CheckCircle size={16} className="text-luxury-gold ml-auto" />}
                                    </Link>
                                ))}
                            </div>

                            <div className="mt-8 pt-6 border-t border-white/5">
                                <Button size="sm" className="w-full">Download Resources</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
