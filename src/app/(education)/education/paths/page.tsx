"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, User, BookOpen, Trophy } from 'lucide-react';
import Link from 'next/link';

const paths = [
    {
        id: 'path-10',
        title: 'Class 10 Topper Roadmap',
        description: 'A structured path to score 95%+ in Class 10 Boards. Covers Math, Science, and SST sequentially.',
        duration: '6 Months',
        courses: 3,
        level: 'Foundation',
        color: 'blue',
        steps: ['Mastering Real Numbers', 'Chemical Reactions', 'Rise of Nationalism in Europe', 'Trigonometry Mastery', 'Electricity & Magnetism', 'Exam Strategy']
    },
    {
        id: 'path-12-pcm',
        title: 'Class 12 PCM Board Mastery',
        description: 'Focused preparation for Physics, Chemistry, and Math. Designed for JEE aspirants appearing for boards.',
        duration: '8 Months',
        courses: 4,
        level: 'Advanced',
        color: 'purple',
        steps: ['Electrostatics & Current', 'Solutions & Electrochemistry', 'Calculus (Differentiation)', 'Optics & Modern Physics', 'Organic Chemistry', 'Integration & Probability']
    },
    {
        id: 'path-12-pcb',
        title: 'Class 12 PCB NEET + Boards',
        description: 'Balance your NEET prep with Board exam requirements. Focus on NCERT Biology completely.',
        duration: '8 Months',
        courses: 4,
        level: 'Advanced',
        color: 'emerald',
        steps: ['Reproduction in Organisms', 'Genetics & Evolution', 'Human Health & Disease', 'Biotechnology', 'Ecology', 'Final Board Mock Tests']
    }
];

export default function LearningPathsPage() {
    return (
        <div className="space-y-12">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-blue-600 font-bold tracking-wide text-sm bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    Curated Roadmaps
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mt-4 mb-6">
                    Structured Paths for <span className="text-blue-600">Success</span>
                </h1>
                <p className="text-lg text-neutral-500">
                    Don't just watch random videos. Follow a proven path designed by experts to maximize your board exam score.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-12">
                {paths.map((path, idx) => (
                    <motion.div
                        key={path.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow group"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-3">
                            <div className={`p-8 lg:p-12 bg-gradient-to-br from-${path.color}-50 to-white flex flex-col justify-between`}>
                                <div>
                                    <div className="flex items-center gap-2 text-sm font-bold text-neutral-500 mb-4">
                                        <Trophy size={16} className={`text-${path.color}-600`} />
                                        <span>{path.level}</span>
                                    </div>
                                    <h2 className="text-3xl font-bold text-neutral-900 mb-4 group-hover:text-blue-600 transition-colors">
                                        {path.title}
                                    </h2>
                                    <p className="text-neutral-600 mb-8 leading-relaxed">
                                        {path.description}
                                    </p>

                                    <div className="flex items-center gap-6 text-sm font-medium text-neutral-500">
                                        <div className="flex items-center gap-2">
                                            <BookOpen size={18} />
                                            {path.courses} Courses
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <User size={18} />
                                            {path.duration}
                                        </div>
                                    </div>
                                </div>

                                <Link href="/education/courses" className="mt-8">
                                    <button className={`w-full py-4 rounded-xl bg-${path.color}-600 text-white font-bold hover:bg-${path.color}-700 transition-colors shadow-lg shadow-${path.color}-600/20 flex items-center justify-center gap-2`}>
                                        Start this Path <ArrowRight size={20} />
                                    </button>
                                </Link>
                            </div>

                            {/* Roadmap Visual */}
                            <div className="lg:col-span-2 p-8 lg:p-12 bg-white relative">
                                <div className="absolute top-0 bottom-0 left-12 w-0.5 bg-neutral-100 hidden md:block" />

                                <div className="space-y-8 relative z-10">
                                    <h3 className="font-bold text-neutral-900 mb-6 flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-neutral-900" />
                                        Path Milestones
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                                        {path.steps.map((step, i) => (
                                            <div key={i} className="flex items-center gap-4">
                                                <div className={`w-8 h-8 rounded-full bg-${path.color}-100 text-${path.color}-600 flex items-center justify-center font-bold text-xs ring-4 ring-white`}>
                                                    {i + 1}
                                                </div>
                                                <span className="text-neutral-700 font-medium">{step}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
