"use client";
import React, { useState, useEffect } from "react";
import { X, Download, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { gsap } from "gsap";
import Image from "next/image";

export default function InstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handler = (e: any) => {
            e.preventDefault();
            setDeferredPrompt(e);
            // Check if already dismissed in this session
            const dismissed = sessionStorage.getItem("pwa-dismissed");
            if (!dismissed) {
                setIsVisible(true);
            }
        };

        window.addEventListener("beforeinstallprompt", handler);

        return () => window.removeEventListener("beforeinstallprompt", handler);
    }, []);

    const handleInstall = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
            setDeferredPrompt(null);
            setIsVisible(false);
        }
    };

    const handleDismiss = () => {
        setIsVisible(false);
        sessionStorage.setItem("pwa-dismissed", "true");
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 w-full h-full z-[9999] flex items-end justify-end pointer-events-none p-6">
            <div className="pointer-events-auto bg-background/90 backdrop-blur-xl border border-foreground/10 p-6 md:p-8 rounded-3xl shadow-2xl max-w-md w-full animate-in slide-in-from-bottom-10 fade-in duration-700">
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-luxury-gold rounded-xl flex items-center justify-center text-luxury-black shadow-lg shadow-luxury-gold/20">
                            {/* <Zap size={24} fill="currentColor" /> */}
                            <Image
                                src="/logo.png"
                                alt="App Icon"
                                width={48}
                                height={48}
                                className="rounded-xl"
                            />
                        </div>
                        <div>
                            <h3 className="text-xl font-heading font-bold text-foreground">Install App</h3>
                            <p className="text-foreground/50 text-sm">Experience the best performance.</p>
                        </div>
                    </div>
                    <button onClick={handleDismiss} className="text-foreground/30 hover:text-foreground cursor-pointer transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-sm text-foreground/70">
                        <ShieldCheck size={16} className="text-luxury-gold" />
                        <span>Secure & Ad-free experience</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-foreground/70">
                        <Zap size={16} className="text-luxury-gold" />
                        <span>Instant loading & Offline access</span>
                    </div>
                </div>

                <div className="flex gap-4">
                    <Button variant="ghost" onClick={handleDismiss} className="flex-1 cursor-pointer text-xs border border-foreground/10 hover:bg-foreground/5">Later</Button>
                    <Button variant="primary" onClick={handleInstall} className="flex-1 cursor-pointer text-xs text-luxury-black">Install Now</Button>
                </div>
            </div>
        </div>
    );
}
