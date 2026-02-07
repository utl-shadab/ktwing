import type { Metadata, Viewport } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";
import AppProviders from "@/components/providers/AppProviders";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KT Wing - Revolutionizing Sports & Education",
  description: "Join the movement to transform Baghpat through Kabaddi, Education, and Community Empowerment.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/32.png",
    shortcut: "/icons/192.png",
    apple: "/icons/180.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  // maximumScale removed for accessibility
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="lenis lenis-smooth dark">
      <body
        className={`${manrope.variable} ${syne.variable} antialiased bg-background text-foreground selection:bg-luxury-gold selection:text-luxury-black transition-colors duration-500`}
      >
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
