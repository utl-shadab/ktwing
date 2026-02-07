"use client";
import { WifiOff } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Offline() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center p-6">
            <div className="w-20 h-20 bg-luxury-gold/10 rounded-full flex items-center justify-center mb-6">
                <WifiOff size={40} className="text-luxury-gold" />
            </div>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">You're Offline</h2>
            <p className="text-foreground/60 max-w-md mb-8">
                It seems you've lost your internet connection.
                Check your signal and try again.
            </p>
            <Button variant="outline" onClick={() => window.location.reload()}>
                Try Again
            </Button>
        </div>
    );
}
