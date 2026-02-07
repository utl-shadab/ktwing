import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google'; // Editorial fonts
import '@/app/globals.css';
import NewsNavbar from '@/components/news/NewsNavbar';
import NewsFooter from '@/components/news/NewsFooter';
import FloatingMainSiteBtn from '@/components/common/FloatingMainSiteBtn';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const serif = Merriweather({
    weight: ['300', '400', '700', '900'],
    subsets: ['latin'],
    variable: '--font-serif',
});

export const metadata: Metadata = {
    title: 'Global News | KT Wing',
    description: 'Independent, unbiased, and world-class journalism.',
};

export default function NewsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${serif.variable} font-sans !bg-neutral-50 !text-neutral-900 antialiased`}>
                <NewsNavbar />
                <FloatingMainSiteBtn />
                <main className="min-h-screen pt-16">
                    {children}
                </main>
                <NewsFooter />
            </body>
        </html>
    );
}
