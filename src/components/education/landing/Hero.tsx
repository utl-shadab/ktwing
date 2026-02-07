"use client";
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/education/ui/Button';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function Hero() {
    const router = useRouter();

    return (
        <section className="relative py-20 lg:py-32 overflow-hidden">
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8 px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-bold tracking-wide mb-6 border border-blue-100">
                        New: JEE Advanced Crash Course
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 tracking-tight leading-[1.1]">
                        Master your future with <span className="text-blue-600">focus.</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-xl text-neutral-600 max-w-2xl leading-relaxed"
                >
                    World-class education and board preparation designed for clarity.
                    No distractions, just learning.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col sm:flex-row gap-4 pt-4"
                >
                    <Button
                        size="lg"
                        className="rounded-full px-8"
                        onClick={() => router.push('/education/courses')}
                    >
                        Explore Courses
                    </Button>
                    <Button
                        variant="secondary"
                        size="lg"
                        className="rounded-full px-8"
                        onClick={() => router.push('/education/signup')}
                    >
                        Start Learning
                    </Button>
                </motion.div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[800px] h-[800px] bg-gradient-to-tr from-blue-50 to-purple-50 rounded-full blur-3xl opacity-50" />
        </section>
    );
}
