"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Reset scroll on navigation (Native behavior is sometimes wonky with Lenis + Transitions)
        window.scrollTo(0, 0);

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // Initial state: Overlay covers the screen
            // Animate overlay moving UP to reveal content
            tl.message = "Page Reveal";

            tl.set(overlayRef.current, { yPercent: 0 })
                .to(overlayRef.current, {
                    yPercent: -100,
                    duration: 0.8,
                    ease: "power2.inOut", // Cinematic ease
                    delay: 0.1
                });

        }, overlayRef);

        return () => ctx.revert();
    }, [pathname]);

    return (
        <div className="relative">
            <div
                ref={overlayRef}
                className="fixed inset-0 z-[100] bg-luxury-charcoal flex items-center justify-center pointer-events-none"
            >
                {/* Optional Logo or Loader in the overlay */}
                <div className="text-luxury-gold font-heading font-bold text-4xl animate-pulse">
                    KT WING
                </div>
            </div>
            {children}
        </div>
    );
}
