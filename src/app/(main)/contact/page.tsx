"use client";
import React from "react";
import ContactSection from "@/components/home/ContactSection";
import ContactMap from "@/components/home/ContactMap";

export default function ContactPage() {
    return (
        <div className="pt-24 min-h-screen bg-background flex flex-col">
            <div className="flex-1">
                <ContactSection />
                <div className="px-6 pb-20 max-w-7xl mx-auto">
                    <ContactMap />
                </div>
            </div>
        </div>
    );
}
