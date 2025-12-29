import HeroSection from "@/components/home/HeroSection";
import ServicesOverview from "@/components/home/ServicesOverview";
import WhoWeHelp from "@/components/home/WhoWeHelp";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <main className="pt-16">
      <HeroSection />
      <ServicesOverview />
      <WhoWeHelp />
      <WhyChooseUs />
      <ProcessSection />
      <TestimonialSection />
      <FinalCTA />
    </main>
  );
}
