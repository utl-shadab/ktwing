"use client";
import React from "react";
import clsx from "clsx";
import { MoveRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
    size?: "sm" | "md" | "lg";
    icon?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", icon, children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={clsx(
                    "relative overflow-hidden transition-all duration-300 ease-out group flex items-center justify-center gap-2 rounded-full font-heading font-bold uppercase tracking-wider",
                    {
                        // Sizes
                        "px-6 py-2 text-sm": size === "sm",
                        "px-8 py-3 text-base": size === "md",
                        "px-10 py-4 text-lg": size === "lg",

                        // Variants
                        "bg-luxury-gold text-luxury-black hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]": variant === "primary",
                        "bg-luxury-charcoal text-white border border-white/10 hover:border-luxury-gold hover:text-luxury-gold": variant === "secondary",
                        "bg-transparent border border-luxury-gold/50 text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black": variant === "outline",
                        "bg-luxury-glass backdrop-blur-md border border-white/10 text-white hover:bg-white/10 hover:border-white/30": variant === "glass",
                        "bg-transparent text-white/70 hover:text-white": variant === "ghost",
                    },
                    className
                )}
                {...props}
            >
                <span className="relative z-10">{children}</span>
                {icon && (
                    <MoveRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                )}

                {/* Glow Effect / Shine for Primary */}
                {variant === "primary" && (
                    <div className="absolute inset-0 translate-y-[100%] bg-gradient-to-t from-white/20 to-transparent transition-transform duration-300 group-hover:translate-y-0" />
                )}
            </button>
        );
    }
);

Button.displayName = "Button";
