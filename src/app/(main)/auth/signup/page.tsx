"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        // Mock Validation
        if (!name || !email || !password) {
            setError("All fields are required");
            setIsLoading(false);
            return;
        }

        // Simulate Network Delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Save to localStorage
        try {
            localStorage.setItem("kt_user", JSON.stringify({ name, email, password }));
            // Auto login logic can go here, but let's redirect to login for flow
            router.push("/auth/login?registered=true");
        } catch (err) {
            setError("Failed to create account");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 pt-24 bg-luxury-black bg-[url('/bg-pattern.png')]">
            <div className="w-full max-w-md bg-luxury-charcoal/80 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
                {/* Decorative Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10">
                    <h2 className="text-3xl font-heading font-bold text-white mb-2">Create Account</h2>
                    <p className="text-white/50 mb-8">Join the revolution.</p>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input name="name" label="Full Name" placeholder="John Doe" />
                        <Input name="email" label="Email Address" type="email" placeholder="john@example.com" />
                        <Input name="password" label="Password" type="password" placeholder="••••••••" />

                        <div className="pt-2">
                            <Button className="w-full" size="lg" disabled={isLoading}>
                                {isLoading ? "Creating Account..." : "Sign Up"}
                            </Button>
                        </div>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-white/40 text-sm">
                            Already have an account? <Link href="/auth/login" className="text-white font-bold hover:text-luxury-gold transition-colors">Login</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
