"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { Moon, Sun, Phone, BookOpen, Menu, ChevronDown } from "lucide-react";
import MegaMenu from "@/components/layout/MegaMenu";
import MobileMenu from "@/components/layout/MobileMenu";

// Redux Imports
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { toggleTheme } from "@/store/slices/themeSlice";
import { toggleLanguage, translations } from "@/store/slices/languageSlice";
import Image from "next/image";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeMenu, setActiveMenu] = useState<"plans" | "programs" | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const dispatch = useDispatch();
    const theme = useSelector((state: RootState) => state.theme.mode);
    const lang = useSelector((state: RootState) => state.language.lang);

    const t = (key: string) => {
        // @ts-ignore
        return translations[lang][key] || key;
    }

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    const handleMenuToggle = (menu: "plans" | "programs") => {
        setActiveMenu((prev) => (prev === menu ? null : menu));
    };
    return (
        <>
            <nav
                className={clsx(
                    "fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b",
                    scrolled
                        ? "bg-background/80 backdrop-blur-md border-foreground/10 py-4 shadow-sm"
                        : "bg-transparent border-transparent py-6"
                )}
            >
                <div className="w-full mx-auto px-10 relative flex items-center justify-between h-12">
                    {/* Logo - Smooth Transition from Center to Left (Desktop Only) */}
                    <div className={clsx(
                        "hidden md:block absolute left-0 top-1/2 -translate-y-1/2 transition-all duration-500 z-[70]",
                        scrolled ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 pointer-events-none"
                    )}>
                        <Link href="/" className="text-2xl font-heading md:ml-5 font-bold uppercase tracking-tighter text-foreground">
                            KT<span className="text-luxury-gold">Wing</span>
                        </Link>
                    </div>

                    {/* Unscrolled Logo (Center, Image, Overflowing) - Desktop transitions, Mobile stays */}
                    <div className={clsx(
                        "absolute left-16 md:left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out z-[70]",
                        // Desktop behavior
                        "md:opacity-100",
                        scrolled
                            ? "md:opacity-0 md:scale-50 md:top-1/2 md:-translate-y-1/2 md:pointer-events-none"
                            : "md:opacity-100 md:scale-100 md:top-0",
                        // Mobile behavior - always visible at top
                        "opacity-100 scale-100 top-0"
                    )}>
                        <Link href="/" className={clsx(
                            "relative block transition-all duration-500",
                            // Desktop sizing
                            scrolled ? "md:w-0 md:h-0" : "md:w-32 md:h-32 md:-mt-4",
                            // Mobile sizing - stays constant
                            "w-16 h-16 -mt-2"
                        )}>
                            <Image
                                src="/logo.png"
                                alt="KT Wing Logo"
                                fill
                                className="object-contain drop-shadow-xl"
                                priority
                            />
                        </Link>
                    </div>

                    {/* Left/Center Links Group */}
                    <div className={clsx(
                        "hidden md:flex items-center gap-8 transition-all duration-500",
                        scrolled ? "ml-32 opacity-100" : "opacity-100"
                    )}>
                        <Link href="/" className="text-sm uppercase tracking-widest text-foreground/70 hover:text-foreground transition-all hover:scale-105">
                            Home
                        </Link>
                        <Link href="/about" className="text-sm uppercase tracking-widest text-foreground/70 hover:text-foreground transition-all hover:scale-105">
                            About
                        </Link>
                        <button
                            onClick={() => handleMenuToggle("plans")}
                            onMouseEnter={() => setActiveMenu("plans")}
                            className="text-sm uppercase flex gap-2 items-center cursor-pointer tracking-widest text-foreground/70 hover:text-foreground transition-all hover:scale-105"
                        >
                            Plans <ChevronDown size={14} className={clsx("transition-transform", activeMenu === "plans" && "rotate-180")} />
                        </button>
                        <button
                            onClick={() => handleMenuToggle("programs")}
                            onMouseEnter={() => setActiveMenu("programs")}
                            className="text-sm uppercase flex gap-2 items-center cursor-pointer tracking-widest text-foreground/70 hover:text-foreground transition-all hover:scale-105"
                        >
                            Programs <ChevronDown size={14} className={clsx("transition-transform", activeMenu === "programs" && "rotate-180")} />
                        </button>

                        {/* Board Prep - Visible only when SCROLLED */}
                        <div className={clsx(
                            "wrapper transition-all duration-500 overflow-hidden",
                            scrolled ? "w-auto opacity-100" : "w-0 opacity-0 pointer-events-none"
                        )}>
                            <Link href="/education" className="text-sm uppercase tracking-widest text-foreground/70 hover:text-foreground transition-colors flex items-center gap-2 whitespace-nowrap">
                                <BookOpen size={14} />
                                <span> Board Preparation</span>
                            </Link>
                        </div>
                    </div>

                    {/* Right Actions Group */}
                    <div className={clsx(
                        "flex items-center gap-4 ml-auto transition-all duration-500",
                        !scrolled ? "translate-x-0" : ""
                    )}>
                        {/* Board Prep - Visible only when NOT SCROLLED */}
                        <div className={clsx(
                            "hidden md:block transition-all duration-500 overflow-hidden",
                            !scrolled ? "w-auto opacity-100 mr-4" : "w-0 opacity-0 mr-0 pointer-events-none"
                        )}>
                            <Link href="/education" className="text-sm uppercase tracking-widest text-foreground/70 hover:text-foreground transition-colors flex items-center gap-2 whitespace-nowrap">
                                <BookOpen size={14} />
                                <span> Board Preparation</span>
                            </Link>
                        </div>

                        {/* Desktop Phone Number */}
                        <div className="hidden lg:flex items-center gap-2 text-foreground/70 mr-4 group cursor-pointer">
                            <Phone size={14} className="text-luxury-gold group-hover:rotate-12 transition-transform" />
                            <span className="text-xs font-bold font-heading group-hover:text-foreground transition-colors">+91 98765 43210</span>
                        </div>

                        <Link href="/join" className="hidden md:block">
                            <Button variant="primary" size="sm" className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                                {t('nav.join')}
                            </Button>
                        </Link>

                        {/* Hamburger Button (Mobile Only) */}
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="md:hidden p-2 text-foreground border border-foreground/10 rounded-full hover:bg-foreground/5 cursor-pointer"
                            aria-label="Open Menu"
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>

                {/* Mega Menu Overlay (Desktop) - Positioning it inside nav for easier alignment */}
                <div className="absolute top-full left-0 w-full" onMouseLeave={() => setActiveMenu(null)}>
                    <MegaMenu
                        isOpen={!!activeMenu}
                        type={activeMenu}
                        onClose={() => setActiveMenu(null)}
                    />
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <MobileMenu
                isOpen={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
            />
        </>
    );
}