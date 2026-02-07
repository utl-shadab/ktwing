"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function OurResolution() {
    const container = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const quoteRef = useRef<HTMLParagraphElement>(null);
    const descRef = useRef<HTMLParagraphElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);
    const shineRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container.current,
                start: "top 70%",
                end: "top 20%",
                toggleActions: "play none none reverse"
            }
        });

        // Staggered luxury entrance
        tl.fromTo(headingRef.current,
            {
                y: 60,
                opacity: 0,
                rotationX: -15
            },
            {
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 1.4,
                ease: "power4.out"
            }
        )
            .fromTo(quoteRef.current,
                {
                    y: 40,
                    opacity: 0,
                    scale: 0.95
                },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 1.2,
                    ease: "power3.out"
                },
                "-=1.0"
            )
            .fromTo(descRef.current,
                {
                    y: 30,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power2.out"
                },
                "-=0.8"
            )
            .fromTo(Array.from(buttonsRef.current?.children || []),
                {
                    y: 20,
                    opacity: 0,
                    scale: 0.9
                },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "back.out(1.4)"
                },
                "-=0.6"
            );

        // Image parallax and reveal
        gsap.fromTo(imageRef.current,
            {
                y: 100,
                opacity: 0,
                scale: 0.9,
                rotationY: -15
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                rotationY: 0,
                duration: 1.6,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 65%",
                    end: "top 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Continuous subtle floating animation for image
        gsap.to(imageRef.current, {
            y: -15,
            duration: 3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true
        });

        // Shine effect animation
        gsap.to(shineRef.current, {
            x: "200%",
            duration: 3,
            ease: "power2.inOut",
            repeat: -1,
            repeatDelay: 4
        });

        // Parallax effect on scroll
        gsap.to(imageRef.current, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: container.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });

    }, { scope: container });

    return (
        <section
            ref={container}
            className="relative py-20 md:py-32 px-6 bg-luxury-gold text-luxury-black overflow-hidden"
        >
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-[0.08] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] animate-[subtleShift_20s_ease-in-out_infinite]"></div>

            {/* Gradient Overlay for Depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/50 via-transparent to-luxury-gold/30 pointer-events-none"></div>

            {/* Decorative Elements */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-luxury-black/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-40 h-40 bg-luxury-black/5 rounded-full blur-3xl"></div>

            <div className="w-full mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">

                {/* Left Content */}
                <div className="w-full lg:w-1/2 space-y-8">

                    {/* Heading */}
                    <div className="overflow-hidden">
                        <h2
                            ref={headingRef}
                            className="text-4xl md:text-5xl  font-heading font-bold mb-6 leading-[1.1] tracking-tight"
                            style={{ perspective: "1000px" }}
                        >
                            Our Resolution <br />
                            <span className="inline-block mt-2 relative">
                                Developed Baghpat
                                <div className="absolute -bottom-2 left-0 w-1/3 h-1 bg-luxury-black rounded-full"></div>
                            </span>
                        </h2>
                    </div>

                    {/* Quote */}
                    <div className="relative">
                        <div className="absolute -left-4 top-0 text-6xl font-serif text-luxury-black">"</div>
                        <p
                            ref={quoteRef}
                            className="text-xl md:text-2xl lg:text-3xl font-medium opacity-90 mb-6 pl-6 italic leading-relaxed"
                        >
                            KT Wing cordially invites you to help realize the dream of a developed Baghpat.
                        </p>
                        <div className="absolute -right-4 bottom-0 text-6xl font-serif text-luxury-black">"</div>
                    </div>

                    {/* Description */}
                    <p
                        ref={descRef}
                        className="opacity-75 text-base md:text-lg lg:text-xl leading-relaxed max-w-xl"
                    >
                        Let's join together and contribute to making Baghpat a strong, organized, and developed district.
                        We welcome every individual to perform an active role in social service activities.
                    </p>

                    {/* Buttons */}
                    <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Button
                            variant="primary"
                            className="group bg-white text-base border-luxury-black text-luxury-black hover:bg-background hover:border-none hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 px-6 py-2 text-base relative overflow-hidden"
                        >
                            <span className="relative z-10 flex  items-center gap-2 justify-center">
                                Join Steering Committee
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </Button>

                        {/* <Button
                                variant="outline"
                                className="group bg-background border-2 text-base border-luxury-black text-luxury-black hover:bg-black/90 hover:border-none hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 px-6 py-2 text-base relative overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2 justify-center">
                                    <Sparkles size={16} className="group-hover:rotate-12 transition-transform duration-300" />
                                    Become a Member
                                </span>
                            </Button> */}
                    </div>
                </div>

                {/* Right Image */}
                <div className="w-full lg:w-1/2 relative overflow-visible">
                    <div
                        ref={imageRef}
                        className="relative aspect-[4/5] mx-auto"
                        style={{ perspective: "1200px" }}
                    >
                        {/* Decorative Frame */}
                        <div className="absolute -inset-4"></div>

                        {/* Image Container with Shine */}
                        <div className="relative w-full h-full  overflow-visible">
                            {/* Shine Overlay */}
                            <div
                                ref={shineRef}
                                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 z-20 pointer-events-none"
                            ></div>

                            {/* Image */}
                            <img
                                src="/kt-img.png"
                                alt="Revolving Sports & Education"
                                className="w-full h-[1100px] object-cover transition-transform duration-700 hover:scale-105"
                                onError={(e) => {
                                    e.currentTarget.src = "/kt-img.png";
                                }}
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0  pointer-events-none"></div>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-6 -right-6 bg-luxury-black text-luxury-gold px-6 py-3 rounded-full shadow-2xl backdrop-blur-sm border border-luxury-gold/20 animate-[float_3s_ease-in-out_infinite]">
                            <span className="text-sm font-bold uppercase tracking-wider">Empowering Baghpat</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Inline Animations */}
            <style jsx>{`
                @keyframes subtleShift {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(10px, 10px); }
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
            `}</style>
        </section>
    );
}