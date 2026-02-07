"use client";
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { fetchLatestNews } from '@/store/slices/newsSlice';
import NewsHero from '@/components/news/NewsHero';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { Article } from '@/data/newsData';

export default function NewsLandingPage() {
    const dispatch = useDispatch();
    const { articles } = useSelector((state: RootState) => state.news);

    useEffect(() => {
        dispatch(fetchLatestNews());
    }, [dispatch]);

    // Derived state
    const featuredArticle = articles.find(a => a.featured) || articles[0];
    const latestNews = articles.filter(a => a.id !== featuredArticle.id).slice(0, 4);
    const trending = articles.slice(2, 5); // Just mockup logic for now

    return (
        <div className="font-sans">
            {/* Hero Section */}
            <NewsHero featuredArticle={featuredArticle} />

            {/* Latest News Grid */}
            <section className=" mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-16">
                    {/* Main Feed */}
                    <div className="md:w-2/3">
                        <div className="flex items-center justify-between mb-12 border-b-2 border-neutral-100 pb-4">
                            <h2 className="text-2xl font-serif font-bold text-white">Latest Stories</h2>
                            <Link href="/news" className="text-sm font-bold text-white hover:text-red-900 uppercase tracking-wide">
                                View All
                            </Link>
                        </div>

                        <div className="space-y-12">
                            {latestNews.map((article) => (
                                <NewsCard key={article.id} article={article} />
                            ))}
                        </div>
                    </div>

                    {/* Sidebar / Trending */}
                    <div className="md:w-1/3">
                        <div className="sticky top-24">
                            <h2 className="text-lg font-bold text-white uppercase tracking-wide mb-8">Trending</h2>
                            <div className="space-y-8">
                                {trending.map((article, idx) => (
                                    <div key={article.id} className="group cursor-pointer">
                                        <div className="flex items-baseline gap-4">
                                            <span className="text-4xl font-black text-white group-hover:text-red-700 transition-colors">0{idx + 1}</span>
                                            <div>
                                                <h3 className="font-bold text-lg text-white leading-snug group-hover:text-red-700 transition-colors mb-2">
                                                    <Link href={`/news/article/${article.slug}`}>
                                                        {article.title}
                                                    </Link>
                                                </h3>
                                                <p className="text-xs text-neutral-500 font-medium uppercase">{article.category}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Newsletter Box */}
                            <div className="mt-16 bg-neutral-100 p-8 rounded-sm">
                                <h3 className="font-serif font-bold text-xl mb-2">The Daily Briefing</h3>
                                <p className="text-neutral-500 text-sm mb-6">Essential news, expert analysis, and exclusive insights delivered straight to your inbox.</p>
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    className="w-full px-4 py-3 bg-white border border-neutral-200 text-sm focus:outline-none focus:border-red-700 mb-4"
                                />
                                <button className="w-full bg-neutral-900 text-white font-bold text-sm uppercase py-3 hover:bg-red-700 transition-colors">
                                    Subscribe Free
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function NewsCard({ article }: { article: Article }) {
    return (
        <article className="flex flex-col md:flex-row gap-6 md:gap-8 group">
            <div className="md:w-1/3 overflow-hidden">
                <Link href={`/news/article/${article.slug}`}>
                    <div className="aspect-[4/3] relative overflow-hidden bg-neutral-200">
                        <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </Link>
            </div>
            <div className="md:w-2/3 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-red-700 text-xs font-bold uppercase tracking-wider">
                        {article.category}
                    </span>
                    <span className="text-white text-xs">|</span>
                    <span className="text-white text-xs font-medium">
                        {article.date}
                    </span>
                </div>
                <h3 className="text-2xl  font-bold text-white mb-3 leading-tight group-hover:text-red-700 transition-colors">
                    <Link href={`/news/article/${article.slug}`}>
                        {article.title}
                    </Link>
                </h3>
                <p className="text-white text-base leading-relaxed mb-4 line-clamp-2">
                    {article.excerpt}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wide group-hover:text-red-700 transition-colors">
                    Read Story <ArrowRight size={14} />
                </div>
            </div>
        </article>
    );
}
