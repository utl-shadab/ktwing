"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        // Simulate Delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        const storedUser = localStorage.getItem("kt_user");

        if (storedUser) {
            const user = JSON.parse(storedUser);
            if (user.email === email && user.password === password) {
                // Success
                localStorage.setItem("kt_session", "active");
                router.push("/");
                return;
            }
        }

        // If generic validation or no user found
        if (email === "admin@ktwing.com" && password === "admin") {
            localStorage.setItem("kt_session", "active");
            router.push("/");
            return;
        }

        setError("Invalid email or password");
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 pt-24 bg-luxury-black bg-[url('/bg-pattern.png')]">
            <div className="w-full max-w-md bg-luxury-charcoal/80 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
                {/* Decorative Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10">
                    <h2 className="text-3xl font-heading font-bold text-white mb-2">Welcome Back</h2>
                    <p className="text-white/50 mb-8">Enter the arena.</p>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-3 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-6">
                        <Input name="email" label="Email Address" type="email" />
                        <Input name="password" label="Password" type="password" />

                        <div className="flex items-center justify-between text-xs">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded bg-white/10 border-white/20 checked:bg-luxury-gold accent-luxury-gold" />
                                <span className="text-white/60">Remember me</span>
                            </label>
                            <a href="#" className="text-luxury-gold hover:text-white transition-colors">Forgot Password?</a>
                        </div>

                        <Button className="w-full" size="lg" disabled={isLoading}>
                            {isLoading ? "Logging in..." : "Login"}
                        </Button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-white/40 text-sm">
                            Don't have an account? <Link href="/auth/signup" className="text-white font-bold hover:text-luxury-gold transition-colors">Sign Up</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
