import React from 'react';
import Link from 'next/link';

export default function EducationFooter() {
    return (
        <footer className="bg-white border-t border-neutral-200 py-12">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 bg-neutral-900 rounded-md flex items-center justify-center text-white font-bold text-xs">
                                K
                            </div>
                            <span className="font-bold text-lg text-neutral-900 tracking-tight">
                                KT <span className="text-blue-600">Wing Academy</span>
                            </span>
                        </div>
                        <p className="text-neutral-500 text-sm leading-relaxed max-w-sm">
                            Empowering the next generation with world-class education and board preparation.
                            Built for focus, designed for mastery.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-neutral-900 mb-4">Learn</h4>
                        <ul className="space-y-2 text-sm text-neutral-500">
                            <li><Link href="#" className="hover:text-blue-600 transition-colors">Mathematics</Link></li>
                            <li><Link href="#" className="hover:text-blue-600 transition-colors">Physics</Link></li>
                            <li><Link href="#" className="hover:text-blue-600 transition-colors">Chemistry</Link></li>
                            <li><Link href="#" className="hover:text-blue-600 transition-colors">Biology</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-neutral-900 mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-neutral-500">
                            <li><Link href="/" className="hover:text-blue-600 transition-colors">Main Site</Link></li>
                            <li><Link href="/about" className="hover:text-blue-600 transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-600 transition-colors">Contact</Link></li>
                            <li><Link href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
                    <p>© {new Date().getFullYear()} KT Wing Academy. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#">Terms</Link>
                        <Link href="#">Privacy</Link>
                        <Link href="#">Cookies</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
