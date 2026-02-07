"use client";
import React from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function SignupPage() {
    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-background flex items-center justify-center">
            <div className="max-w-md w-full text-center">
                <h1 className="text-4xl font-heading font-bold text-foreground mb-6">Join the Movement</h1>
                <p className="text-foreground/60 mb-8">
                    Become a part of the revolution in Sports and Education.
                </p>

                <div className="space-y-4">
                    <Link href="/join" className="block w-full">
                        <Button variant="primary" size="lg" className="w-full">
                            Membership Registration
                        </Button>
                    </Link>

                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-foreground/10"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-background px-2 text-foreground/50">Or</span>
                        </div>
                    </div>

                    <Button variant="outline" size="lg" className="w-full">
                        Create Student Account
                    </Button>
                </div>
            </div>
        </div>
    );
}
