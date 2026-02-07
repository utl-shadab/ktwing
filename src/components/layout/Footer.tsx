"use client";
import React, { useEffect, useRef } from "react";

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const updateHeight = () => {
            if (footerRef.current) {
                document.documentElement.style.setProperty('--footer-height', `${footerRef.current.offsetHeight}px`);
            }
        };

        updateHeight();
        window.addEventListener("resize", updateHeight);
        return () => window.removeEventListener("resize", updateHeight);
    }, []);

    return (
        <footer ref={footerRef} className="relative w-full z-10 bg-background border-t border-foreground/10 pt-20 pb-10 transition-colors duration-500">
            <div className="w-full mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="md:col-span-2">
                        <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Revolutionizing <br /> Sports & Education.</h2>
                        <p className="text-foreground/50 max-w-sm">
                            KTWing is the premier platform for Kabaddi excellence and academic growth. Join the movement.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-luxury-gold uppercase tracking-widest text-xs mb-6">Platform</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-foreground/70 hover:text-foreground transition-colors">Kabaddi League</a></li>
                            <li><a href="#" className="text-foreground/70 hover:text-foreground transition-colors">Education</a></li>
                            <li><a href="#" className="text-foreground/70 hover:text-foreground transition-colors">Community</a></li>
                            <li><a href="#" className="text-foreground/70 hover:text-foreground transition-colors">News</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-luxury-gold uppercase tracking-widest text-xs mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-foreground/70 hover:text-foreground transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-foreground/70 hover:text-foreground transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-foreground/70 hover:text-foreground transition-colors">Contact Support</a></li>
                            <li><a href="/awards" className="text-foreground/70 hover:text-foreground transition-colors">Awards Winner</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-foreground/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-foreground/30 text-xs uppercase tracking-widest">© 2026 KTWing. All rights reserved.</p>
                    <h1 className="text-[12vw] leading-none font-bold font-heading text-foreground/5 select-none pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[30%] -z-10">KTWING</h1>
                </div>
            </div>
        </footer>
    );
}
