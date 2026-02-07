"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import clsx from "clsx";

export default function JoinPage() {
    const [joinType, setJoinType] = useState("Sports Club");

    const types = ["Sports Club", "Committee", "Guide Mandal", "Nari Shakti"];

    return (
        <div className="min-h-screen pt-32 pb-20 px-6 bg-luxury-black">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-7xl font-heading font-bold text-white mb-4">Join The Legacy</h1>
                    <p className="text-white/60 text-lg">Register for the 2026 Kabaddi Season.</p>
                </div>

                <div className="bg-luxury-charcoal/50 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-3xl">
                    <form className="space-y-8">
                        {/* Join Type Selection */}
                        <div>
                            <label className="block text-white/50 text-xs uppercase tracking-widest mb-4">I am joining as</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {types.map((type) => (
                                    <button
                                        type="button"
                                        key={type}
                                        onClick={() => setJoinType(type)}
                                        className={clsx(
                                            "py-3 px-4 rounded-xl border text-sm font-bold transition-all duration-300",
                                            joinType === type
                                                ? "bg-luxury-gold text-luxury-black border-luxury-gold shadow-[0_0_15px_rgba(198,168,124,0.3)]"
                                                : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                                        )}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="Full Name" required />
                            <Input label="Father / Husband Name" required />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Input label="Age" type="number" required />

                            <div className="relative group w-full">
                                <select className="appearance-none w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-luxury-gold transition-all duration-300">
                                    <option className="bg-luxury-charcoal">Male</option>
                                    <option className="bg-luxury-charcoal">Female</option>
                                    <option className="bg-luxury-charcoal">Other</option>
                                </select>
                                <label className="absolute left-4 top-1 text-xs text-luxury-gold uppercase tracking-widest pointer-events-none">Gender</label>
                            </div>

                            <Input label="Mobile Number" type="tel" required />
                        </div>

                        <Input label="Village / City" required />

                        <div className="pt-8">
                            <Button type="submit" variant="primary" size="lg" className="w-full">
                                Submit Registration
                            </Button>
                            <p className="text-center text-white/30 text-xs mt-4">
                                By registering, you agree to the rules and regulations of the Kabaddi Wing.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
