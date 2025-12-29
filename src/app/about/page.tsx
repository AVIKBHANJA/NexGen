import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import MissionSection from "@/components/about/MissionSection";
import ValuesSection from "@/components/about/ValuesSection";
import TeamSection from "@/components/about/TeamSection";

export const metadata: Metadata = {
  title: "About Us | NexGen Studio",
  description:
    "Learn about our student-led studio and our mission to empower startups with modern digital solutions.",
};

export default function AboutPage() {
  return (
    <main className="pt-16">
      <AboutHero />
      <MissionSection />
      <ValuesSection />
      <TeamSection />
    </main>
  );
}
