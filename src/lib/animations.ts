import { Variants } from "framer-motion";

/* =====================================================
   PREMIUM EASING (Inertia / Luxury)
===================================================== */
export const ease = [0.22, 1, 0.36, 1] as [
    number,
    number,
    number,
    number
];

export const smoothEase = [0.65, 0, 0.35, 1] as [
    number,
    number,
    number,
    number
];

/* =====================================================
   BACKGROUND / CONTAINER
===================================================== */
export const background: Variants = {
    initial: {
        opacity: 0,
        y: -20,
        clipPath: "inset(0% 0% 100% 0%)",
    },
    open: {
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0%)",
        transition: {
            duration: 1.1,
            ease,
        },
    },
    closed: {
        opacity: 0,
        y: -10,
        clipPath: "inset(0% 0% 100% 0%)",
        transition: {
            duration: 0.8,
            ease: smoothEase,
        },
    },
};

/* =====================================================
   CONTENT FADE (TEXT / GRID)
===================================================== */
export const opacity: Variants = {
    initial: { opacity: 0 },
    open: {
        opacity: 1,
        transition: {
            delay: 0.15,
            duration: 0.6,
            ease,
        },
    },
    closed: {
        opacity: 0,
        transition: {
            duration: 0.4,
            ease: smoothEase,
        },
    },
};

/* =====================================================
   MENU ITEM REVEAL (THE MAGIC ✨)
===================================================== */
export const translate: Variants = {
    initial: {
        y: 40,
        scale: 0.96,
        opacity: 0,
    },

    enter: ([delay]: [number, number]) => ({
        y: 0,
        scale: 1,
        opacity: 1,
        transition: {
            delay,
            duration: 0.9,
            ease,
        },
    }),

    exit: ([, exitDelay]: [number, number]) => ({
        y: 20,
        scale: 0.97,
        opacity: 0,
        transition: {
            delay: exitDelay,
            duration: 0.5,
            ease: smoothEase,
        },
    }),
};

/* =====================================================
   OPTIONAL PAGE BLUR (ULTRA PREMIUM)
===================================================== */
export const blur: Variants = {
    initial: {
        filter: "blur(0px)",
    },
    open: {
        filter: "blur(6px)",
        transition: {
            duration: 0.6,
            ease,
        },
    },
    closed: {
        filter: "blur(0px)",
        transition: {
            duration: 0.4,
            ease: smoothEase,
        },
    },
};
