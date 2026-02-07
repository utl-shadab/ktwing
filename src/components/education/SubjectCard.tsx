"use client";
import React from "react";
import Link from "next/link";
import { Sigma, Atom, FlaskConical, Dna, ArrowRight } from "lucide-react";
import clsx from "clsx";

const iconMap: any = {
    Sigma, Atom, FlaskConical, Dna
};

interface SubjectCardProps {
    id: string;
    title: string;
    description: string;
    color: string;
    icon: string;
}

export default function SubjectCard({ id, title, description, color, icon }: SubjectCardProps) {
    const Icon = iconMap[icon] || Atom;

    return (
        <Link
            href={`/education/${id}`}
            className="group relative block p-8 rounded-3xl overflow-hidden bg-luxury-charcoal border border-white/5 transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:-translate-y-2"
        >
            {/* Hover Gradient Background */}
            <div className={clsx("absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br", color)} />

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                    <div className={clsx("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br text-white shadow-lg", color)}>
                        <Icon size={28} />
                    </div>

                    <h3 className="text-2xl font-bold font-heading text-white mb-3">{title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{description}</p>
                </div>

                <div className="mt-8 flex items-center gap-2 text-luxury-gold font-bold text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span>Explore Course</span>
                    <ArrowRight size={16} />
                </div>
            </div>
        </Link>
    );
}
