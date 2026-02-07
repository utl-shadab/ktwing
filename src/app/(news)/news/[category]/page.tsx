"use client";
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setCategory } from '@/store/slices/newsSlice';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Home } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function NewsCategoryPage() {
    const params = useParams();
    const category = params.category as string;
    const dispatch = useDispatch();
    const { filteredArticles } = useSelector((state: RootState) => state.news);

    useEffect(() => {
        if (category) {
            dispatch(setCategory(category));
        }
    }, [category, dispatch]);

    return (
        <div className="font-sans min-h-screen bg-white">
            {/* Header / Breadcrumb */}
            <div className="bg-neutral-100 border-b border-neutral-200 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500 mb-4">
                        <Link href="/news" className="flex items-center gap-1 hover:text-red-700">
                            <Home size={14} /> News
                        </Link>
                        <ChevronRight size={14} />
                        <span className="text-neutral-900">{category}</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900">{category} News</h1>
                </div>
            </div>

            {/* Content Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {filteredArticles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {filteredArticles.map((article) => (
                            <Link key={article.id} href={`/news/article/${article.slug}`} className="group">
                                <div className="aspect-[3/2] overflow-hidden bg-neutral-200 mb-6">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-red-700 text-xs font-bold uppercase tracking-wider">{article.category}</span>
                                    <span className="text-neutral-400 text-xs">|</span>
                                    <span className="text-neutral-500 text-xs font-medium">{article.date}</span>
                                </div>
                                <h2 className="text-xl font-serif font-bold text-neutral-900 mb-3 leading-tight group-hover:text-red-700 transition-colors">
                                    {article.title}
                                </h2>
                                <p className="text-neutral-500 text-sm leading-relaxed mb-4 line-clamp-3">
                                    {article.excerpt}
                                </p>
                                <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 uppercase tracking-wide group-hover:text-red-700 transition-colors">
                                    Read Full Story <ArrowRight size={14} />
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-neutral-50 rounded-lg border border-neutral-100">
                        <h3 className="text-xl font-bold text-neutral-900 mb-2">No stories found</h3>
                        <p className="text-neutral-500">There are currently no articles in the <span className="font-bold">{category}</span> category.</p>
                        <Link href="/news" className="text-red-700 font-bold mt-4 inline-block hover:underline">
                            Back to All News
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
