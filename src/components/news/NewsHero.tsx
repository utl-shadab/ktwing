"use client";
import React from 'react';
import Link from 'next/link';
import { Article } from '@/data/newsData';
import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';

interface NewsHeroProps {
    featuredArticle: Article;
}

export default function NewsHero({ featuredArticle }: NewsHeroProps) {
    return (
        <section className="relative w-full h-[85vh] md:h-[700px] bg-neutral-900 text-white overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative h-full  mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-16 md:pb-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-3xl"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <span className="bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-3 py-1">
                            {featuredArticle.category}
                        </span>
                        <span className="flex items-center gap-2 text-neutral-300 text-sm font-medium">
                            <Clock size={16} />
                            {featuredArticle.readTime} read
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                        {featuredArticle.title}
                    </h1>

                    <p className="text-lg md:text-xl text-neutral-200 mb-8 leading-relaxed font-light line-clamp-3">
                        {featuredArticle.excerpt}
                    </p>

                    <Link href={`/news/article/${featuredArticle.slug}`}>
                        <button className="group flex items-center gap-3 text-lg font-bold hover:text-red-400 transition-colors">
                            Read Full Story
                            <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                        </button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
