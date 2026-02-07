"use client";
import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { X, ChevronRight, Phone, ChevronDown, Minus } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";
import clsx from "clsx";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    const container = useRef<HTMLDivElement>(null);
    // @ts-ignore
    const lang = useSelector((state: RootState) => state.language.lang);
    // @ts-ignore
    const t = (key: string) => translations[lang][key] || key;

    const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

    const toggleSubMenu = (menu: string) => {
        setExpandedMenu(expandedMenu === menu ? null : menu);
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (isOpen) {
                gsap.set(container.current, { visibility: 'visible', xPercent: 100 });
                gsap.to(container.current, { xPercent: 0, duration: 0.5, ease: "power4.out" });
                gsap.fromTo(".mobile-item",
                    { x: 50, opacity: 0 },
                    { x: 0, opacity: 1, stagger: 0.05, duration: 0.4, delay: 0.2 }
                );
            } else {
                gsap.to(container.current, {
                    xPercent: 100,
                    duration: 0.4,
                    ease: "power3.in",
                    onComplete: () => {
                        if (container.current) gsap.set(container.current, { visibility: 'hidden' });
                    }
                });
            }
        }, container);
        return () => ctx.revert();
    }, [isOpen]);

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

    return (
        <div
            ref={container}
            className="fixed inset-0 z-[1000] bg-background text-foreground flex flex-col h-[100dvh] w-screen pointer-events-auto overflow-hidden"
            style={{ visibility: 'hidden' }}
        >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-foreground/10 flex-shrink-0">
                <Link href="/" onClick={onClose} className="text-2xl font-heading font-bold uppercase tracking-tighter text-foreground">
                    KT<span className="text-luxury-gold">Wing</span>
                </Link>
                <button onClick={onClose} className="p-2 rounded-full border border-foreground/10 hover:bg-foreground/5 cursor-pointer">
                    <X size={24} />
                </button>
            </div>

            {/* Scrollable Links Area */}
            <div className="flex-1 overflow-y-auto py-6 px-6 space-y-4">

                {/* Home */}
                <div className="mobile-item">
                    <Link href="/" onClick={onClose} className="block text-3xl font-heading font-bold p-2 hover:text-luxury-gold transition-colors">
                        Home
                    </Link>
                </div>

                {/* About */}
                <div className="mobile-item">
                    <Link href="/about" onClick={onClose} className="block text-3xl font-heading font-bold p-2 hover:text-luxury-gold transition-colors">
                        About
                    </Link>
                </div>

                {/* Plans Dropdown */}
                <div className="mobile-item">
                    <button
                        onClick={() => toggleSubMenu('plans')}
                        className="w-full flex items-center justify-between text-3xl font-heading font-bold p-2 hover:text-luxury-gold transition-colors text-left"
                    >
                        <span>Plans</span>
                        {expandedMenu === 'plans' ? <Minus size={24} /> : <ChevronDown size={24} />}
                    </button>
                    <div
                        className={clsx(
                            "pl-4 overflow-hidden transition-all duration-300 ease-in-out border-l-2 border-foreground/5 ml-2",
                            expandedMenu === 'plans' ? "max-h-[500px] opacity-100 mt-2" : "max-h-0 opacity-0"
                        )}
                    >
                        {plansLinks.map((link, i) => (
                            <Link key={i} href={link.href} onClick={onClose} className="block py-3 text-lg text-foreground/70 hover:text-luxury-gold">
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Programs Dropdown */}
                <div className="mobile-item">
                    <button
                        onClick={() => toggleSubMenu('programs')}
                        className="w-full flex items-center justify-between text-3xl font-heading font-bold p-2 hover:text-luxury-gold transition-colors text-left"
                    >
                        <span>Programs</span>
                        {expandedMenu === 'programs' ? <Minus size={24} /> : <ChevronDown size={24} />}
                    </button>
                    <div
                        className={clsx(
                            "pl-4 overflow-hidden transition-all duration-300 ease-in-out border-l-2 border-foreground/5 ml-2",
                            expandedMenu === 'programs' ? "max-h-[500px] opacity-100 mt-2" : "max-h-0 opacity-0"
                        )}
                    >
                        {programsLinks.map((link, i) => (
                            <Link key={i} href={link.href} onClick={onClose} className="block py-3 text-lg text-foreground/70 hover:text-luxury-gold">
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Prep Board (Direct Link as in Desktop) */}
                <div className="mobile-item">
                    <Link href="/education" onClick={onClose} className="block text-3xl font-heading font-bold p-2 hover:text-luxury-gold transition-colors">
                        Prep Board
                    </Link>
                </div>

                {/* Join Button (Mobile Styled) */}
                <div className="mobile-item pt-6">
                    <Link href="/join" onClick={onClose} className="block w-full text-center bg-luxury-gold text-black font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-white transition-colors">
                        {t('nav.join')}
                    </Link>
                </div>

            </div>

            {/* Footer Phone Only */}
            <div className="p-6 border-t border-foreground/10 bg-foreground/5 flex-shrink-0">
                <a href="tel:+919876543210" className="flex items-center justify-center gap-2 text-foreground/60 hover:text-luxury-gold transition-colors">
                    <Phone size={16} />
                    <span className="font-heading font-bold">+91 98765 43210</span>
                </a>
            </div>
        </div>
    );
}
