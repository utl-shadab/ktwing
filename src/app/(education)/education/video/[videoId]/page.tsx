import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { subjects } from "@/data/education";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import clsx from "clsx";

interface PageProps {
    params: Promise<{
        videoId: string;
    }>;
}

export default async function VideoPage({ params }: PageProps) {
    const { videoId } = await params;

    // Find the class and its subject
    let currentClass: any = null;
    let currentSubject: any = null;

    for (const sub of subjects) {
        const foundClass = sub.classes.find(c => c.id === videoId);
        if (foundClass) {
            currentClass = foundClass;
            currentSubject = sub;
            break;
        }
    }

    if (!currentClass) {
        notFound();
    }

    // Find next/prev
    const currentIndex = currentSubject.classes.findIndex((c: any) => c.id === videoId);
    const prevClass = currentSubject.classes[currentIndex - 1];
    const nextClass = currentSubject.classes[currentIndex + 1];

    return (
        <div className="min-h-screen bg-black text-white pt-24 pb-12 flex flex-col items-center">
            <div className="w-full max-w-6xl px-6">
                {/* Navigation Header */}
                <div className="flex items-center justify-between mb-8">
                    <Link href={`/education/${currentSubject.id}`} className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm uppercase tracking-widest">
                        <ChevronLeft size={16} />
                        Back to {currentSubject.title}
                    </Link>
                    <div className="flex gap-2">
                        {prevClass && (
                            <Link href={`/education/video/${prevClass.id}`}>
                                <Button variant="outline" size="sm">Previous</Button>
                            </Link>
                        )}
                        {nextClass && (
                            <Link href={`/education/video/${nextClass.id}`}>
                                <Button variant="primary" size="sm" icon>Next Lesson</Button>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Video Player Container */}
                <div className="relative w-full aspect-video bg-luxury-charcoal rounded-3xl overflow-hidden shadow-2xl border border-white/10 group mb-10">
                    {/* Placeholder for YouTube Embed */}
                    <div className="absolute inset-0 flex items-center justify-center bg-[url('https://placehold.co/1920x1080/050505/222222.png?text=Video+Player')] bg-cover bg-center">
                        <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transition-transform duration-300 group-hover:scale-110 cursor-pointer">
                            <Play size={40} className="ml-2 text-white fill-white" />
                        </div>
                    </div>

                    {/* Progress Bar (Fake) */}
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                        <div className="h-full w-1/3 bg-luxury-gold relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform"></div>
                        </div>
                    </div>
                </div>

                {/* Info */}
                <div className="flex flex-col md:flex-row justify-between gap-12">
                    <div className="max-w-2xl">
                        <h1 className="text-3xl md:text-5xl font-heading font-bold mb-4">{currentClass.title}</h1>
                        <p className="text-white/60 leading-relaxed text-lg">
                            In this lesson, we explore the fundamental concepts of {currentClass.title}.
                            Designed to build a strong foundation for advanced topics in {currentSubject.title}.
                        </p>

                        <div className="mt-8 flex gap-4">
                            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-widest">
                                {currentSubject.title}
                            </div>
                            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-widest text-luxury-gold">
                                {currentClass.duration}
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-80 bg-luxury-charcoal p-6 rounded-2xl border border-white/5 h-fit">
                        <h3 className="text-sm uppercase tracking-widest text-white/50 mb-6">Up Next</h3>
                        {currentSubject.classes.map((c: any, idx: number) => (
                            <Link
                                key={c.id}
                                href={`/education/video/${c.id}`}
                                className={clsx(
                                    "flex items-center gap-4 p-3 rounded-lg transition-colors mb-2",
                                    c.id === videoId ? "bg-luxury-gold/10 border border-luxury-gold/20" : "hover:bg-white/5"
                                )}
                            >
                                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-white/10 text-white/70">
                                    {idx + 1}
                                </div>
                                <div>
                                    <p className={clsx("text-sm font-bold", c.id === videoId ? "text-luxury-gold" : "text-white")}>{c.title}</p>
                                    <p className="text-xs text-white/40">{c.duration}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
