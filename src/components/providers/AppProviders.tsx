"use client";
import React from "react";
import ReduxProvider from "@/components/providers/ReduxProvider";
import SmoothScroll from "@/components/providers/SmoothScroll";
import InstallPrompt from "@/components/layout/InstallPrompt";

export default function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <ReduxProvider>
            <SmoothScroll>
                {children}
                <InstallPrompt />
            </SmoothScroll>
        </ReduxProvider>
    );
}
