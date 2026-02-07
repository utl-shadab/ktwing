import dynamic from "next/dynamic";
import Hero from "@/components/home/Hero";
import OurAim from "@/components/home/OurAim";

// Critical components loaded standardly (Above fold or close)
// Only truly heavy or far-below-fold components should be dynamic to avoid layout shift pop-in on fast scrolls

const RecentActivities = dynamic(() => import("@/components/home/RecentActivities"), { ssr: true });
const KeyPrograms = dynamic(() => import("@/components/home/KeyPrograms"), { ssr: true });
const OurValues = dynamic(() => import("@/components/home/OurValues"), { ssr: true });
const OurResolution = dynamic(() => import("@/components/home/OurResolution"), { ssr: true });
const VisionTimeline = dynamic(() => import("@/components/home/VisionTimeline"), { ssr: true }); // Switched to ssr: true to fix build
const PowerStats = dynamic(() => import("@/components/home/PowerStats"), { ssr: true });
const NewsPreviewSection = dynamic(() => import("@/components/home/NewsPreviewSection"), { ssr: true });
const MembershipFormSection = dynamic(() => import("@/components/home/MembershipFormSection"), { ssr: true });
const ContactSection = dynamic(() => import("@/components/home/ContactSection"), { ssr: true });

export default function Home() {
  return (
    <main className="w-full relative overflow-x-hidden">
      <Hero />
      <OurAim />
      {/* Latest Activities & Campaigns */}
      <RecentActivities />
      <KeyPrograms />
      <OurValues />
      <OurResolution />
      <VisionTimeline />
      <PowerStats />
      {/* News & Blog */}
      <NewsPreviewSection />
      <MembershipFormSection />
      <ContactSection />
    </main>
  );
}
