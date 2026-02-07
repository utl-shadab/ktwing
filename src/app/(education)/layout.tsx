import EducationNavbar from "@/components/education/EducationNavbar";
import EducationFooter from "@/components/education/EducationFooter";
import FloatingMainSiteBtn from "@/components/common/FloatingMainSiteBtn";

export default function EducationLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="education-platform min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-blue-100 selection:text-blue-900">
            <EducationNavbar />
            <FloatingMainSiteBtn />

            <main className="pt-20 pb-20 w-full max-w-7xl mx-auto px-6 min-h-[calc(100vh-300px)]">
                {children}
            </main>

            <EducationFooter />
        </div>
    );
}
