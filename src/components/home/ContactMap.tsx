"use client";
import React from "react";

export default function ContactMap() {
    return (
        <div className="w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden border border-white/5 relative bg-luxury-charcoal">
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d111989.31313237658!2d77.123456!3d28.613939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2zQmFnaHBhdCwgVXR0YXIgUHJhZGVzaA!5e0!3m2!1sen!2sin!4v1707070707070!5m2!1sen!2sin&maptype=satellite"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(100%) invert(90%) contrast(85%)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KT Wing Location"
            />
            <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md p-4 rounded-xl border border-luxury-gold/20 shadow-xl max-w-xs">
                <h4 className="text-luxury-gold font-bold mb-1">KT Wing HQ</h4>
                <p className="text-sm text-foreground/70">Major Dhyan Chand Stadium, Baghpat, UP</p>
            </div>
        </div>
    );
}
