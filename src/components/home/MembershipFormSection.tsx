"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/store/slices/languageSlice";

export default function MembershipFormSection() {
    const lang = useSelector((state: RootState) => state.language.lang);
    // @ts-ignore
    const t = (key: string) => translations[lang][key] || key;
    const [role, setRole] = useState("member");

    return (
        <section className="py-24 px-6 bg-luxury-charcoal relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-luxury-gold/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-12">
                    <span className="text-luxury-gold uppercase tracking-widest font-bold text-sm block mb-2">Join The Wing</span>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">Membership Registration</h2>
                    <p className="text-white/60">Become an active part of Baghpat's transformation.</p>
                </div>

                <div className="bg-luxury-black/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
                    {/* Role Selection */}
                    <div className="flex flex-wrap justify-center gap-4 mb-10">
                        {['Member', 'Player', 'Volunteer'].map((r) => (
                            <button
                                key={r}
                                onClick={() => setRole(r.toLowerCase())}
                                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${role === r.toLowerCase()
                                    ? "bg-luxury-gold text-luxury-black shadow-lg shadow-luxury-gold/20"
                                    : "bg-white/5 text-white/50 hover:bg-white/10"
                                    }`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>

                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Full Name" placeholder="Enter your name" />
                            <Input label="Village" placeholder="Your Village Name" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Phone Number" type="tel" placeholder="+91 98765..." />
                            <Input label="Email Address" type="email" placeholder="you@example.com" />
                        </div>

                        {role === 'player' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-4">
                                <Input label="Height (cm)" placeholder="e.g. 175" />
                                <Input label="Weight (kg)" placeholder="e.g. 70" />
                                <Input label="Playing Position" placeholder="Raider / Defender" />
                            </div>
                        )}

                        <div className="pt-4">
                            <Button variant="primary" size="lg" className="w-full relative group overflow-hidden">
                                <span className="relative z-10">Submit Registration</span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                            </Button>
                        </div>

                        <p className="text-center text-white/30 text-xs">
                            By registering, you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}
