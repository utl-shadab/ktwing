"use client";
import React from "react";
import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <div className="relative group w-full">
                <input
                    ref={ref}
                    placeholder=" "
                    className={clsx(
                        "peer w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white placeholder-transparent focus:outline-none focus:border-luxury-gold focus:bg-white/10 transition-all duration-300",
                        error && "border-kabaddi-red focus:border-kabaddi-red",
                        className
                    )}
                    {...props}
                />
                <label
                    className={clsx(
                        "absolute left-4 top-4 text-white/50 text-xs uppercase tracking-widest transition-all duration-300 pointer-events-none",
                        "peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/40",
                        "peer-focus:top-1 peer-focus:text-xs peer-focus:text-luxury-gold",
                        "peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-xs peer-not-placeholder-shown:text-luxury-gold"
                    )}
                >
                    {label}
                </label>
                {error && <p className="text-kabaddi-red text-xs mt-1 ml-2">{error}</p>}
            </div>
        );
    }
);

Input.displayName = "Input";
