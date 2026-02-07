import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function MainLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Navbar />
            <main
                className="min-h-screen relative z-10 w-full overflow-hidden bg-background shadow-2xl transition-colors duration-500"
                style={{ marginBottom: 'var(--footer-height)' }}
            >
                {children}
            </main>
            <Footer />
        </>
    );
}
