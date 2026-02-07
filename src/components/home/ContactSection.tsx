"use client";
import React from "react";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ContactSection() {
    return (
        <section className="py-24 px-6 bg-background border-t border-foreground/5">
            <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Info */}
                <div>
                    <span className="text-luxury-gold uppercase tracking-widest font-bold text-sm block mb-4">Get in Touch</span>
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-8">Contact Us</h2>

                    <div className="space-y-8 mb-12">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-foreground/5 rounded-full flex items-center justify-center shrink-0">
                                <MapPin size={20} className="text-foreground" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-foreground mb-1">Head Office</h3>
                                <p className="text-foreground/70">
                                    KT Wing Headquarters, <br />
                                    Baraut, Baghpat, Uttar Pradesh 250611
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-foreground/5 rounded-full flex items-center justify-center shrink-0">
                                <Phone size={20} className="text-foreground" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-foreground mb-1">Phone</h3>
                                <p className="text-foreground/70">+91 98765 43210</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-foreground/5 rounded-full flex items-center justify-center shrink-0">
                                <Mail size={20} className="text-foreground" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-foreground mb-1">Email</h3>
                                <p className="text-foreground/70">contact@ktwing.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        {[
                            { Icon: Facebook, label: "Facebook" },
                            { Icon: Twitter, label: "Twitter" },
                            { Icon: Instagram, label: "Instagram" },
                            { Icon: Youtube, label: "Youtube" }
                        ].map(({ Icon, label }, i) => (
                            <a
                                key={i}
                                href="#"
                                className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center text-foreground hover:bg-luxury-gold hover:border-luxury-gold hover:text-black transition-all duration-300"
                                aria-label={`Visit our ${label} page`}
                            >
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Map Placeholder */}
                <div className="h-[400px] lg:h-full bg-foreground/5 rounded-3xl overflow-hidden relative">
                    <iframe
                        title="Google Map location of KT Wing Headquarters"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111989.31313237658!2d77.15443570494406!3d29.10444498336336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c5fa57c83220f%3A0xe5a363a0d5885c07!2sBaghpat%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                        width="100%"
                        height="100%"
                        style={{ border: 0, filter: "grayscale(100%) contrast(1.2)" }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}
