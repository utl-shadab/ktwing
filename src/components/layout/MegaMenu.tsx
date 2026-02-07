// "use client";
// import React, { useRef, useEffect } from "react";
// import Link from "next/link";
// import { gsap } from "gsap";
// import { X, ArrowRight } from "lucide-react";

// // Redux Imports
// import { useSelector } from "react-redux";
// import { RootState } from "@/store/store";
// import { translations } from "@/store/slices/languageSlice";

// interface MegaMenuProps {
//     isOpen: boolean;
//     onClose: () => void;
//     type: "plans" | "programs" | null;
// }

// export default function MegaMenu({ isOpen, onClose, type }: MegaMenuProps) {
//     const container = useRef<HTMLDivElement>(null);
//     const contentRef = useRef<HTMLDivElement>(null);

//     const lang = useSelector((state: RootState) => state.language.lang);
//     // @ts-ignore
//     const t = (key: string) => translations[lang][key] || key;

//     useEffect(() => {
//         const ctx = gsap.context(() => {
//             if (isOpen) {
//                 // Open animation
//                 gsap.set(container.current, { visibility: 'visible', overflow: 'hidden' });
//                 gsap.fromTo(container.current,
//                     { height: 0, opacity: 0 },
//                     { height: 'auto', opacity: 1, duration: 0.5, ease: "power3.out" }
//                 );

//                 // Content staggered reveal
//                 gsap.fromTo(".menu-item",
//                     { y: 20, opacity: 0 },
//                     { y: 0, opacity: 1, stagger: 0.05, duration: 0.4, delay: 0.1 }
//                 );
//             } else {
//                 // Close animation
//                 gsap.to(container.current, {
//                     height: 0,
//                     opacity: 0,
//                     duration: 0.3,
//                     ease: "power3.in",
//                     onComplete: () => {
//                         if (container.current) gsap.set(container.current, { visibility: 'hidden' });
//                     }
//                 });
//             }
//         }, container);

//         return () => ctx.revert();
//     }, [isOpen]);

//     const plansLinks = [
//         { label: "Sports Festival", href: "/plans/sports-festival" },
//         { label: "Health", href: "/plans/health" },
//         { label: "Women Empowerment", href: "/plans/women-empowerment" },
//         { label: "Youthful Enthusiasm", href: "/plans/youth" },
//         { label: "Cultural", href: "/plans/cultural" },
//     ];

//     const programsLinks = [
//         { label: "Gallery", href: "/gallery" },
//         { label: "News", href: "/community" }, // Mapping News to Community feed for now
//         { label: "Preparation for Board", href: "/education" }, // Mapping to Education
//         { label: "Contact Us", href: "/#contact" },
//     ];

//     const links = type === "plans" ? plansLinks : programsLinks;

//     if (!isOpen && !type) return null;

//     return (
//         <div
//             ref={container}
//             className="w-full bg-background/95 backdrop-blur-2xl border-b border-foreground/10 text-foreground overflow-hidden shadow-2xl"
//         >
//             <div ref={contentRef} className="container mx-auto px-6 py-12 flex flex-col justify-center items-center">
//                 <span className="text-luxury-gold uppercase tracking-[0.5em] text-sm font-bold mb-8 block text-center">
//                     {type === "plans" ? "Strategic Initiatives" : "Explore More"}
//                 </span>

//                 <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6 text-center w-full max-w-5xl">
//                     {links.map((link, i) => (
//                         <li key={i} className="menu-item overflow-hidden">
//                             <Link
//                                 href={link.href}
//                                 onClick={onClose}
//                                 className="block text-2xl md:text-3xl font-heading font-bold text-foreground hover:text-luxury-gold transition-colors duration-300 group py-2"
//                             >
//                                 <span className="relative flex items-center justify-center gap-4">
//                                     {link.label}
//                                     <ArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" size={24} />
//                                 </span>
//                             </Link>
//                         </li>
//                     ))}
//                 </ul>
//             </div>
//         </div>
//     );
// }
"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";

import {
    background,
    opacity,
    translate,
} from "@/lib/animations";

interface MegaMenuProps {
    isOpen: boolean;
    type: "plans" | "programs" | null;
    onClose: () => void;
}

export default function MegaMenu({ isOpen, type, onClose }: MegaMenuProps) {
    const lang = useSelector((state: RootState) => state.language.lang);
    // @ts-ignore
    const t = (key: string) => translations[lang][key] || key;

    const plansLinks = [
        { label: "Sports Festival", href: "/plans/sports-festival" },
        { label: "Health", href: "/plans/health" },
        { label: "Women Empowerment", href: "/plans/women-empowerment" },
        { label: "Youthful Enthusiasm", href: "/plans/youth" },
        { label: "Cultural", href: "/plans/cultural" },
    ];

    const programsLinks = [
        { label: "Gallery", href: "/gallery" },
        { label: "News", href: "/community" },
        { label: "Preparation for Board", href: "/education" },
        { label: "Contact Us", href: "/#contact" },
    ];

    const links = type === "plans" ? plansLinks : programsLinks;

    return (
        <AnimatePresence>
            {isOpen && type && (
                <motion.section
                    variants={background}
                    initial="initial"
                    animate="open"
                    exit="closed"
                    className="fixed left-0 top-[72px] w-full h-[calc(100vh-72px)] z-40
                     bg-background border-t border-foreground/10 overflow-hidden will-change-transform"
                    onMouseLeave={onClose}
                >
                    {/* CONTENT */}
                    <motion.div
                        variants={opacity}
                        initial="initial"
                        animate="open"
                        exit="closed"
                        className="h-full  mx-auto px-8 py-16 flex flex-col"
                    >
                        {/* Heading */}
                        <div className="mb-16">
                            <p className="text-xs uppercase tracking-[0.4em] text-luxury-gold mb-4">
                                {type === "plans" ? "Strategic Initiatives" : "Explore Programs"}
                            </p>
                            <h2 className="text-4xl md:text-5xl font-heading font-bold">
                                {type === "plans" ? "Platform & Features" : "Programs & Resources"}
                            </h2>
                        </div>

                        {/* GRID */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-10">
                            {links.map((item, index) => (
                                <motion.div
                                    key={item.href}
                                    className="overflow-hidden"
                                    custom={[index * 0.05, 0]}
                                    variants={translate}
                                    initial="initial"
                                    animate="enter"
                                    exit="exit"
                                >
                                    <Link
                                        href={item.href}
                                        onClick={onClose}
                                        className="group block border-b border-foreground/10 pb-4"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl font-heading font-semibold group-hover:text-luxury-gold transition-colors">
                                                {item.label}
                                            </span>
                                            <ArrowRight
                                                size={20}
                                                className="opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                                            />
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.section>
            )}
        </AnimatePresence>
    );
}
