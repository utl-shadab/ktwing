"use client";
import React from "react";
import clsx from "clsx";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    isLoading?: boolean;
    fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", isLoading, fullWidth, children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                disabled={isLoading || props.disabled}
                className={clsx(
                    "relative inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed",
                    {
                        // Sizes
                        "px-3 py-1.5 text-xs": size === "sm",
                        "px-5 py-2.5 text-sm": size === "md",
                        "px-8 py-3.5 text-base": size === "lg",

                        // Variants
                        "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md focus:ring-blue-500": variant === "primary",
                        "bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 focus:ring-neutral-200": variant === "secondary",
                        "bg-transparent border border-blue-600 text-blue-600 hover:bg-blue-50": variant === "outline",
                        "bg-transparent text-neutral-600 hover:bg-neutral-100": variant === "ghost",
                        "bg-red-50 text-red-600 hover:bg-red-100": variant === "danger",

                        // Width
                        "w-full": fullWidth,
                    },
                    className
                )}
                {...props}
            >
                {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                {children}
            </button>
        );
    }
);

Button.displayName = "EducationButton";
