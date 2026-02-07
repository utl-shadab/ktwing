"use client";
import React from "react";
import Hero from "@/components/education/landing/Hero";
import CategoryList from "@/components/education/landing/CategoryList";
import { Button } from "@/components/education/ui/Button";
import Link from "next/link";

export default function EducationPage() {
    return (
        <div className="space-y-20">
            <Hero />

            <CategoryList />

            {/* Featured Section Placeholder */}
            <section className="py-20 bg-neutral-900 rounded-3xl relative overflow-hidden text-center text-white p-12">
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold">Ready to start?</h2>
                    <p className="text-white/70 text-lg">
                        Join over 10,000 students achieving their dreams with KT Academy.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link href="/education/signup">
                            <Button size="lg" className="bg-white text-neutral-900 hover:bg-neutral-100 border-none">
                                Create Free Account
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 blur-[100px] opacity-30" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600 blur-[100px] opacity-30" />
            </section>
        </div>
    );
}
