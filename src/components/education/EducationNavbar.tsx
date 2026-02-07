"use client";
import React from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { logout } from '@/store/slices/educationSlice';
import { LogOut, User, BookOpen, Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function EducationNavbar() {
    const user = useSelector((state: RootState) => state.education.user);
    const { isAuthenticated } = user;
    const dispatch = useDispatch();
    const pathname = usePathname();

    const isDashboard = pathname.includes('/dashboard');

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Logo Area */}
                <Link href="/education" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:scale-105 transition-transform">
                        KT
                    </div>
                    <span className="font-bold text-lg text-neutral-900 tracking-tight">
                        KT <span className="text-blue-600">Wing Academy</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/education/courses" className="text-sm font-medium text-neutral-600 hover:text-blue-600 transition-colors">
                        Browse Courses
                    </Link>
                    <Link href="/education/paths" className="text-sm font-medium text-neutral-600 hover:text-blue-600 transition-colors">
                        Learning Paths
                    </Link>
                </div>

                {/* Auth / Profile Area */}
                <div className="flex items-center gap-4">
                    {isAuthenticated ? (
                        <div className="flex items-center gap-4">
                            {!isDashboard && (
                                <Link
                                    href="/education/dashboard"
                                    className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 text-neutral-700 hover:bg-neutral-200 transition-colors text-sm font-medium"
                                >
                                    <BookOpen size={16} />
                                    My Learning
                                </Link>
                            )}

                            <div className="flex items-center gap-3 pl-4 border-l border-neutral-200">
                                <span className="text-sm font-medium text-neutral-900 hidden sm:block">
                                    {user?.name}
                                </span>
                                <button
                                    onClick={() => dispatch(logout())}
                                    className="p-2 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-red-500 transition-colors"
                                    title="Sign Out"
                                >
                                    <LogOut size={18} />
                                </button>
                                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs ring-2 ring-white ring-offset-2 ring-offset-blue-50">
                                    {user?.name?.charAt(0) || 'U'}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link
                                href="/education/login"
                                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 px-3 py-2"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/education/signup"
                                className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
                            >
                                Start Learning
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
