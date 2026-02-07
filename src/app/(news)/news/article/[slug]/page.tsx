"use client";
import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { newsData as articles } from '@/data/newsData'; // Fallback raw data if state empty
import { ArrowLeft, Clock, Share2, Facebook, Twitter, Link as LinkIcon, Check } from 'lucide-react';

export default function ArticlePage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;

    // Try to get from state, fallback to direct import (good for direct link landing)
    const stateArticles = useSelector((state: RootState) => state.news.articles);
    const useArticles = stateArticles.length > 0 ? stateArticles : articles;
    const article = useArticles.find(a => a.slug === slug);

    if (!article) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-serif font-bold mb-4">404</h1>
                    <p className="text-neutral-500 mb-8">Article not found.</p>
                    <Link href="/news" className="text-red-700 hover:underline">Return to News</Link>
                </div>
            </div>
        );
    }

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

    return (
        <article className="min-h-screen bg-white font-sans">
            {/* Progress Bar (Mock) */}
            <div className="fixed top-0 left-0 w-full h-1 bg-neutral-100 z-50">
                <div className="h-full bg-red-700 w-full origin-left animate-[scale-x] scale-x-0" style={{ transformOrigin: '0%' }} ></div>
            </div>

            {/* Header Image */}
            <div className="relative h-[60vh] w-full overflow-hidden">
                <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 max-w-5xl mx-auto">
                    <Link href="/news" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
                        <ArrowLeft size={20} /> Back to News
                    </Link>
                    <div className="flex items-center gap-4 mb-4">
                        <span className="bg-red-700 text-white text-xs font-bold uppercase px-3 py-1">{article.category}</span>
                        <span className="text-white/80 flex items-center gap-2 text-sm">
                            <Clock size={16} /> {article.readTime} read
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-4">
                        {article.title}
                    </h1>
                </div>
            </div>

            {/* Content Layout */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-12">

                {/* Social Sidebar */}
                <div className="md:col-span-1 hidden md:flex flex-col gap-6 sticky top-24 h-fit">
                    <span className="text-xs font-bold text-neutral-400 uppercase rotate-90 origin-left translate-x-3">Share</span>
                    <button className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-blue-600 hover:text-white hover:border-transparent transition-all">
                        <Facebook size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-black hover:text-white hover:border-transparent transition-all">
                        <Twitter size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:bg-green-600 hover:text-white hover:border-transparent transition-all">
                        <Share2 size={18} />
                    </button>
                </div>

                {/* Main Text */}
                <div className="md:col-span-10 lg:col-span-9">
                    <div className="flex items-center gap-3 text-sm text-neutral-500 mb-8 border-b border-neutral-100 pb-8">
                        <div className="w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-700 font-bold">
                            {article.author.charAt(0)}
                        </div>
                        <div>
                            <p className="font-bold text-neutral-900">{article.author}</p>
                            <p>{article.date}</p>
                        </div>
                    </div>

                    <div
                        className="prose prose-lg md:prose-xl max-w-none font-serif text-neutral-800 marker:text-red-700 prose-headings:font-bold prose-headings:text-neutral-900 prose-a:text-red-700 prose-a:no-underline hover:prose-a:underline prose-img:rounded-xl"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />

                    {/* Mobile Share */}
                    <div className="md:hidden mt-12 pt-8 border-t border-neutral-100">
                        <h4 className="font-bold text-neutral-900 mb-4">Share this story</h4>
                        <div className="flex gap-4">
                            <button className="flex-1 py-3 rounded bg-blue-600 text-white font-bold text-sm">Facebook</button>
                            <button className="flex-1 py-3 rounded bg-black text-white font-bold text-sm">Twitter</button>
                            <button className="flex-1 py-3 rounded bg-neutral-200 text-neutral-900 font-bold text-sm">Copy</button>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}

// Ensure mock articles are exported correctly in newsData
