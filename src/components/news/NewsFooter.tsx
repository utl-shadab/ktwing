import React from 'react';
import Link from 'next/link';

export default function NewsFooter() {
    return (
        <footer className="bg-neutral-900 text-white font-sans py-12 border-t-4 border-red-700">
            <div className=" mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                    <Link href="/news" className="flex items-center gap-2 mb-4">
                        <span className="font-serif font-black text-3xl tracking-tight">KT.Global</span>
                    </Link>
                    <p className="text-neutral-400 text-sm max-w-sm leading-relaxed">
                        Independent reporting, global perspective. Dedicated to delivering the truth without compromise.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider text-neutral-500 mb-4">Sections</h4>
                    <ul className="space-y-2 text-sm text-neutral-300">
                        <li><Link href="/news/Local" className="hover:text-white">Local</Link></li>
                        <li><Link href="/news/Sports" className="hover:text-white">Sports</Link></li>
                        <li><Link href="/news/Education" className="hover:text-white">Education</Link></li>
                        <li><Link href="/news/Community" className="hover:text-white">Community</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-sm uppercase tracking-wider text-neutral-500 mb-4">Connect</h4>
                    <ul className="space-y-2 text-sm text-neutral-300">
                        <li><a href="#" className="hover:text-white">Twitter / X</a></li>
                        <li><a href="#" className="hover:text-white">Facebook</a></li>
                        <li><a href="#" className="hover:text-white">Instagram</a></li>
                        <li><a href="#" className="hover:text-white">Newsletter</a></li>
                    </ul>
                </div>
            </div>
            <div className=" mx-auto px-4 mt-12 pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between text-xs text-neutral-500">
                <p>&copy; 2026 KT Wing / KT Global. All rights reserved. Design by <a href="https://www.arrowedge.in" className="hover:text-white text-white">Arrowedge Studio</a></p>
                <div className="flex gap-4 mt-2 md:mt-0">
                    <a href="#" className="hover:text-white text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white text-white">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
