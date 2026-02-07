"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Search, Share2, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NewsNavbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        { name: 'Latest', path: '/news' },
        { name: 'Local', path: '/news/Local' },
        { name: 'Sports', path: '/news/Sports' },
        { name: 'Education', path: '/news/Education' },
        { name: 'Community', path: '/news/Community' },
        { name: 'Initiatives', path: '/news/Initiatives' },
    ];

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/news/search?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-white border-b border-neutral-200 font-sans shadow-sm">
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo & Main Link */}
                    <div className="flex items-center gap-6">

                        <Link href="/news" className="flex items-center gap-2">
                            <span className="bg-red-700 text-white font-bold px-2 py-1 text-sm tracking-wider uppercase">NEWS</span>
                            <span className="font-serif font-bold text-2xl text-neutral-900 tracking-tight">KT<span className="text-red-700">.Global</span></span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                        {categories.map((cat) => (
                            <Link
                                key={cat.name}
                                href={cat.path}
                                className={`text-sm font-bold uppercase tracking-wide transition-colors ${pathname === cat.path
                                    ? 'text-red-700'
                                    : 'text-neutral-500 hover:text-neutral-900'
                                    }`}
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        {/* Search Input */}
                        <div className="relative flex items-center">
                            <AnimatePresence>
                                {isSearchOpen && (
                                    <motion.form
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: 200, opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        className="overflow-hidden mr-2"
                                        onSubmit={handleSearch}
                                    >
                                        <input
                                            type="text"
                                            className="w-full border-b-2 border-red-700 bg-transparent text-sm font-bold text-neutral-900 placeholder:text-neutral-400 focus:outline-none py-1"
                                            placeholder="Search news..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            autoFocus
                                        />
                                    </motion.form>
                                )}
                            </AnimatePresence>
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className={`p-2 transition-colors ${isSearchOpen ? 'text-red-700' : 'text-neutral-500 hover:text-neutral-900'}`}
                            >
                                {isSearchOpen ? <X size={20} /> : <Search size={20} />}
                            </button>
                        </div>

                        <button className="px-5 py-2 bg-neutral-900 text-white rounded text-xs font-bold uppercase hover:bg-red-700 transition-colors hidden sm:block shadow-md">
                            Subscribe
                        </button>
                        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-neutral-200 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 space-y-4">
                            <form onSubmit={handleSearch} className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search news..."
                                    className="w-full bg-neutral-100 rounded-lg pl-10 pr-4 py-3 text-sm font-bold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-red-100"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </form>
                            <div className="py-2 border-b border-neutral-100"></div>
                            <Link
                                href="/"
                                className="flex items-center gap-2 text-sm font-bold text-neutral-500 uppercase tracking-wide"
                            >
                                <ArrowLeft size={16} /> Back to Main Site
                            </Link>
                            {categories.map((cat) => (
                                <Link
                                    key={cat.name}
                                    href={cat.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-lg font-bold text-neutral-800"
                                >
                                    {cat.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
