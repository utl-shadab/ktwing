"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { newsData } from '@/data/newsData';

export default function NewsPreviewSection() {
    // Get latest 4 articles
    const latestNews = newsData.slice(0, 4);

    return (
        <section className="bg-neutral-50 py-20 font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Latest Updates</h2>
                        <p className="text-neutral-500 max-w-2xl">
                            Stay informed with the latest news, community stories, and initiatives from KT Global.
                        </p>
                    </div>
                    <Link href="/news" className="hidden md:flex items-center gap-2 text-red-700 font-bold hover:gap-4 transition-all">
                        Visit News Portal <ArrowRight size={20} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {latestNews.map((article) => (
                        <Link key={article.id} href={`/news/article/${article.slug}`} className="group block h-full">
                            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                                <div className="aspect-[3/2] overflow-hidden bg-neutral-200 relative">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-2.5 py-1 rounded text-xs font-bold text-neutral-900 shadow-sm">
                                        {article.category}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="text-xs text-neutral-500 font-medium mb-3">{article.date}</div>
                                    <h3 className="text-lg font-bold text-neutral-900 mb-3 line-clamp-2 group-hover:text-red-700 transition-colors">
                                        {article.title}
                                    </h3>
                                    <p className="text-sm text-neutral-500 line-clamp-3 mb-4 flex-grow">
                                        {article.excerpt}
                                    </p>
                                    <div className="text-sm font-bold text-red-700 flex items-center gap-2 mt-auto group-hover:gap-3 transition-all">
                                        Read More <ArrowRight size={16} />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link href="/news" className="inline-flex items-center gap-2 text-red-700 font-bold">
                        Visit News Portal <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
