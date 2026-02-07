"use client";
import React from 'react';
import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FloatingMainSiteBtn() {
    return (
        <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] hidden md:flex flex-col items-end gap-2 group">
            {/* Tooltip-ish text that appears on hover */}
            {/* <div className="absolute right-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-neutral-900 text-white text-xs font-bold py-1 px-3 rounded pointer-events-none">
                Back to Main Site
            </div> */}

            <Link href="/" className="bg-neutral-900 text-white p-3 rounded-l-xl shadow-lg hover:bg-neutral-800 transition-all hover:pr-5 flex items-center gap-2">
                <Home size={20} />
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out font-bold text-sm whitespace-nowrap">
                    Main Site
                </span>
            </Link>
        </div>
    );
}
