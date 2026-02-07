"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Calculator, Atom, FlaskConical, Dna } from 'lucide-react';
import Link from 'next/link';

const categories = [
    { title: 'Mathematics', icon: Calculator, color: 'bg-blue-100 text-blue-600', count: '12 Courses' },
    { title: 'Physics', icon: Atom, color: 'bg-purple-100 text-purple-600', count: '8 Courses' },
    { title: 'Chemistry', icon: FlaskConical, color: 'bg-teal-100 text-teal-600', count: '10 Courses' },
    { title: 'Biology', icon: Dna, color: 'bg-rose-100 text-rose-600', count: '6 Courses' },
];

export default function CategoryList() {
    return (
        <section className="py-20">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-bold text-neutral-900 mb-2">Browse by Subject</h2>
                    <p className="text-neutral-500">Focus on what matters most to you.</p>
                </div>
                <Link href="/education/courses" className="text-blue-600 font-medium hover:text-blue-700 hidden md:block">
                    View all subjects &rarr;
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((cat, idx) => {
                    const Icon = cat.icon;
                    return (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="group bg-white p-6 rounded-2xl border border-neutral-100 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-500/5 transition-all cursor-pointer"
                        >
                            <div className={`w-12 h-12 ${cat.color} rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                                <Icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-neutral-900 mb-1">{cat.title}</h3>
                            <p className="text-sm text-neutral-500">{cat.count}</p>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
